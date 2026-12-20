// Only Ponor's leaderboard is stored in this sorted set.
const key = 'ponor:banana-karma:top20:v1'

// Handle copied .env lines, enclosing quotes and invisible paste characters.
// Never log or include credentials or the upstream response in an error.
function clean(value) {
  return (value || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim()
    .replace(/^["'“”‘’`]+|["'“”‘’`]+$/g, '').trim()
}
function setting(name) {
  const value = clean(process.env[name])
  return clean(value.replace(new RegExp('^(?:export\\s+)?' + name + '\\s*=\\s*', 'i'), ''))
}
function config() {
  let url = setting('UPSTASH_REDIS_REST_URL')
  let token = setting('UPSTASH_REDIS_REST_TOKEN')
  if (!url && !token) {
    url = setting('KV_REST_API_URL')
    token = setting('KV_REST_API_TOKEN')
  }
  if (!url || !token) return {error:'setup', detail:!url && !token ? 'both' : !url ? 'url' : 'token'}
  // Only send the token to a direct Upstash Redis REST endpoint.
  if (!/^(?:https:\/\/)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.upstash\.io\/*$/i.test(url)) return {error:'url_format'}
  url = 'https://' + url.replace(/^https:\/\//i,'').replace(/\/+$/,'')
  token = clean(token.replace(/^(?:Authorization:\s*)?Bearer\s+/i, ''))
  if (!token || /[^\x21-\x7E]|:\/\//.test(token)) return {error:'token_format'}
  return {url,token}
}
function classify(status, reason) {
  if (status===429 || /quota|limit exceeded|too many requests|rate limit|request limit/i.test(reason)) return 'limit'
  if (/NOPERM|read[ -]?only|permission/i.test(reason)) return 'permissions'
  if (status===401 || /WRONGPASS|NOAUTH|invalid token|unauthorized/i.test(reason)) return 'auth'
  if (status===403) return 'denied'
  if (status===404) return 'endpoint'
  if (/WRONGTYPE/i.test(reason)) return 'data_type'
  return 'upstream'
}

module.exports = async function leaderboard(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  if (!['GET','POST'].includes(req.method)) return res.status(405).end()
  const settings = config()
  if (settings.error) return res.status(503).json(settings)
  const {url,token} = settings
  const commands = []
  if (req.method === 'POST') {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return res.status(415).end()
    const {player,runId,level,hearts,shields,battery} = req.body || {}
    const legacy = runId === undefined
    if ((!legacy && (typeof runId !== 'string' || !/^[0-9a-f]{32}$/.test(runId))) ||
        typeof player !== 'string' || !player.trim() || [...player].length>16 ||
        !/[^\s\u200b-\u200f\ufeff]/u.test(player) ||
        /[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(player) ||
        ![level,hearts,shields,battery].every(Number.isInteger) ||
        level<(legacy?1:0) || level>10 || hearts<0 || hearts>level || shields<0 || shields>hearts ||
        battery<0 || battery>100 || (level<10 && battery!==0)) return res.status(400).json({error:'Invalid checkpoint'})
    const score = level*1000 + hearts*50 + shields*25 + battery
    // Keep older name-only scores readable. A new game never overwrites one.
    const name = player.trim().normalize('NFC')
    const member = legacy ? 'name:'+name : 'run:'+runId+':'+name
    // Duplicate requests and delayed lower checkpoints update the same game.
    commands.push(['ZADD',key,'GT',score,member],
                  ['ZREMRANGEBYRANK',key,0,-21])
  }
  commands.push(['ZREVRANGE',key,0,19,'WITHSCORES'])
  const fail = error => res.status(503).json({error})
  try {
    // Reads need a single Redis command. Keep writes and trimming atomic.
    const writing = req.method === 'POST'
    const response = await fetch(url + (writing ? '/multi-exec' : '/'), {
      method:'POST', redirect:'error',
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify(writing ? commands : commands[0]), signal:AbortSignal.timeout(6500)
    })
    const reply = await response.json().catch(()=>null)
    const results = Array.isArray(reply) ? reply : [reply]
    const error = results.find(item=>item?.error)?.error
    if (!response.ok || error) return fail(classify(response.status, error || ''))
    if (results.length!==commands.length || results.some(item=>item?.result==null)) return fail('response')
    const entries = results.at(-1).result
    if (!Array.isArray(entries)) return fail('response')
    const raw = entries.flat(), rows = []
    for (let i=0; i<raw.length; i+=2) {
      const member = raw[i], score = Number(raw[i+1])
      if (typeof member!=='string' || !Number.isInteger(score)) return fail('response')
      if (member.startsWith('name:')) rows.push({player:member.slice(5),score})
      else {
        const run = /^run:([0-9a-f]{32}):([\s\S]+)$/.exec(member)
        if (!run) return fail('response')
        rows.push({runId:run[1],player:run[2],score})
      }
    }
    return res.status(200).json({rows,perGame:true})
  } catch(err) {
    if (err.name==='TimeoutError' || err.name==='AbortError') return fail('timeout')
    return fail(err.cause?.code==='ENOTFOUND' ? 'endpoint' : 'network')
  }
}
