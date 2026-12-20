// Each phrase uses the English copy as its key. Formatting is done at display
// time, so switching language never recreates the current run or player.
const localeUI = (() => {
 const languages = {'en-GB':'EN', th:'ไทย', 'zh-Hans':'中文'}
 const storageKey = 'ponor:language'
 let language = 'en-GB'
 try {
   const value = localStorage.getItem(storageKey)
   if (Object.hasOwn(languages, value)) language = value
 } catch {}
 const phrases = new Map([
   ["Stop on the pink lotus for 2 seconds to meditate.", ["หยุดบนดอกบัวสีชมพู 2 วินาทีเพื่อนั่งสมาธิ", "在粉色莲花上停留 2 秒，静心打坐。"]],
   ["Meditate", ["นั่งสมาธิ", "打坐"]],
   ["the pink lotus", ["ดอกบัวสีชมพู", "粉色莲花"]],
   ["Breathe in… and out.", ["หายใจเข้า… แล้วค่อย ๆ หายใจออก", "吸气……慢慢呼气。"]],
   ["Release the arrows to meditate.", ["ปล่อยปุ่มลูกศรเพื่อนั่งสมาธิ", "松开方向键，开始打坐。"]],
   ["Release the arrows", ["ปล่อยปุ่มลูกศร", "松开方向键"]],
   ["Jump over the bell and find the lost chick.", ["กระโดดข้ามระฆังแล้วไปตามหาลูกนกที่หลงทาง", "跳过铃铛，去找迷路的小鸟。"]],
   ["Meditating…", ["กำลังนั่งสมาธิ…", "静心打坐中……"]],
   ["Take a breath, Ponor.", ["พักหายใจสักนิดนะ Ponor", "Ponor，深呼吸。"]],
   ["There’s the little one!", ["เจอเจ้าตัวเล็กแล้ว!", "找到小家伙啦！"]],

   ["That shield saved our call!", ["ดีนะมีโล่ สายเลยไม่หลุด!", "还好有护盾，通话没断！"]],
   ["Ponor? You’re breaking up!", ["Ponor เสียงขาด ๆ หาย ๆ แล้ว!", "Ponor？声音断断续续的！"]],
   ["Ouch! Still with me?", ["โอ๊ย! ยังอยู่ไหม", "哎呀！你还在吗？"]],
   ["A gold heart! Is that for me?", ["หัวใจทอง! ให้เราเหรอ", "金心！是送给我的吗？"]],
   ["I can hear you clearly again!", ["ได้ยินชัดแล้ว!", "又能听清你的声音啦！"]],
   ["Is that Monkey crunching?", ["เสียงเจ้าจ๋อเคี้ยวขนมเหรอ", "是小猴在嚼香蕉片吗？"]],
   ["Save me a bag!", ["เก็บไว้ให้เราถุงนึงนะ!", "给我留一袋！"]],
   ["That’s our song!", ["เพลงของเรานี่นา!", "这是我们的歌呀！"]],
   ["One more, Ponor!", ["อีกอันเดียว Ponor!", "Ponor，还差一个！"]],
   ["I heard both shutters open!", ["ได้ยินเสียงเปิดทั้งสองบานเลย!", "两扇卷帘门都开啦！"]],
   ["Those jeans really suit you.", ["ยีนส์ตัวนี้เหมาะกับเธอมากเลย", "这条牛仔裤真适合你。"]],
   ["That colour suits you!", ["สีนี้เข้ากับเธอจัง!", "这个颜色很衬你！"]],
   ["Now say hǎo!", ["ทีนี้ลองพูดว่า ห่าว สิ!", "接着说“好”！"]],
   ["Nǐ hǎo, Ponor!", ["หนีห่าว Ponor!", "你好，Ponor！"]],
   ["Right on the dot!", ["ตรงเป๊ะเลย!", "正中红心！"]],
   ["Did they say “Action”?", ["ได้ยินคำว่า แอ็กชัน ใช่ไหม", "他们喊开拍了吗？"]],
   ["Did you get a speaking part?", ["ได้บทพูดด้วยไหม", "有你的台词吗？"]],
   ["Ponor, can you hear that chirping?", ["Ponor ได้ยินเสียงนกร้องไหม?", "Ponor，你听到叽叽喳喳的鸟叫声了吗？"]],
   ["The little one’s safe in the nest!", ["ลูกนกกลับรังอย่างปลอดภัยแล้ว!", "小鸟安全回到窝里啦！"]],
   ["Send me that photo!", ["ส่งรูปนั้นให้เราด้วยนะ!", "把那张照片发给我吧！"]],
   ["Half the stage just lit up!", ["ไฟบนเวทีติดครึ่งนึงแล้ว!", "半个舞台都亮了！"]],
   ["There you are, Ponor!", ["เห็นแล้ว Ponor!", "Ponor，我看到你啦！"]],
   ["“Because I’m right here.”", ["“ก็อยู่ตรงนี้แล้วไง”", "“因为我就在你身边呀。”"]],
   ["Guest", ["ผู้เยี่ยมชม", "游客"]],
   ["Gold hearts", ["หัวใจทอง", "金心"]],
   ["Battery", ["แบตเตอรี่", "电量"]],
   ["Reunion photo", ["รูปคู่กับบิ๊นท์", "重聚合照"]],
   ["Ponor and Bint on stage with Monkey", ["Ponor กับบิ๊นท์และเจ้าจ๋อบนเวที", "Ponor、Bint 和小猴在舞台上"]],
   ["Save photo", ["บันทึกรูป", "保存照片"]],
   ["Share", ["แชร์", "分享"]],
   ["Preparing your photo…", ["กำลังเตรียมรูป…", "正在生成照片…"]],
   ["On a phone, press and hold the photo to save it.", ["ถ้าใช้มือถือ แตะรูปค้างไว้เพื่อบันทึกได้เลย", "在手机上可长按照片保存。"]],
   ["Couldn’t create your photo. Close and try again.", ["สร้างรูปไม่ได้ ปิดแล้วลองอีกครั้งนะ", "无法生成照片，请关闭后重试。"]],
   ["Save your photo first, then share it from your phone.", ["บันทึกรูปก่อน แล้วแชร์จากมือถือได้เลย", "请先保存照片，再从手机分享。"]],
   ["Finish the duet to save a reunion photo, even as a guest.", ["ร้องเพลงคู่ให้จบแล้วบันทึกรูปคู่ได้เลย แม้จะเล่นแบบผู้เยี่ยมชม", "唱完合唱就能保存重聚合照，游客也可以。"]],
   // Navigation and opening
   ["Language", ["ภาษา", "语言"]],
   ["Ponor’s Arcade", ["เกมอาร์เคดของ Ponor", "Ponor 的游戏厅"]],
   ["PONOR’S ARCADE", ["เกมอาร์เคดของ Ponor", "Ponor 的游戏厅"]],
   ["Who Drained My Battery?!", ["ใครทำแบตฉันหมดเนี่ย?!", "谁把我的电用光了？！"]],
   ["Bint", ["บิ๊นท์", "Bint"]],
   ["Bint · On call", ["คุยกับบิ๊นท์", "和 Bint 通话中"]],
   ["Reconnecting…", ["กำลังต่อสาย…", "正在重连…"]],
   ["Calling…", ["โทรมา…", "来电中…"]],
   ["On call", ["กำลังคุย", "通话中"]],
   ["Incoming call from Bint", ["บิ๊นท์โทรมา", "Bint 来电"]],
   ["On a call with Bint", ["กำลังคุยกับบิ๊นท์", "正在和 Bint 通话"]],
   ["♫ Play sound", ["♫ เปิดเสียง", "♫ 播放声音"]],
   ["♫ Sound on", ["♫ มีเสียง", "♫ 声音开"]],
   ["Sound off", ["ปิดเสียง", "声音关"]],
   ["Starting…", ["กำลังเปิด…", "启动中…"]],
   ["Music paused. Tap Play sound to try again.", ["เพลงหยุดอยู่ แตะเปิดเสียงเพื่อลองอีกครั้ง", "音乐已暂停。点“播放声音”重试。"]],
   ["Meme face", ["เปลี่ยนหน้า", "换头像"]],
   ["Help", ["วิธีเล่น", "帮助"]],
   ["Map", ["แผนที่", "地图"]],
   ["Top 20", ["ท็อป 20", "前 20 名"]],
   ["PONOR · 8 AM", ["Ponor · 08:00", "Ponor · 早上8点"]],
   ["Already at 20%?!", ["เหลือแค่ 20% แล้วเหรอ?!", "怎么只剩 20% 了？！"]],
   ["I swear I just charged my phone! Bint’s calling. Monkey, can you plug in my power bank? Okay, okay… banana chips first.", ["เพิ่งชาร์จไปเองนะ! บิ๊นท์โทรมาแล้ว เจ้าจ๋อ เสียบพาวเวอร์แบงก์ให้หน่อยสิ โอเค ๆ เอากล้วยฉาบก่อนก็ได้", "我明明刚充过电呀！Bint 来电话了。小猴，帮我接上充电宝好吗？好啦好啦，先给你香蕉片！"]],
   ["Answer Bint", ["รับสายบิ๊นท์", "接听 Bint 的电话"]],
   ["Replay", ["เล่นอีกครั้ง", "再玩一次"]],
   ["Stay on the line until you join Bint and Thongs at the fanmeet.", ["คุยกับบิ๊นท์ไปจนถึงงานแฟนมีตที่ไอ้ทองรออยู่", "一路和 Bint 通话，到见面会和她还有 Thongs 会合。"]],
   ["Walk towards the fanmeet. Use arrows to move, Space to jump and M to send Monkey ahead.", ["ไปงานแฟนมีต ใช้ปุ่มลูกศรเดิน กด Space เพื่อกระโดด และ M เพื่อส่งเจ้าจ๋อไปช่วย", "前往见面会。用方向键移动，按空格键跳跃，按 M 让小猴帮忙。"]],
   ["Walk left", ["เดินไปทางซ้าย", "向左走"]],
   ["Walk right", ["เดินไปทางขวา", "向右走"]],
   ["Jump", ["กระโดด", "跳跃"]],
   ["Monkey", ["เจ้าจ๋อ", "小猴"]],
   ["Sing", ["ร้องเพลง", "唱歌"]],
   ["Made for PNB fandom ·", ["ทำเพื่อแฟน ๆ PNB ·", "献给 PNB 粉丝 ·"]],
   ["@hcfoo on X", ["@hcfoo บน X", "X 上的 @hcfoo"]],
   ["Close", ["ปิด", "关闭"]],
   // Leaderboard
   ["Who’s playing?", ["ใครเล่นอยู่เอ่ย?", "谁在玩？"]],
   ["Nickname", ["ชื่อเล่น", "昵称"]],
   ["Play as guest", ["เล่นแบบผู้เยี่ยมชม", "游客试玩"]],
   ["Start game ›", ["เริ่มเกม ›", "开始游戏 ›"]],
   ["Player", ["ผู้เล่น", "玩家"]],
   ["Level", ["ด่าน", "关卡"]],
   ["Karma", ["แต้มบุญ", "福气值"]],
   ["Clear a level to get on the board.", ["ผ่านหนึ่งด่านเพื่อขึ้นอันดับ", "通过一关就能上榜。"]],
   ["Best Karma per nickname", ["แต้มบุญสูงสุดของแต่ละชื่อ", "每个昵称保留最高福气值"]],
   ["Refresh", ["รีเฟรช", "刷新"]],
   ["Use a unique nickname. Anyone with game access can see it on the Top 20.", ["ตั้งชื่อเล่นไม่ซ้ำใคร ทุกคนที่เข้าเกมได้จะเห็นชื่อบนตารางอันดับ", "请用独一无二的昵称。所有能进入游戏的人都可以在排行榜上看到它。"]],
   ["Enter a nickname for the Top 20 on this device.", ["ใส่ชื่อเล่นเพื่อจัดอันดับในเครื่องนี้", "输入昵称，加入本机前 20 名排行榜。"]],
   ["Enter a nickname of up to 16 characters.", ["ใส่ชื่อเล่นไม่เกิน 16 ตัวอักษร", "请输入不超过 16 个字符的昵称。"]],
   ["Updating…", ["กำลังอัปเดต…", "更新中…"]],
   ["Score pending. Tap Refresh to retry.", ["รอบันทึกคะแนน แตะรีเฟรชเพื่อลองอีกครั้ง", "成绩待上传。点“刷新”重试。"]],
   ["Shared scores unavailable. Tap Refresh to retry.", ["ดูคะแนนรวมไม่ได้ แตะรีเฟรชเพื่อลองอีกครั้ง", "共享排行榜暂不可用。点“刷新”重试。"]],
   ["Unranked", ["ไม่จัดอันดับ", "未参与排名"]],
   ["Saving…", ["กำลังบันทึก…", "保存中…"]],
   ["Pending", ["รอบันทึก", "待上传"]],
   ["Device", ["ในเครื่อง", "本机"]],
   ["Best kept", ["ใช้สถิติเดิม", "保留最高分"]],
   ["Outside Top 20", ["ไม่ติด 20 อันดับ", "未进前 20 名"]],
   ["This device only", ["เฉพาะเครื่องนี้", "仅限本机"]],
   ["Shared leaderboard", ["ตารางอันดับรวม", "共享排行榜"]],
   ["Connect Upstash in Vercel to share scores.", ["เชื่อมต่อ Upstash ใน Vercel เพื่อแชร์คะแนน", "请在 Vercel 中连接 Upstash 以共享成绩。"]],
   ["Cannot reach the shared board.", ["เชื่อมต่อตารางอันดับรวมไม่ได้", "无法连接共享排行榜。"]],
   // Help, map and photo editor
   ["How to play", ["วิธีเล่น", "玩法说明"]],
   ["Close help", ["ปิดวิธีเล่น", "关闭帮助"]],
   ["Stop 1 · Banana Chip Market", ["จุดที่ 1 · ตลาดกล้วยฉาบ", "第 1 站 · 香蕉片市场"]],
   ["Hold an arrow to walk. Follow the directions below Ponor.", ["กดลูกศรค้างเพื่อเดิน ดูคำแนะนำใต้ตัว Ponor", "按住箭头走路，留意 Ponor 下方的提示。"]],
   ["Tap once to jump. Tap again in mid-air to jump higher.", ["แตะเพื่อกระโดด แตะอีกครั้งกลางอากาศเพื่อกระโดดให้สูงขึ้น", "轻点一下跳跃，在空中再点一下就能跳得更高。"]],
   ["Move close to a pink ring. When it turns green, tap Monkey to help.", ["เข้าใกล้วงสีชมพู พอวงเปลี่ยนเป็นสีเขียว แตะเจ้าจ๋อให้ช่วย", "靠近粉色圆圈。圆圈变绿后，点“小猴”让它帮忙。"]],
   ["Avoid red obstacles", ["หลบสิ่งกีดขวางสีแดง", "避开红色障碍"]],
   ["Pick up green power banks", ["เก็บพาวเวอร์แบงก์สีเขียว", "捡起绿色充电宝"]],
   ["Gold hearts give Karma and a shield.", ["หัวใจทองให้แต้มบุญและโล่", "金心能增加福气值，还能获得护盾。"]],
   ["At 0%, the call drops. You’ll reconnect at your last checkpoint.", ["แบตหมดเมื่อไหร่ สายจะหลุด แล้วต่อใหม่ที่จุดบันทึกล่าสุด", "电量降到 0% 就会断线。你会回到上一个存档点重新接通。"]],
   ["Karma and Top 20", ["แต้มบุญและ 20 อันดับแรก", "福气值与排行榜"]],
   ["Enter a nickname and start at the market to rank. Guest runs and map shortcuts are for practice.", ["ใส่ชื่อเล่นแล้วเริ่มที่ตลาดเพื่อจัดอันดับ เล่นแบบผู้เยี่ยมชมหรือข้ามด่านจากแผนที่จะเป็นการฝึกซ้อม", "输入昵称并从市场出发才能参与排名。游客模式和从地图跳关只供练习。"]],
   ["Clear a level", ["ผ่านหนึ่งด่าน", "通过一关"]],
   ["Collect a gold heart", ["เก็บหัวใจทอง", "收集一颗金心"]],
   ["Keep its shield", ["เก็บโล่ไว้", "保留一个护盾"]],
   ["Finish the duet", ["ร้องคู่จนจบ", "完成合唱"]],
   ["+1,000 Karma", ["+1,000 แต้มบุญ", "+1,000 福气值"]],
   ["+50 Karma", ["+50 แต้มบุญ", "+50 福气值"]],
   ["+25 Karma", ["+25 แต้มบุญ", "+25 福气值"]],
   ["+1 per 1% charge", ["+1 ต่อแบต 1%", "每剩 1% 电量 +1"]],
   ["Each heart adds 75 Karma straight away. If a shield blocks a hit, you lose its 25 Karma bonus but keep your battery charge.", ["หัวใจแต่ละดวงให้ 75 แต้มบุญทันที ถ้าโล่ช่วยกันการชน จะเสียโบนัสโล่ 25 แต้ม แต่แบตไม่ลด", "每颗金心立即增加 75 福气值。护盾挡下一次碰撞就会用掉其中的 25 点奖励，但不会耗电。"]],
   ["Keyboard controls", ["ปุ่มบนแป้นพิมพ์", "键盘操作"]],
   ["Use ← and → to walk. Press Space to jump or sing. Press M to send Monkey.", ["ใช้ ← และ → เดิน กด Space เพื่อกระโดดหรือร้องเพลง กด M เพื่อเรียกเจ้าจ๋อ", "用 ← 和 → 走路，按空格键跳跃或唱歌，按 M 让小猴帮忙。"]],
   ["Road to the fanmeet", ["เส้นทางไปแฟนมีต", "见面会之路"]],
   ["Close map", ["ปิดแผนที่", "关闭地图"]],
   ["Choose a checkpoint", ["เลือกจุดบันทึก", "选择存档点"]],
   ["Ponor’s meme face", ["เปลี่ยนหน้า Ponor", "给 Ponor 换头像"]],
   ["Cancel", ["ยกเลิก", "取消"]],
   ["Circular preview. Drag your photo to centre it.", ["ตัวอย่างวงกลม ลากรูปให้อยู่ตรงกลาง", "圆形预览。拖动照片使头像居中。"]],
   ["Choose photo", ["เลือกรูป", "选择照片"]],
   ["Your photo stays on this page until you reload.", ["รูปจะอยู่ในหน้านี้จนกว่าจะโหลดใหม่", "照片只保留在当前页面，刷新后会清除。"]],
   ["Zoom", ["ซูม", "缩放"]],
   ["Use original", ["ใช้รูปเดิม", "恢复原图"]],
   ["Use this face", ["ใช้รูปนี้", "使用此头像"]],
   ["Drag to centre your face. Use the slider to zoom.", ["ลากใบหน้าให้อยู่ตรงกลาง เลื่อนแถบเพื่อซูม", "拖动照片使脸部居中，用滑块缩放。"]],
   ["Opening photo…", ["กำลังเปิดรูป…", "正在打开照片…"]],
   ["This photo could not open. Try a JPEG or PNG.", ["เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPEG หรือ PNG", "无法打开照片，请尝试 JPEG 或 PNG 格式。"]],
   // Locations, objectives, directions and calls
   ["Banana Chip Market", ["ตลาดกล้วยฉาบ", "香蕉片市场"]],
   ["Karaoke Club", ["ร้านคาราโอเกะ", "卡拉 OK"]],
   ["Ping Pong Club", ["ชมรมปิงปอง", "乒乓球馆"]],
   ["Denim & Make-up", ["ยีนส์และเมกอัป", "牛仔装与彩妆"]],
   ["Chinese Class", ["ห้องเรียนภาษาจีน", "中文课"]],
   ["Archery Field", ["สนามยิงธนู", "射箭场"]],
   ["Police Film Set", ["กองถ่ายละครตำรวจ", "警匪片场"]],
   ["Temple Garden", ["สวนในวัด", "寺庙花园"]],
   ["Photo Call", ["จุดถ่ายภาพ", "媒体拍照区"]],
   ["The Fanmeet", ["งานแฟนมีต", "粉丝见面会"]],
   ["8 AM", ["08:00", "早上8点"]],
   ["10 AM", ["10:00", "上午10点"]],
   ["11 AM", ["11:00", "上午11点"]],
   ["NOON", ["12:00", "中午"]],
   ["1 PM", ["13:00", "下午1点"]],
   ["2 PM", ["14:00", "下午2点"]],
   ["3 PM", ["15:00", "下午3点"]],
   ["4 PM", ["16:00", "下午4点"]],
   ["6 PM", ["18:00", "傍晚6点"]],
   ["8 PM", ["20:00", "晚上8点"]],
   ["Feed Monkey", ["ป้อนเจ้าจ๋อ", "喂小猴"]],
   ["Get the music", ["เก็บเทปเพลง", "拿到伴奏带"]],
   ["Open the shutters", ["เปิดประตูม้วน", "打开卷帘门"]],
   ["Get dressed", ["แต่งตัว", "换装"]],
   ["Say hello", ["ทักทาย", "打招呼"]],
   ["Lower the bridge", ["ลดสะพาน", "放下吊桥"]],
   ["Cross the set", ["ข้ามกองถ่าย", "穿过片场"]],
   ["Help the chick", ["ช่วยลูกนก", "救小鸟"]],
   ["Get your pass", ["รับบัตรผ่าน", "领取通行证"]],
   ["Power the stage", ["เปิดไฟเวที", "接通舞台电源"]],
   ["Get three bags of banana chips. Hold → to walk and tap Jump to climb.", ["เก็บกล้วยฉาบ 3 ถุง กด → ค้างเพื่อเดิน แตะกระโดดเพื่อขึ้นที่สูง", "收集 3 袋香蕉片。按住 → 前进，点“跳跃”跳上高台。"]],
   ["Snacks packed! Pick up the backing track for the fanmeet.", ["ได้ขนมแล้ว! ไปเอาเทปเพลงสำหรับงานแฟนมีตกัน", "零食备齐了！去拿见面会的伴奏带吧。"]],
   ["Climb the steps under the tape. Tap Monkey when the marker turns green.", ["กระโดดขึ้นบันไดใต้เทป พอวงเป็นสีเขียวให้แตะเจ้าจ๋อ", "跳上磁带下方的台阶。圆圈变绿后点“小猴”。"]],
   ["Bint’s already singing along! Head to the ping pong club.", ["บิ๊นท์ร้องตามแล้ว! ไปชมรมปิงปองกัน", "Bint 已经跟着唱了！去乒乓球馆吧。"]],
   ["Use Monkey on both switches. Jump over the bouncing balls.", ["ให้เจ้าจ๋อกดสวิตช์ทั้งสองจุด แล้วกระโดดข้ามลูกปิงปอง", "让小猴按下两个开关，跳过弹起的乒乓球。"]],
   ["The shutters are open. Time to pick up your stage outfit.", ["ประตูเปิดแล้ว ไปหาชุดขึ้นเวทีกัน", "卷帘门开了，该去拿演出服了。"]],
   ["You’re ready! Ask for directions at the language school.", ["แต่งตัวเสร็จแล้ว! ไปถามทางที่โรงเรียนสอนภาษากัน", "准备好啦！去语言学校问路吧。"]],
   ["Collect 你 then 好 in the gold circles. Say nǐ hǎo!", ["เก็บ 你 แล้วตามด้วย 好 ในวงสีทอง ลองพูดว่า หนีห่าว!", "先收集金圈里的“你”，再收集“好”。一起说“你好”！"]],
   ["你好! Take the road through the archery field.", ["你好! ไปทางสนามยิงธนูกัน", "你好！从射箭场穿过去吧。"]],
   ["Stand under the moving target. Tap Monkey when the ring turns green.", ["ยืนใต้เป้าที่ขยับไปมา แตะเจ้าจ๋อเมื่อวงเป็นสีเขียว", "站在移动的靶子下方，圆圈变绿就点“小猴”。"]],
   ["The bridge is down. The film crew is still shooting.", ["สะพานลงแล้ว กองถ่ายยังถ่ายทำอยู่เลย", "桥放下来了，剧组还在拍戏呢。"]],
   ["Wait for green before crossing each red camera beam.", ["รอให้ไฟแต่ละจุดเปลี่ยนจากสีแดงเป็นสีเขียวแล้วค่อยข้าม", "等每道红光变绿后再通过。"]],
   ["That’s a wrap! Take the quiet path past the temple.", ["ปิดกล้องแล้ว! ไปตามทางเงียบ ๆ ข้างวัดกัน", "收工啦！沿着寺庙旁的小路走吧。"]],
   ["Find the lost chick and take it back to the nest by the temple.", ["ตามหาลูกนกที่หลงทาง แล้วพากลับรังข้างวัด", "找到迷路的小鸟，送它回寺庙旁的鸟巢。"]],
   ["Head to the photo call. The press are waiting!", ["ไปที่จุดถ่ายภาพกันเถอะ สื่อรออยู่!", "快去拍照区吧，记者们在等你！"]],
   ["Stand still on the pink star for a photo. Your pass gets you backstage.", ["ยืนนิ่งบนดาวสีชมพูเพื่อถ่ายรูป แล้วรับบัตรเข้าหลังเวที", "站在粉色星星上别动，拍完照就能拿到后台通行证。"]],
   ["Pass ready! I can hear Thongs from here.", ["ได้บัตรแล้ว! ได้ยินเสียงไอ้ทองมาถึงนี่เลย", "拿到通行证啦！这里都能听到 Thongs 的欢呼声。"]],
   ["Send Monkey to both switches. Bint’s waiting in the wings.", ["ให้เจ้าจ๋อกดสวิตช์ทั้งสองจุด บิ๊นท์รออยู่ข้างเวที", "让小猴按下两个开关，Bint 正在侧台等你。"]],
   ["There’s Bint! Walk over to sing with her.", ["บิ๊นท์อยู่นั่น! เดินไปหาบิ๊นท์แล้วร้องเพลงคู่กัน", "Bint 在那儿！走过去和她合唱吧。"]],
   ["Ponor! Can you hear Thongs?", ["Ponor ได้ยินเสียงไอ้ทองไหม", "Ponor！听见 Thongs 的欢呼声了吗？"]],
   ["Sing me the first line?", ["ร้องท่อนแรกให้ฟังหน่อยได้ไหม", "唱第一句给我听听？"]],
   ["Was that a ping pong ball?", ["เมื่อกี้เสียงลูกปิงปองเหรอ", "刚才是乒乓球的声音吗？"]],
   ["You’re wearing the jeans, right?", ["ใส่กางเกงยีนส์แล้วใช่ไหม", "你穿上牛仔裤了吧？"]],
   ["Say nǐ hǎo to Thongs!", ["ลองพูดหนีห่าวกับไอ้ทองสิ", "跟 Thongs 说声“你好”吧！"]],
   ["You’ve got this, Ponor!", ["Ponor ทำได้อยู่แล้ว!", "Ponor，你可以的！"]],
   ["Shh… are they still filming?", ["ชู่ว… ยังถ่ายกันอยู่เหรอ", "嘘……还在拍吗？"]],
   ["Is that a little chick I hear?", ["ได้ยินเสียงลูกนกใช่ไหม", "我听到小鸟叫了？"]],
   ["Smile! I’m still here.", ["ยิ้มหน่อย! ยังอยู่ในสายนะ", "笑一个！我还在听呢。"]],
   ["I can hear you twice now!", ["ได้ยินเสียงเธอสองทางเลย!", "我听到两个你了！"]],
   // Live hints
   ["Hold → to grab a bag of chips. Monkey will plug in your power bank.", ["กด → ค้างเพื่อเก็บกล้วยฉาบ เจ้าจ๋อจะเสียบพาวเวอร์แบงก์ให้", "按住 → 去拿香蕉片，小猴就会帮你接上充电宝。"]],
   ["Get all three bags. Tap Jump to reach the stalls.", ["เก็บให้ครบ 3 ถุง แตะกระโดดเพื่อขึ้นแผงขายของ", "集齐 3 袋。点“跳跃”跳上摊位。"]],
   ["Jump again in mid-air to reach the lipstick.", ["แตะกระโดดซ้ำกลางอากาศเพื่อเก็บลิปสติก", "在空中再跳一次拿到口红。"]],
   ["Take the chick up to the nest on the right.", ["พาลูกนกขึ้นไปที่รังทางขวา", "把小鸟送到右上方的鸟巢。"]],
   ["Now find 好 (hǎo) in the gold circle.", ["ตามหา 好 (ห่าว) ในวงสีทอง", "现在去找金圈里的“好”（hǎo）。"]],
   ["← Go back for {0}.", ["← ย้อนกลับไปหา{0}", "← 回去找{0}。"]],
   ["← Go back for {0} to continue.", ["← ย้อนกลับไปหา{0}ก่อน", "← 先回去找{0}才能继续。"]],
   ["the chips", ["กล้วยฉาบ", "香蕉片"]],
   ["the jeans", ["กางเกงยีนส์", "牛仔裤"]],
   ["the lipstick", ["ลิปสติก", "口红"]],
   ["the chick", ["ลูกนก", "小鸟"]],
   ["the nest", ["รังนก", "鸟巢"]],
   ["the switch", ["สวิตช์", "开关"]],
   ["the target", ["เป้า", "靶子"]],
   ["the tape", ["เทปเพลง", "伴奏带"]],
   ["the crossing", ["ทางข้าม", "路口"]],
   ["your photo", ["จุดถ่ายรูป", "拍照点"]],
   ["Monkey plugs it in. Back to 100%! Grab two bags for the road.", ["เจ้าจ๋อเสียบให้แล้ว แบตเต็ม 100%! เก็บอีก 2 ถุงไว้กินระหว่างทาง", "小猴接上电源，电量回到 100%！再带两袋路上吃。"]],
   ["Yum! {0} of 3 bags.", ["อร่อย! ได้ {0} จาก 3 ถุงแล้ว", "真香！已收集 {0}/3 袋。"]],
   ["One switch left!", ["เหลืออีกหนึ่งสวิตช์!", "还剩一个开关！"]],
   ["Jeans on! Jump up to grab the bow.", ["ใส่ยีนส์แล้ว! กระโดดขึ้นไปเก็บโบเลย", "穿上牛仔裤啦！跳起来拿蝴蝶结吧。"]],
   ["你 (nǐ) means you. Now get 好.", ["你 (หนี่) แปลว่าคุณ ไปเก็บ 好 กัน", "拿到“你”（nǐ）了，再去拿“好”。"]],
   ["One camera down. Watch the next light.", ["ผ่านกล้องแรกแล้ว ดูไฟดวงต่อไปนะ", "第一道过了，留意下一盏灯。"]],
   ["Found you! Let’s get you home.", ["เจอแล้ว! กลับบ้านกันนะ", "找到你啦！送你回家吧。"]],
   ["One more switch to light the stage.", ["กดอีกหนึ่งสวิตช์เพื่อเปิดไฟเวที", "再按一个开关就能点亮舞台。"]],
   ["Move closer or climb higher. Look for the green ring.", ["ขยับเข้าใกล้หรือกระโดดขึ้นอีกนิด มองหาวงสีเขียว", "再靠近一点或跳高一点，留意绿色圆圈。"]],
   ["Monkey can fetch items marked with a pink ring.", ["เจ้าจ๋อช่วยเก็บของในวงสีชมพูได้", "小猴可以帮你拿粉色圆圈里的物品。"]],
   ["Shield used! −25 Karma. Battery protected.", ["ใช้โล่แล้ว −25 แต้มบุญ แบตไม่ลด", "护盾生效！福气值 −25，电量不变。"]],
   ["Bad Karma! Battery −20%.", ["ชนแล้ว! แบตลด 20%", "撞到了！电量 −20%。"]],
   ["Call dropped! Monkey plugs you in. Calling Bint back…", ["สายหลุด! เจ้าจ๋อเสียบสายชาร์จให้แล้ว กำลังโทรกลับหาบิ๊นท์…", "断线了！小猴接上了充电宝，正在回拨给 Bint……"]],
   ["Bint’s back on the line. Battery at 100%!", ["บิ๊นท์รับสายแล้ว แบตเต็ม 100%!", "又接通 Bint 啦，电量 100%！"]],
   ["Red light! Wait for green.", ["ไฟแดง! รอไฟเขียวก่อน", "红灯！等变绿再走。"]],
   ["+75 Good Karma! Your shield is ready.", ["+75 แต้มบุญ! โล่พร้อมใช้แล้ว", "福气值 +75！护盾已就绪。"]],
   ["Power bank connected · {0}% charge", ["เสียบพาวเวอร์แบงก์แล้ว · แบต {0}%", "充电宝已连接 · 电量 {0}%"]],
   // Duet and ending
   ["Tap Sing as each note crosses the pink circle. Hit five to finish.", ["แตะร้องเพลงเมื่อโน้ตผ่านวงสีชมพู ให้ตรงจังหวะ 5 ครั้ง", "音符进入粉色圆圈时点“唱歌”，唱准 5 个音符即可完成。"]],
   ["Tap Sing when the note reaches the pink circle.", ["แตะร้องเพลงเมื่อโน้ตถึงวงสีชมพู", "音符到达粉色圆圈时点“唱歌”。"]],
   ["In tune! {0} of 5", ["ตรงจังหวะ! {0}/5", "唱准了！{0}/5"]],
   ["A little early. Watch the note.", ["เร็วไปนิด ดูตัวโน้ตนะ", "早了一点，注意音符。"]],
   ["Almost! Try the next note.", ["เกือบแล้ว! ลองโน้ตถัดไป", "差一点！试试下一个音符。"]],
   ["10 STOPS · {0} GOLD HEARTS · {1}%", ["10 จุด · หัวใจทอง {0} ดวง · แบต {1}%", "10 站 · {0} 颗金心 · 电量 {1}%"]],
   ["“You can hang up now.”", ["“วางสายได้แล้วนะ”", "“现在可以挂电话啦。”"]],
   ["“Why?” Ponor asks. Bint takes her hand. “Because I’m right here.” Thongs go wild.", ["“ทำไมล่ะ” Ponor ถาม บิ๊นท์จับมือเธอ “ก็อยู่ตรงนี้แล้วไง” ไอ้ทองกรี๊ดลั่น", "“为什么？”Ponor 问。Bint 牵起她的手：“因为我就在你身边呀。”Thongs 欢呼起来。"]],
   ["Play again", ["เล่นอีกครั้ง", "再玩一次"]],
   ["Sing with Bint", ["ร้องคู่กับบิ๊นท์", "和 Bint 合唱"]],
   ["♫    Ponor’s surprise duet    ♫", ["♫    เพลงคู่เซอร์ไพรส์ของ Ponor    ♫", "♫    Ponor 的惊喜合唱    ♫"]],
   ["Bint is waiting", ["บิ๊นท์รออยู่", "Bint 在等你"]],
   ["left", ["ซ้าย", "向左"]],
   ["right", ["ขวา", "向右"]],
   ["m", ["ม.", "米"]],
   ["Monkey is on it!", ["เจ้าจ๋อกำลังไป!", "小猴出发了！"]],
   ["Tap Monkey now", ["แตะเจ้าจ๋อเลย", "快点“小猴”"]],
   ["STOP", ["หยุด", "停"]],
   ["GO", ["ไปเลย", "走"]],
   ["Ready  ✓", ["พร้อมแล้ว ✓", "准备好了 ✓"]],
   ["Shield", ["โล่", "护盾"]],
   // Replay, map and practice
   ["PONOR · {0}", ["Ponor · {0}", "Ponor · {0}"]],
   ["I can hear you twice!", ["ได้ยินเสียงเธอสองทางเลย!", "我听到两个你了！"]],
   ["“Ponor, still there?”", ["“Ponor ยังอยู่ไหม”", "“Ponor，你还在吗？”"]],
   ["I can hear Bint on my phone and over the speakers. Thongs are cheering. Monkey, hit the lights!", ["ได้ยินเสียงบิ๊นท์ทั้งในสายและจากลำโพง ไอ้ทองส่งเสียงเชียร์แล้ว เจ้าจ๋อ เปิดไฟเลย!", "手机和音箱里都是 Bint 的声音。Thongs 已经在欢呼了。小猴，开灯！"]],
   ["“Yep, I’m here! Can you hear that crunching? That’s Monkey.” I’d better get moving. Thongs are waiting!", ["“อยู่จ้า! ได้ยินเสียงกรอบ ๆ ไหม เจ้าจ๋อกินอยู่น่ะ” รีบไปดีกว่า ไอ้ทองรออยู่!", "“在呀！听到咔嚓声了吗？是小猴在吃零食。”得赶紧出发了，Thongs 在等我呢！"]],
   ["Stop {0} of 10 · {1} · {2}", ["จุดที่ {0}/10 · {1} · {2}", "第 {0}/10 站 · {1} · {2}"]],
   ["Final duet", ["เพลงคู่ส่งท้าย", "压轴合唱"]],
   ["Stop {0} · {1}", ["จุดที่ {0} · {1}", "第 {0} 站 · {1}"]],
   ["Tap Sing when the note enters the pink circle. Hit five notes to finish.", ["เมื่อโน้ตเข้าวงสีชมพู ให้แตะร้องเพลงให้ตรงจังหวะ 5 ครั้ง", "音符进入粉色圆圈时点“唱歌”，唱准 5 个音符即可完成。"]],
   ["Collect three bags of banana chips. Monkey plugs in your power bank after the first bag.", ["เก็บกล้วยฉาบ 3 ถุง พอได้ถุงแรกเจ้าจ๋อจะเสียบพาวเวอร์แบงก์ให้", "收集 3 袋香蕉片。拿到第一袋后，小猴就会帮你接上充电宝。"]],
   ["Practice · {0}", ["ฝึกซ้อม · {0}", "练习 · {0}"]],
   ["Your journey", ["เส้นทางของคุณ", "你的旅程"]],
   ["In your bag", ["ในกระเป๋า", "背包"]],
   ["Power bank", ["พาวเวอร์แบงก์", "充电宝"]],
   ["Phone", ["มือถือ", "手机"]],
   ["banana chips", ["กล้วยฉาบ", "香蕉片"]],
   ["backing track", ["เทปเพลง", "伴奏带"]],
   ["jeans", ["กางเกงยีนส์", "牛仔裤"]],
   ["stage pass", ["บัตรผ่าน", "后台通行证"]],
   ["Refreshing the page restarts at Level 1. Enter a nickname at the market to rank. Unlocked stops stay available for practice.", ["รีเฟรชหน้าเกมเพื่อเริ่มใหม่ที่ด่าน 1 ใส่ชื่อเล่นที่ตลาดเพื่อเข้าร่วมจัดอันดับ ด่านที่ปลดล็อกแล้วยังเลือกเล่นเพื่อฝึกได้", "刷新页面后从第 1 关重新开始。在市场输入昵称即可参与排名。已解锁的关卡仍可用于练习。"]],
   ["Hold still…", ["อยู่นิ่ง ๆ นะ…", "别动哦……"]],
 ])

 phrases.set("Collect five bags. Jump onto the moving stalls and over carts.",["เก็บกล้วยฉาบ 5 ถุง กระโดดขึ้นแผงลอยที่เลื่อนได้และข้ามรถเข็น", "收集 5 袋香蕉片。跳上移动摊位，跳过手推车。"])
 phrases.set("Collect three notes and the tape. Sing four beats at the mic.",["เก็บโน้ต 3 ตัวกับเทป แล้วร้องตามจังหวะที่ไมค์ 4 ครั้ง", "集齐 3 个音符和磁带，在麦克风前唱准 4 拍。"])
 phrases.set("Open both shutters. Return a ball at each of three tables.",["เปิดประตูทั้งสองบาน ตีลูกกลับโต๊ะละ 1 ครั้งให้ครบ 3 โต๊ะ", "打开两道卷帘门，在三张球桌各回球一次。"])
 phrases.set("Find jeans, a bow, a bag and lipstick. Jump over moving racks.",["เก็บยีนส์ โบ กระเป๋าและลิปสติก กระโดดข้ามราวเสื้อผ้า", "收集牛仔裤、蝴蝶结、包包和口红。跳过移动衣架。"])
 phrases.set("Follow the gold letters to say “Hi, I’m here!” 你好，我来了！",["เก็บอักษรในวงสีทองเพื่อบอกว่า “สวัสดี มาถึงแล้ว!” 你好，我来了！", "按顺序收集金圈里的字，拼出“你好，我来了！”"])
 phrases.set("Use Monkey to light three moving targets and lower the bridge.",["ให้เจ้าจ๋อแตะเป้าเคลื่อนที่ 3 จุดเพื่อเปิดสะพาน", "让小猴点亮 3 个移动的靶子，放下吊桥。"])
 phrases.set("Follow four pose cues on the stars. Jump over the flashes.",["โพสตามคำใบ้บนดาว 4 จุด กระโดดข้ามแสงแฟลช", "在 4 颗星上按提示摆姿势，跳过闪光灯。"])
 phrases.set("Light three switches and find the stage pass. Bint is waiting!",["เปิดสวิตช์ 3 จุดแล้วหาบัตรขึ้นเวที บิ๊นท์รออยู่!", "打开 3 个开关并找到舞台通行证。Bint 在等你！"])
 phrases.set("Photos done! Head backstage.",["ถ่ายเสร็จแล้ว ไปหลังเวทีกัน", "拍完啦！去后台吧。"])
 phrases.set("Tap Return when the ball reaches the paddle.",["แตะตีคืนเมื่อลูกมาถึงไม้", "球到球拍时点“回球”。"])
 phrases.set("Tap Sing when the note enters the pink circle.",["แตะร้องเพลงเมื่อโน้ตเข้าวงสีชมพู", "音符进入粉圈时点“唱歌”。"])
 phrases.set("Jump onto the stage to meet Bint.",["กระโดดขึ้นเวทีไปหาบิ๊นท์", "跳上舞台去见 Bint。"])
 phrases.set("Climb under the tape. Tap Monkey when the ring turns green.",["ขึ้นไปใต้เทป รอวงเปลี่ยนเป็นสีเขียวแล้วแตะเจ้าจ๋อ", "爬到磁带下方，等圆圈变绿再点“小猴”。"])
 phrases.set("Step up to the table and return the ball.",["เดินไปที่โต๊ะแล้วตีลูกกลับ", "走到球桌前回球。"])
 phrases.set("Jump closer. Tap Monkey when the ring turns green.",["กระโดดเข้าใกล้ รอวงเปลี่ยนเป็นสีเขียวแล้วแตะเจ้าจ๋อ", "跳近一点，等圆圈变绿再点“小猴”。"])
 phrases.set("Find {0} in order.  你好，我来了！",["เก็บ {0} ตามลำดับ  你好，我来了！", "下一字是“{0}”。你好，我来了！"])
 phrases.set("Reach the clapperboard before time runs out!",["ไปให้ถึงสเลตก่อนหมดเวลา!", "倒计时结束前赶到场记板！"])
 phrases.set("Land on each glowing stone.",["กระโดดลงบนหินที่เรืองแสงทีละก้อน", "依次跳到发光的石头上。"])
 phrases.set("Face left on the star and let go.",["ยืนบนดาว หันซ้ายแล้วปล่อยปุ่ม", "在星星上面向左边，松开按键。"])
 phrases.set("Face right on the star and let go.",["ยืนบนดาว หันขวาแล้วปล่อยปุ่ม", "在星星上面向右边，松开按键。"])
 phrases.set("Jump on the star for an action shot.",["กระโดดบนดาวให้กล้องจับภาพ", "站在星星上跳起来拍照。"])
 phrases.set("Stand on the star and tap Monkey.",["ยืนบนดาวแล้วแตะเจ้าจ๋อ", "站在星星上点“小猴”。"])
 phrases.set("Grab your stage pass on the ledge.",["เก็บบัตรขึ้นเวทีบนแท่น", "拿到平台上的舞台通行证。"])
 phrases.set("Fully charged! Pick up four more bags.",["แบตเต็มแล้ว! เก็บอีก 4 ถุงนะ", "充满了！再拿 4 袋。"])
 phrases.set("Return",["ตีคืน", "回球"])
 phrases.set("A little early. Watch the circle.",["เร็วไปนิด รอดูวงกลม", "早了一点，注意圆圈。"])
 phrases.set("Almost! Try the next one.",["เกือบแล้ว ลองอีกครั้ง", "差一点！再试一次。"])
 phrases.set("the star",["ดาว", "星星"])
 phrases.set("the mic",["ไมค์", "麦克风"])
 phrases.set("the table",["โต๊ะปิงปอง", "球桌"])
 phrases.set("the bow",["โบ", "蝴蝶结"])
 phrases.set("the bag",["กระเป๋า", "包包"])
 phrases.set("the clapperboard",["สเลต", "场记板"])
 phrases.set("the stone",["ก้อนหิน", "石头"])
 phrases.set("the pass",["บัตรขึ้นเวที", "通行证"])
 phrases.set("The call uses 1% every two seconds. At 0%, retry this stop with a full battery.",["การคุยสายใช้แบต 1% ทุก 2 วินาที เมื่อแบตหมดจะเริ่มด่านนี้ใหม่พร้อมแบตเต็ม", "通话每两秒耗电 1%。电量耗尽后会满电重试本站。"])
 phrases.set("Stage pass",["บัตรขึ้นเวที", "通行证"])
 phrases.set("Strike a pose",["โพสท่า", "摆姿势"])
 phrases.set("Jump from the lower stall to the higher one.",["กระโดดจากแผงล่างขึ้นไปแผงที่สูงกว่า","从矮摊位跳到高摊位。"])
 phrases.set("Move the paddle with ← or →. It returns the ball for you.",["เลื่อนไม้ด้วย ← หรือ → ไม้จะตีลูกกลับเอง", "用 ← 或 → 移动球拍，接到球就会自动回击。"])
 phrases.set("Tap the words in order to say “Hi, I’m here!”",["แตะคำตามลำดับเพื่อพูดว่า “สวัสดี เรามาแล้ว!”", "按顺序点词语，拼出“你好，我来了！”"])
 phrases.set("Hold to draw the bow. Release when the dot turns green.",["กดค้างเพื่อดึงสายธนู ปล่อยเมื่อจุดเป็นสีเขียว", "按住拉弓，圆点变绿时松手。"])
 phrases.set("Tap the singer’s name as the note reaches the circle.",["แตะชื่อนักร้องเมื่อโน้ตถึงวงกลม", "音符进入圆圈时，点对应歌手的名字。"])
 phrases.set("Hold to aim",["กดค้างเพื่อเล็ง", "按住瞄准"])
 phrases.set("Try {0} next.",["ลอง {0} ต่อเลย", "接下来试试“{0}”。"])
 phrases.set("Follow the dotted line with your paddle.",["เลื่อนไม้ไปรอที่ปลายเส้นประ", "把球拍移到虚线末端。"])
 phrases.set("A little more power!",["เพิ่มแรงอีกนิด!", "再用力一点！"])
 phrases.set("A little less power!",["เบาอีกนิด!", "再轻一点！"])
 phrases.set("Open the shutters and play three rallies.",["เปิดประตูและตีปิงปองสามรอบ", "打开卷帘门，完成三轮对打。"])
 phrases.set("Collect the characters and build a sentence.",["เก็บตัวอักษรจีนแล้วเรียงเป็นประโยค", "收集汉字，拼成一句话。"])
 phrases.set("Shoot three targets to lower the bridge.",["ยิงให้โดนทั้งสามเป้าเพื่อให้สะพานลง", "射中三个靶子，放下吊桥。"])
 phrases.set("the classroom",["ห้องเรียน", "教室"])
 phrases.set("the bow stand",["จุดยิงธนู", "射箭区"])
 phrases.set("Go to the board to build your greeting.",["ไปที่กระดานเพื่อเรียงคำทักทาย", "到黑板前拼出问候语。"])
 phrases.set("Walk to the bow stand to take a shot.",["ไปที่จุดยิงธนูเพื่อยิงเป้า", "走到射箭区开始射箭。"])
 phrases.set("Your turn, {0}!",["ตา {0} แล้ว!", "轮到{0}了！"])
 phrases.set("Ponor",["Ponor", "Ponor"])
 phrases.set("Save me a bag, Ponor!",["เก็บไว้ให้เราถุงนึงนะ Ponor!", "Ponor，给我留一袋！"])
 phrases.set("Is that Monkey crunching?",["เสียงเจ้าจ๋อเคี้ยวขนมเหรอ", "是小猴在嚼香蕉片吗？"])
 phrases.set("Just one bag for Monkey, OK?",["ให้เจ้าจ๋อแค่ถุงเดียวนะ", "只给小猴一袋，好吗？"])
 phrases.set("Sing me the first line?",["ร้องท่อนแรกให้ฟังหน่อยสิ", "唱第一句给我听听？"])
 phrases.set("I’ll take the high notes!",["เดี๋ยวเราร้องเสียงสูงเอง!", "高音交给我！"])
 phrases.set("Our song’s on the list!",["มีเพลงเราด้วย!", "歌单里有我们的歌！"])
 phrases.set("Was that a ping pong ball?",["เมื่อกี้เสียงลูกปิงปองเหรอ", "刚才是乒乓球的声音吗？"])
 phrases.set("Bet you can beat Monkey!",["พนันเลยว่าเธอชนะเจ้าจ๋อได้!", "我猜你能赢小猴！"])
 phrases.set("Can I have the next game?",["เกมหน้าขอเล่นด้วยนะ", "下一局让我来，好吗？"])
 phrases.set("I voted for the jeans!",["เราเชียร์กางเกงยีนส์นะ!", "我投牛仔裤一票！"])
 phrases.set("Wear that bow I love?",["ติดโบอันที่เราชอบได้ไหม", "戴上我喜欢的蝴蝶结吧？"])
 phrases.set("Save that lipstick for me!",["เก็บลิปแท่งนั้นไว้ให้เรานะ!", "那支口红给我留着！"])
 phrases.set("How do I say hello?",["สวัสดีพูดยังไงนะ", "怎么打招呼呀？"])
 phrases.set("Teach me a little Chinese?",["สอนภาษาจีนเราหน่อยสิ", "教我一句中文吧？"])
 phrases.set("Try your greeting on me!",["ลองทักทายเราดูสิ!", "先跟我练习打招呼吧！"])
 phrases.set("A bullseye for me?",["ยิงเข้ากลางเป้าให้เราหน่อยสิ", "为我射个靶心吧？"])
 phrases.set("Steady hands, Ponor!",["มือนิ่ง ๆ นะ Ponor!", "Ponor，手要稳哦！"])
 phrases.set("I’m holding my breath!",["เรากลั้นหายใจรอเลย!", "我都屏住呼吸了！"])
 phrases.set("Are you filming a chase?",["ถ่ายฉากไล่ล่าอยู่เหรอ", "在拍追逐戏吗？"])
 phrases.set("Lieutenant Peem, is that you?",["หมวดพีมเหรอคะเนี่ย", "是你吗，Peem 警官？"])
 phrases.set("Did they just yell ‘Action’?",["เมื่อกี้ได้ยินว่าแอ็กชันเหรอ", "刚才有人喊开拍了吗？"])
 phrases.set("Can you hear that chirping?",["ได้ยินเสียงนกร้องไหม", "听见小鸟叫了吗？"])
 phrases.set("I’ll breathe with you, Ponor.",["เราจะหายใจไปพร้อมเธอนะ Ponor", "Ponor，我陪你一起深呼吸。"])
 phrases.set("It’s so peaceful there.",["ที่นั่นสงบจังเลย", "你那边好安静呀。"])
 phrases.set("Send me that photo!",["ส่งรูปนั้นให้เราด้วยนะ!", "那张照片发给我吧！"])
 phrases.set("Do our heart pose!",["ทำท่าหัวใจของเราสิ!", "摆个我们的爱心姿势吧！"])
 phrases.set("Get Monkey in the shot!",["ให้เจ้าจ๋อเข้ากล้องด้วยนะ!", "让小猴也入镜吧！"])
 phrases.set("I’m just behind the curtain!",["เราอยู่หลังม่านนี่เอง!", "我就在幕布后面！"])
 phrases.set("Thongs are calling your name!",["Thongs เรียกชื่อเธอกันใหญ่เลย!", "Thongs 在喊你的名字呢！"])
 phrases.set("Your mic is right next to mine!",["ไมค์เธออยู่ข้างไมค์เราเลย!", "你的话筒就在我的旁边！"])
 phrases.set("The arrows move you. Jump over the pink belts.",["ทางเลื่อนพาไปตามลูกศร กระโดดข้ามทางสีชมพู","传送带按箭头方向移动。跳过粉色传送带。"])
 phrases.set("Use ← and → to walk or move the paddle. Space jumps or sings. M sends Monkey. Use 1, 2 and 3 for words. Hold Space to aim and release to shoot. In the duet, use Space for Ponor and M for Bint.",["ใช้ ← และ → เพื่อเดินหรือเลื่อนไม้ปิงปอง กด Space เพื่อกระโดดหรือร้องเพลง กด M เพื่อเรียกเจ้าจ๋อ ใช้ 1 2 3 เลือกคำ กด Space ค้างเพื่อเล็งแล้วปล่อยเพื่อยิง ตอนร้องคู่กด Space สำหรับ Ponor และ M สำหรับบิ๊นท์","用 ← 和 → 移动或控制球拍。空格键跳跃或唱歌，M 键呼叫小猴。用数字键 1、2、3 选词。按住空格键瞄准，松手射箭。合唱时按空格键选 Ponor，按 M 键选 Bint。"])
 phrases.set("Cross on green. The 35s chase starts after the second light.",["ข้ามตอนไฟเขียว ผ่านไฟดวงที่สองแล้วจะเริ่มจับเวลา 35 วินาที", "绿灯时通过。过了第二盏灯，35 秒倒计时就开始了。"])
 phrases.set("Checkpoint! Reach the clapperboard in {0} seconds.",["ถึงจุดเช็กพอยต์แล้ว! ไปให้ถึงสเลตใน {0} วินาที", "已到达存档点！在 {0} 秒内赶到场记板。"])
 phrases.set("Cross on green and run to the clapperboard.",["ข้ามตอนไฟเขียวแล้ววิ่งไปหาสเลต", "绿灯时通过，跑向场记板。"])
 phrases.set("Chase",["ฉากไล่ล่า", "追逐"])
 phrases.set("5 seconds left!",["เหลือ 5 วินาที!", "还剩 5 秒！"])
 phrases.set("Time’s up!",["หมดเวลาแล้ว!", "时间到！"])
 phrases.set("You cleared the first two lights. Try again from the second light with {0} seconds on the clock.",["ผ่านไฟสองดวงแรกแล้ว ลองอีกครั้งจากไฟดวงที่สอง มีเวลา {0} วินาที", "前两盏灯已通过。从第二盏灯再试一次，倒计时重置为 {0} 秒。"])
 phrases.set("Retry chase",["ลองฉากไล่ล่าอีกครั้ง", "重试追逐"])
 phrases.set("Battery empty",["แบตหมดแล้ว", "电量耗尽"])
 phrases.set("The call dropped at 0%. Monkey will recharge your phone so you can restart Level 7 with 100%.",["แบตเหลือ 0% สายเลยหลุด เจ้าจ๋อจะชาร์จให้เต็ม 100% แล้วเริ่มด่าน 7 ใหม่", "电量降到 0%，通话中断了。小猴会把手机充到 100%，让你重新开始第 7 关。"])
 phrases.set("Restart Level 7",["เริ่มด่าน 7 ใหม่", "重新开始第 7 关"])
 phrases.set("Run to the clapperboard!",["วิ่งไปหาสเลตเลย!", "快跑到场记板！"])
 phrases.set("Your nickname will be public. Reach Level 2 to post your first score.",["ชื่อเล่นจะแสดงให้ทุกคนเห็น เมื่อถึงด่าน 2 คะแนนแรกจะขึ้นบนกระดาน", "昵称会公开显示。进入第 2 关后会提交首次成绩。"])
 phrases.set("Choose a nickname. Reach Level 2 to save your first score on this device.",["เลือกชื่อเล่น เมื่อถึงด่าน 2 คะแนนแรกจะบันทึกในเครื่องนี้", "输入昵称。进入第 2 关后会在此设备上保存首次成绩。"])
 phrases.set("Playing as",["กำลังเล่นในชื่อ", "当前昵称"])
 phrases.set("Collect all five bags and walk right into Karaoke Club to post your first score.",["เก็บให้ครบ 5 ถุง แล้วเดินไปทางขวาเข้าร้านคาราโอเกะเพื่อบันทึกคะแนนแรก", "收集全部 5 袋香蕉片，向右走进卡拉 OK 俱乐部即可提交首次成绩。"])
 phrases.set("Practice only",["โหมดฝึกซ้อม", "练习模式"])
 phrases.set("To rank, start at the market with a nickname.",["หากต้องการเข้าร่วมจัดอันดับ ให้ใส่ชื่อเล่นแล้วเริ่มที่ตลาด", "想要上榜，请输入昵称并从市场开始。"])
 phrases.set("Switch to practice? This ends your ranked run. Your previous scores will stay on the board.",["เปลี่ยนเป็นโหมดฝึกซ้อมไหม? รอบจัดอันดับนี้จะสิ้นสุดลง คะแนนที่บันทึกไว้จะยังอยู่", "切换到练习模式吗？本次排名挑战将结束，已保存的成绩会保留。"])
 phrases.set("Score saved",["บันทึกคะแนนแล้ว", "成绩已保存"])
 phrases.set("Your higher score stays on the board.",["กระดานจะเก็บคะแนนสูงสุดไว้", "排行榜保留你的更高分。"])
 phrases.set("Score not accepted. Finish the next level to try again.",["ระบบไม่รับคะแนนนี้ ผ่านด่านถัดไปเพื่อลองอีกครั้ง", "成绩未获接受。完成下一关后会重试。"])
 phrases.set("Score not accepted.",["ระบบไม่รับคะแนนนี้", "成绩未获接受。"])
 phrases.set("Saved for this session only.",["บันทึกเฉพาะครั้งนี้เท่านั้น", "成绩仅在本次游戏中有效。"])
 phrases.set("Jump or double jump to touch the gold heart in the purple circle. There’s one in each level.",["กระโดดหรือกระโดดสองครั้งให้แตะหัวใจทองในวงกลมสีม่วง แต่ละด่านมีหนึ่งดวง", "跳跃或二段跳，碰到紫色圆圈里的金心。每关有一颗。"])
 phrases.set("Each heart gives you one shield. It automatically blocks one hit. Unused shields carry over to the next level.",["หัวใจแต่ละดวงให้โล่หนึ่งอัน โล่จะป้องกันการชนหนึ่งครั้งโดยอัตโนมัติ โล่ที่เหลือใช้ต่อในด่านถัดไปได้", "每颗金心送你一个护盾，自动抵挡一次碰撞。没用完的护盾可以带到下一关。"])
 phrases.set("Karma is your score. Each heart adds 50 Karma plus 25 for its shield. When the shield blocks a hit, you keep the 50 and lose the 25 bonus.",["แต้มบุญคือคะแนนของคุณ หัวใจแต่ละดวงให้ 50 แต้มและโบนัสจากโล่อีก 25 แต้ม เมื่อโล่ป้องกันการชน คุณจะเสียเฉพาะโบนัส 25 แต้ม", "福气值就是你的分数。每颗金心加 50 点，护盾额外加 25 点。护盾抵挡碰撞时只扣掉这 25 点奖励，保留原来的 50 点。"])
 phrases.set("Start at the market with a nickname. Collect five bags and walk right into Karaoke Club to post your first score. Only your best score can appear in the Top 20. Guest and practice games don’t count.",["ใส่ชื่อเล่นแล้วเริ่มที่ตลาด เก็บให้ครบ 5 ถุงแล้วเดินไปทางขวาเข้าร้านคาราโอเกะเพื่อส่งคะแนนแรก เฉพาะคะแนนสูงสุดของแต่ละชื่อเท่านั้นที่มีสิทธิ์ติด 20 อันดับแรก การเล่นแบบผู้เยี่ยมชมและโหมดฝึกซ้อมไม่นับคะแนน", "输入昵称，从市场出发。集齐 5 袋香蕉片后向右走进卡拉 OK，系统会提交首次成绩。每个昵称仅以最高分参与前 20 名排名。游客和练习模式不计入排名。"])
 phrases.set("Recent games",["เกมล่าสุด", "最近游戏"])
 phrases.set("See your last 20 games with a nickname on this device under Top 20 › Recent games.",["ดู 20 เกมล่าสุดที่เล่นด้วยชื่อเล่นในเครื่องนี้ได้ที่ ท็อป 20 › เกมล่าสุด", "在“前 20 名 › 最近游戏”中查看本设备上最近 20 局使用昵称的游戏。"])
 phrases.set("Good Karma",["แต้มบุญ", "福气值"])
 phrases.set("Gold heart",["หัวใจทอง", "金心"])
 phrases.set("Last 20 games on this device",["20 เกมล่าสุดในเครื่องนี้", "本设备最近 20 局"])
 phrases.set("Start a game with a nickname to see it here.",["เริ่มเกมด้วยชื่อเล่นเพื่อดูประวัติที่นี่", "输入昵称开始游戏后，即可在这里查看记录。"])
 phrases.set("Level 1 started",["เริ่มด่าน 1 แล้ว", "已开始第 1 关"])
 phrases.set("Cleared {0}/10",["ผ่านแล้ว {0}/10 ด่าน", "已通过 {0}/10 关"])
 phrases.set("Scores update when you clear a level.",["คะแนนจะอัปเดตเมื่อผ่านแต่ละด่าน", "每次过关后更新分数。"])
 phrases.set("Recent games are only available in this session.",["ประวัติเกมดูได้เฉพาะรอบนี้เท่านั้น", "最近游戏仅在本次会话中可见。"])
 phrases.set("Back to Top 20",["กลับไปท็อป 20", "返回前 20 名"])
 const button = document.getElementById('language')
 const picker = document.getElementById('languages')
 const options = [...picker.querySelectorAll('button[lang]')]
 const bindings = new Map()
 const literals = []
 const attrs = []
 function translate(key) {
   if (Array.isArray(key)) {
     const [pattern, ...parts] = key
     return translate(pattern).replace(/\{(\d+)\}/g, (_, n) => translate(parts[n]))
   }
   if (language === 'en-GB' || typeof key !== 'string') return key
   return phrases.get(key)?.[language === 'th' ? 0 : 1] ?? key
 }
 function put(el, key) {
   if (bindings.get(el) === key) return
   bindings.set(el, key)
   const next = translate(key)
   if (el.textContent !== next) el.textContent = next
 }
 // Keep nested icons, buttons and navigation links intact.
 const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
 for (let node=walker.nextNode(); node; node=walker.nextNode()) {
   const key=node.data.trim()
   if (key && phrases.has(key) && !node.parentElement.closest('script,style,#languages button,#language'))
     literals.push({node,key,original:node.data})
 }
 for (const el of document.querySelectorAll('[aria-label],[placeholder],img[alt]')) {
   for (const attr of ['aria-label','placeholder','alt']) {
     const key=el.getAttribute(attr)
     if (key) attrs.push({el,attr,key})
   }
 }
 function render() {
   document.documentElement.lang = language
   document.title = translate('Ponor’s Arcade')+' | '+translate('Who Drained My Battery?!')
   button.querySelector('span').textContent = languages[language]
   for (const option of options) option.setAttribute('aria-pressed',String(option.lang===language))
   for (const {node,key,original} of literals)
     if (node.isConnected) node.data=original.replace(key,translate(key))
   for (const {el,attr,key} of attrs) {
     const onCall = el.id === 'ring' && bindings.get(el.querySelector('small')) === 'On call'
     el.setAttribute(attr,translate(onCall ? 'On a call with Bint' : key))
   }
   for (const [el,key] of bindings) el.textContent=translate(key)
 }
 button.onclick=()=>{
   resetInput()
   picker.showModal()
   options.find(b=>b.lang===language).focus()
 }
 picker.querySelector('.close').onclick=()=>picker.close()
 for (const option of options) option.onclick=()=>{
   if (option.lang!==language) {
     language=option.lang
     try {localStorage.setItem(storageKey,language)} catch {}
     render()
     window.dispatchEvent(new Event('ponorlanguage'))
   }
   picker.close()
 }
 render()
 return {translate,put,open:()=>picker.open}
})()
const {translate:tr,put:putText}=localeUI
