// Vercel function. Only the Ponor family scores live in this sorted set.
const key = 'ponor:banana-karma:top20:v1'
module.exports = async function leaderboard(req, res) {
  res.setHeader('Cache-Control', 'private, no-store')
  if (!['GET','POST'].includes(req.method)) return res.status(405).end()
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  if (!url || !token) return res.status(503).json({error:'setup'})
  const commands = []
  if (req.method === 'POST') {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return res.status(415).end()
    const {player,level,hearts,shields,battery} = req.body || {}
    if (typeof player !== 'string' || !player.trim() || player.length>16 ||
        /[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(player) ||
        ![level,hearts,shields,battery].every(Number.isInteger) ||
        level<1 || level>10 || hearts<0 || hearts>level || shields<0 || shields>hearts ||
        battery<0 || battery>100 || (level<10 && battery!==0)) return res.status(400).json({error:'Invalid checkpoint'})
    const score = level*1000 + hearts*50 + shields*25 + battery
    // GT keeps the best checkpoint even if the network delivers them out of order.
    commands.push(['ZADD',key,'GT',score,'name:'+player.trim().normalize('NFC')],
                  ['ZREMRANGEBYRANK',key,0,-21])
  }
  commands.push(['ZREVRANGE',key,0,19,'WITHSCORES'])
  try {
    const response=await fetch(url.replace(/\/+$/,'')+'/multi-exec',{
      method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify(commands),signal:AbortSignal.timeout(6000)
    })
    if (!response.ok) throw Error()
    const result=await response.json()
    if (!Array.isArray(result) || result.length!==commands.length || result.some(item=>item.error)) throw Error()
    const raw=result.at(-1).result.flat(), rows=[]
    for(let i=0;i<raw.length;i+=2){
      if(!raw[i].startsWith('name:') || !Number.isInteger(Number(raw[i+1]))) throw Error()
      rows.push({player:raw[i].slice(5),score:Number(raw[i+1])})
    }
    return res.status(200).json({rows})
  } catch {return res.status(503).json({error:'offline'})}
}
