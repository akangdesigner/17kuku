/* 紅花（原名：撿到的手機）— 第一段（第 1–3 關）
   stage 0：還沒解鎖過
   stage 1：已解鎖，找她最後去了哪（第 2 關）
   stage 2：找到清溪宮，解籤詩密碼（第 3 關）
   stage 3：打開隱藏資料夾，第一段完成 */
(() => {
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2 = n => String(n).padStart(2, '0');

/* ---------- 存檔 ---------- */
const KEY = 'picked-phone-v1';
const IN_ROOM = /[?&]room/.test(location.search); // 被放進密室當「手上的手機」
if (!IN_ROOM && self === top) location.replace('room.html'); // 遊戲入口一律是密室
const toRoom = m => { try { parent.postMessage(Object.assign({pp:1}, m), '*'); } catch(e) {} };
let S = {stage:0, notes:[], read:{}, sent:{}, tl:'12/12', hist:{}, cnt:{}, conv:{}};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };

/* ---------- 圖示 ---------- */
const IC = {
tor:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#2c2c2e"/><path d="M22 12h16v6l-4 8v20a4 4 0 0 1-8 0V26l-4-8z" fill="#fff"/><rect x="22" y="12" width="16" height="4" fill="#ffd60a"/><circle cx="30" cy="33" r="2.2" fill="#2c2c2e"/></svg>',
msg:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#34c759"/><path d="M30 15c-9.4 0-17 6.3-17 14 0 4.3 2.4 8.2 6.2 10.8L18 46l7-3.4c1.6.4 3.3.6 5 .6 9.4 0 17-6.3 17-14S39.4 15 30 15z" fill="#fff"/></svg>',
pho:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#ffb340"/><rect x="11" y="15" width="38" height="30" rx="4" fill="#fff"/><path d="M14 42l10-12 7 8 5-5 10 9z" fill="#4a90d9"/><circle cx="39" cy="23" r="3.5" fill="#ffb340"/></svg>',
map:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#e8f0e3"/><path d="M0 40L60 20M20 0l10 60" stroke="#fff" stroke-width="6"/><path d="M38 14c-5 0-9 4-9 9 0 7 9 15 9 15s9-8 9-15c0-5-4-9-9-9z" fill="#ff3b30"/><circle cx="38" cy="23" r="3.5" fill="#fff"/></svg>',
not:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><rect width="60" height="15" fill="#ffcc00"/><path d="M12 28h36M12 37h36M12 46h24" stroke="#c7c7cc" stroke-width="2.5"/></svg>',
tem:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#8e1b1b"/><path d="M10 26l20-11 20 11z" fill="#f3d38a"/><rect x="16" y="27" width="28" height="18" fill="#f3d38a"/><rect x="26" y="33" width="8" height="12" fill="#8e1b1b"/><path d="M8 26h44" stroke="#f3d38a" stroke-width="2"/></svg>',
cam:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#8e8e93"/><rect x="12" y="20" width="36" height="24" rx="5" fill="#2c2c2e"/><circle cx="30" cy="32" r="8" fill="#636366" stroke="#d1d1d6" stroke-width="2"/><rect x="24" y="16" width="12" height="6" rx="2" fill="#2c2c2e"/></svg>',
set:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#8e8e93"/><circle cx="30" cy="30" r="13" fill="none" stroke="#d1d1d6" stroke-width="6" stroke-dasharray="5 3.2"/><circle cx="30" cy="30" r="6" fill="#d1d1d6"/></svg>',
phn:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#34c759"/><path d="M22 15l5 9-3 3c2 4 5 7 9 9l3-3 9 5-2 6c-14 1-28-13-27-27z" fill="#fff"/></svg>',
cal:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><text x="30" y="21" font-size="10" text-anchor="middle" fill="#ff3b30" font-family="sans-serif">週三</text><text x="30" y="47" font-size="26" text-anchor="middle" fill="#111" font-family="sans-serif" font-weight="300">16</text></svg>',
clk:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#1c1c1e"/><circle cx="30" cy="30" r="18" fill="#fff"/><path d="M30 18v12l8 5" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
wea:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#4a6fa5"/><circle cx="24" cy="24" r="9" fill="#ffd60a"/><path d="M20 42h22a7 7 0 0 0 0-14 9 9 0 0 0-17 3 6 6 0 0 0-5 11z" fill="#fff"/></svg>',
chat:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#06c755"/><path d="M30 12c-11.6 0-21 7.6-21 17 0 8.4 7.4 15.4 17.5 16.8.7.1 1.6.5 1.8 1.1.2.5.1 1.4.1 1.9l-.3 1.8c-.1.5-.4 2.1 1.9 1.1 2.3-1 12.4-7.3 16.9-12.5 3.1-3.4 4.1-6.9 4.1-10.2 0-9.4-9.4-17-21-17z" fill="#fff"/><text x="30" y="33.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="10.5" fill="#06c755">LINE</text></svg>',
voc:'<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#1c1c1e"/><path d="M14 30h4M20 22v16M26 16v28M32 24v12M38 18v24M44 27v6" stroke="#ff375f" stroke-width="3" stroke-linecap="round"/></svg>'
};

/* ---------- 頭像 ---------- */
const AV = {
yun:'<img class="avi" src="img/av_yun.jpg" alt="">',
kai:'<img class="avi" src="img/av_kai.jpg" alt="">',
mom:'<img class="avi" src="img/av_mom.jpg" alt="">',
grp:'<img class="avi" src="img/av_g1.jpg" alt="">', cls:'<img class="avi" src="img/av_g2.jpg" alt="">', dorm:'<img class="avi" src="img/av_g3.jpg" alt="">', pin:'<img class="avi" src="img/av_g7.jpg" alt="">', bo:'<img class="avi" src="img/av_g5.jpg" alt="">',
unk:'<span>?</span>'
};

/* ---------- 照片 ---------- */
const RULES = `<ol><li>桌上的<span class="r">紅花</span>是給要走的人的。</li><li>不要<span class="r">騙新娘</span>。</li><li>照片裡<span class="r">沒有影子</span>的人，不要回他訊息。</li><li>凌晨 <span class="r">4:44</span> 的語音留言要倒著聽。</li><li>半夜有人<span class="r">叫你</span>，不要應。</li><li>籤詩要擲到<span class="r">聖筊</span>才算數。</li><li>不要撿路邊的<span class="r">紅包</span>。</li></ol>`;

function scene(kind, fig) {
  const sky = {cat:'#2a2430', market:'#1d1626', school:'#3d5a78', temple:'#120a0c', dorm:'#1b1e2e', street:'#16141c'}[kind] || '#111';
  let s = `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="${sky}"/>`;
  if (kind === 'cat') {
    s += `<rect y="200" width="300" height="100" fill="#3b2f2a"/><rect x="30" y="40" width="110" height="80" fill="#4a3d4a"/><g transform="translate(90 120)"><ellipse cx="60" cy="118" rx="70" ry="12" fill="#000" opacity=".35"/><path d="M10 110q50-90 100 0z" fill="#efe4d0"/><circle cx="60" cy="60" r="38" fill="#efe4d0"/><path d="M28 40l6-30 20 22M92 40l-6-30-20 22" fill="#efe4d0"/><circle cx="46" cy="60" r="5" fill="#222"/><circle cx="74" cy="60" r="5" fill="#222"/><path d="M56 72q4 4 8 0" stroke="#c88" stroke-width="2" fill="none"/></g>`;
  } else if (kind === 'school') {
    s += `<rect y="210" width="300" height="90" fill="#6d6a63"/><rect x="40" y="90" width="220" height="120" fill="#c9b9a0"/>` + [0,1,2,3,4].map(i => `<rect x="${58+i*42}" y="110" width="24" height="30" fill="#5d7a96"/><rect x="${58+i*42}" y="160" width="24" height="30" fill="#5d7a96"/>`).join('') + `<rect x="130" y="70" width="40" height="22" fill="#a33"/><text x="150" y="86" font-size="11" text-anchor="middle" fill="#fff">文學院</text>`;
  } else if (kind === 'market') {
    s += `<rect y="200" width="300" height="100" fill="#0e0c12"/>` + [0,1,2,3].map(i => `<rect x="${i*78}" y="120" width="70" height="80" fill="#2a1d24"/><rect x="${i*78}" y="108" width="70" height="16" fill="${['#c0392b','#d68910','#1e8449','#a93226'][i]}"/><circle cx="${i*78+35}" cy="140" r="4" fill="#ffe08a"/>`).join('') + `<path d="M0 100h300" stroke="#ffe08a" stroke-width="1" stroke-dasharray="2 10"/>` + [40,110,200,250].map((x,i) => `<g transform="translate(${x} 205)" opacity=".85"><circle cy="-38" r="9" fill="#3a3040"/><path d="M-12 -28h24l4 40h-32z" fill="#3a3040"/></g>`).join('');
  } else if (kind === 'temple') {
    s += `<rect y="215" width="300" height="85" fill="#0a0607"/><path d="M40 130l110-50 110 50z" fill="#1e1012"/><path d="M30 132q120-20 240 0" stroke="#3a1a1a" stroke-width="6" fill="none"/><rect x="70" y="132" width="160" height="85" fill="#1a0d0f"/><rect x="128" y="160" width="44" height="57" fill="#2a0a0a"/><circle cx="95" cy="150" r="10" fill="#b3122c"/><circle cx="205" cy="150" r="10" fill="#b3122c"/><circle cx="95" cy="150" r="22" fill="#ff3b30" opacity=".12"/><circle cx="205" cy="150" r="22" fill="#ff3b30" opacity=".12"/><path d="M134 175h32" stroke="#c9a24a" stroke-width="2"/>`;
  } else if (kind === 'dorm') {
    s += `<rect y="200" width="300" height="100" fill="#0d0c10"/><rect x="60" y="60" width="180" height="140" fill="#1c1a22"/>` + [0,1,2].map(r => [0,1,2,3].map(c => `<rect x="${76+c*40}" y="${76+r*40}" width="22" height="24" fill="${(r+c)%3?'#2a2733':'#c9a24a'}" opacity=".8"/>`).join('')).join('');
  } else {
    s += `<rect y="190" width="300" height="110" fill="#0d0c10"/><rect x="20" y="70" width="70" height="120" fill="#1e1b24"/><rect x="200" y="90" width="90" height="100" fill="#1b1820"/><line x1="140" y1="60" x2="140" y2="200" stroke="#333" stroke-width="4"/><circle cx="140" cy="60" r="7" fill="#f6e6b0"/><path d="M140 64L100 200h80z" fill="#f6e6b0" opacity=".07"/>`;
  }
  if (fig) {
    const fx = [0,262,232,205,180,160][fig], fs = [0,.3,.45,.65,.9,1.25][fig];
    s += `<g transform="translate(${fx} ${205-150*fs}) scale(${fs})" opacity=".85"><ellipse rx="14" ry="16" fill="#060508"/><path d="M-22 18Q0 8 22 18L28 150H-28z" fill="#060508"/>${fig>=4?'<rect x="14" y="70" width="16" height="22" fill="#b3122c"/><rect x="17" y="78" width="10" height="2" fill="#c9a24a"/>':''}</g>`;
  }
  return s + '</svg>';
}

const PHOTOS = [
  {id:'rules', paper:1, d:'11月18日 週三 23:47', loc:'未知地點', dev:'語晴的手機・相機'},
  {id:'cat', k:'cat', d:'11月16日 週一 21:03', loc:'宿舍', dev:'小饅頭'},
  {id:'ama', k:'home', d:'10月4日 週日 19:12', loc:'溪洲・阿嬤家', dev:'阿嬤秀琴 80 歲生日快樂 🎂 阿凱拍的'},
  {id:'sch', k:'school', d:'12月11日 週五 13:10', loc:'學校・文學院', dev:''},
  {id:'mk1', k:'market', d:'12月10日 週四 20:31', loc:'東門夜市', dev:''},
  {id:'mk2', k:'market', d:'12月12日 週六 21:44', loc:'東門夜市', dev:''},
  {id:'tmp', k:'temple', d:'12月12日 週六 23:58', loc:'清溪宮', dev:'夜間模式・3 秒'}
];
const RULESHOT = {id:'rules', paper:1, d:'今天 04:44', loc:'', dev:'剛剛拍的'};
// 第二章拍到的照片
const RSHOT = {
  yu: {id:'shot_yu', d:'今天 04:44', loc:'石橋', dev:'夜間模式・3 秒'},
  seen: {id:'shot_sweet', d:'1968年 秋天', loc:'石橋', dev:'剛剛拍的', live:'shot_sweet2'}
};
if (IN_ROOM) { PHOTOS.shift(); try { if ((JSON.parse(localStorage.getItem('picked-room-v1') || '{}').f || {}).shot) PHOTOS.push(RULESHOT); const rf = JSON.parse(localStorage.getItem('picked-room-v1') || '{}').f || {}; if (rf.bank) PHOTOS.push(RSHOT.yu); if (rf.seen) PHOTOS.push(RSHOT.seen); } catch(e) {} } // 密室：規則紙要自己拍才進相簿
const HIDDEN = [
  {id:'h1', k:'street', fig:0, d:'11月19日 週四 22:10', loc:'溪洲路'},
  {id:'h2', k:'dorm', fig:1, d:'11月20日 週五 23:02', loc:'宿舍'},
  {id:'h3', k:'market', fig:2, d:'11月27日 週五 21:15', loc:'東門夜市'},
  {id:'h4', k:'street', fig:3, d:'12月3日 週四 22:48', loc:'溪洲路'},
  {id:'h5', k:'dorm', fig:4, d:'12月8日 週二 23:40', loc:'宿舍'},
  {id:'h6', k:'street', fig:5, d:'12月11日 週五 00:31', loc:'宿舍附近'},
  {id:'h7', k:'street', fig:6, d:'昨天 23:51', loc:'溪洲路・溪邊'}
];
const pic = (id, cls) => `<img class="${cls}" src="img/${id}.jpg" alt="" draggable="false">`;
const thumb = p => p.paper ? `<div class="thumbp">${RULES}</div>` : pic(p.id, 'tim');

/* ---------- 聊聊（聊天 App）與簡訊 ---------- */
// 訊息格式：[邊, 內容, 時間, 發話人(群組用)]；邊＝l 左、r 右、st 貼圖(左)、rst 貼圖(右)、ts 日期
const CHATS = [
  {id:'mom', n:'媽媽', av:AV.mom, c:'#7a6a5a', msgs:[
    ['ts','12/12（六）'],['l','晴晴 週末有要回來嗎','19:02'],['r','不一定 要趕報告','19:30'],['l','阿嬤一直問你','19:31'],['st','🙏','19:31'],
    ['ts','12/13（日）'],['l','怎麼不接電話','10:15'],['l','你室友說你昨天沒回宿舍','10:16'],['l','看到馬上回電話','10:16'],
    ['ts','12/14（一）'],['l','晴晴 媽媽很擔心','08:40'],['l','我們報警了','21:12']],
    reply:['你是誰？？','為什麼拿著我女兒的手機']},
  {id:'grp', n:'期末報告🔥', group:4, av:AV.grp, c:'#3a4a5a', msgs:[
    ['ts','12/11（五）'],['l','問卷我收完了 共 86 份','21:03','阿凱'],['l','簡報模板我週末弄','21:10','小芸'],['r','前言我明天寫完','21:15'],['st','👍','21:15','阿凱'],
    ['ts','12/12（六）'],['l','語晴 前言好了嗎？','22:40','小芸'],['l','@語晴','23:30','小芸'],
    ['ts','12/13（日）'],['l','她從昨天就沒讀訊息','11:02','阿凱'],['l','有人聯絡得到她嗎','11:05','小芸']],
    reply:['？？？','語晴你終於出現了']},
  {id:'kai', n:'阿凱', av:AV.kai, c:'#4a6b8a', msgs:[
    ['ts','10/5（一）'],['l','昨天在你家玩得很開心😂','12:10'],['l','阿嬤一直夾菜給我 我吃到快吐','12:10'],['r','她很喜歡你啊','12:14'],['l','可是你小姑姑叫我以後不要再去了欸','12:15'],['l','我是不是說錯什麼','12:15'],['r','沒有啦 她就那樣','12:21'],
    ['ts','12/11（五）'],['r','明天電影先不看了','17:20'],['l','蛤 票都買了欸','17:22'],['l','你最近怪怪的','17:22'],['l','上次說有人跟著你是真的假的','17:23'],['r','如果我們先分手一陣子 你會生氣嗎','17:40'],['l','你在說什麼啦','17:40'],['r','沒事 當我沒說','17:52'],
    ['ts','12/12（六）'],['l','欸 你還好嗎','23:10'],['ts','12/13（日）'],['l','你傳的那張照片是哪裡','00:06'],['l','回一下啦','00:31']],
    reply:['……你不是語晴對吧','你是誰']},
  {id:'yun', n:'小芸', av:AV.yun, c:'#c98a9a', msgs:[
    ['ts','12/11（五）'],['r','又來了','00:31'],['r','叮叮　叮　叮叮叮','00:31'],['r','很像腳踏車的鈴','00:32'],['l','半夜誰在騎車啦','00:40'],['l','早點睡','00:40'],
    ['ts','12/13（日）'],['l','語晴你到底在哪？？','14:20'],['l','我剛剛好像在學校後門看到你','14:21'],['l','你幹嘛不理我','14:30'],['st','😢','14:30']],
    reply:['你回我了！你在哪？','……你不是她']},
  {id:'cls', n:'中文系 113級 🎓', group:186, muted:1, av:AV.cls, c:'#c9a227', msgs:[
    ['ts','今天'],['l','有人知道期末考範圍嗎','16:48','陳品妤'],['l','@All 週五的課改線上，連結晚點貼記事本','16:52','班代 柏翰']]},
  {id:'keep', n:'Keep筆記', self:1, unread:0, av:'KEEPAV', c:'#06c755', msgs:[
    ['ts','12/10（四）'],['r','前言：本研究以問卷調查大學生的夜間通勤習慣…（草稿）','21:20'],
    ['ts','12/11（五）'],['r','又來了','00:29'],['r','叮叮　叮　叮叮叮','00:29'],['r','每天晚上都一樣','00:30'],
    ['ts','12/14（一）'],['r','12/19 宿舍消毒 東西收好','10:05']]},
  {id:'oa_dorm', n:'溪洲大學 學生宿舍', official:1, unread:0, av:AV.dorm, c:'#2d5a46', msgs:[
    ['ts','12/14（一）'],['l','【宿舍公告】12/19（六）上午 9:00–12:00 全棟消毒，請同學將私人物品收妥，門窗保持關閉。','10:00']]},
  {id:'oa_line', n:'LINE', official:1, unread:0, av:'LINEAV', c:'#06c755', msgs:[
    ['ts','12/1（二）'],['l','12 月限定！免費貼圖已上架，期限內下載就送。','12:00']]}
];
const SMS = [
  {id:'unk', n:'+886 9••• ••• 444', av:AV.unk, c:'#2a2a2e', msgs:[['ts','今天'],['l','真的真的很對不起……','04:44'],['l','我不是故意的……','04:45']]},
  {id:'pkg', n:'店到店取件', av:'<span>📦</span>', c:'#ee4d2d', official:1, msgs:[['ts','12/13（日）'],['l','【店到店】您的包裹已送達 宿舍旁門市，請於 12/20 前取件，取件驗證碼 7724。','09:12']]},
  {id:'tel', n:'電信公司', av:'<span>📶</span>', c:'#0b5ea8', official:1, msgs:[['ts','12/05（六）'],['l','【電信】您 11 月帳單金額 $499，繳費期限 12/20。','10:00']]},
  {id:'otp', n:'網路銀行', av:'<span>🏦</span>', c:'#555', official:1, msgs:[['ts','12/12（六）'],['l','【網銀】您的驗證碼為 482913，請勿告知他人。','22:47']]}
];
const LIVE = [ // 解鎖後陸續進來的訊息
  {t:25, src:'chat', th:'yun', m:'語晴？？你開機了嗎', when:s=>s>=1}
];
CHATS.push({id:'yian', n:'怡安', av:'<img class="avi" src="img/av_g4.jpg" alt="">', c:'#6b7a8a', ghost:1, msgs:[]});
const listOf = src => (src === 'sms' ? SMS : CHATS).filter(t => !t.ghost || t.msgs.length);

/* ---------- 地圖 ---------- */
const TL = {
  '12/10':[['08:50','宿舍'],['10:05','學校・文學院'],['20:20','東門夜市'],['22:34','宿舍']],
  '12/11':[['09:30','宿舍'],['13:02','學校・文學院'],['18:45','宿舍']],
  '12/12':[['08:40','宿舍'],['18:20','學校・文學院'],['21:40','東門夜市'],['22:10','定位已關閉',1]]
};
const PLACES = {
  '宿舍':{x:28,y:62,t:'宿舍',s:'學生宿舍・她常待的地方'},
  '學校':{x:52,y:40,t:'學校・文學院',s:'她修課的大樓'},
  '東門夜市':{x:66,y:68,t:'東門夜市',s:'夜市・最後的定位紀錄在這裡'},
  '清溪宮':{x:80,y:30,t:'清溪宮',s:'寺廟・溪洲路底，溪邊'}
};

/* ---------- 求籤 ---------- */
// 卡關提示都在這裡問（12/30 從陌生號碼搬過來）。每一題都從籤詩裡的一句問起，前面只解意思、最後一題才講要做什麼（康寶：不要像客服回答操作問題）。一次只露一題，擲過才出現下一題；key 對應 hintKey()
const Y = '聖筊', L = '笑筊', N = '陰筊';
const ASK = {
  s1: [
    ['「廟前燈火」，她那天晚上去了廟裡嗎？', Y, '她去過一間廟。'],
    ['「留影」說的是照片嗎？', Y, '去看她那天晚上拍的最後一張。'],
    ['看照片就知道是哪間廟嗎？', Y, '照片點開按 ⓘ，上面有廟名，再去地圖找。']],
  s2: [
    ['「四句籤詩」，說的是我手上這張嗎？', N, '是她那天晚上求到的那張。'],
    ['「句頭一字」，要看每一句的第一個字嗎？', Y, '四句的第一個字，都是數字。'],
    ['「順著排來」，排起來就是密碼嗎？', Y, '她的籤在「紀錄」裡，四個數字照順序，打開隱藏相簿。']],
  s3: [
    ['「藏起影中還有人」，她藏起來的照片裡有別人嗎？', Y, '最後一張，要看仔細。'],
    ['「莫言此客不相識」，那個人我認識嗎？', Y, '昨天 23:51，你也在那條路上。'],
    ['「細看衣裳」，要看他穿什麼嗎？', Y, '打開隱藏相簿最後一張，看那個人的背影。']],
  box: [
    ['「阿嬤年年記一天」，木盒的密碼是日期嗎？', Y, '四個數字，就是那一天。'],
    ['「多盛白飯」，那碗飯是給她阿妹的嗎？', Y, '每年到了那一天，她都會多煮一碗。'],
    ['「孫女」有把那一天寫下來嗎？', Y, '語晴寫在備忘錄，〈阿嬤說的話〉那一篇。']],
  back: [
    ['「正面看完未是真」，那張老照片我漏看了什麼嗎？', Y, '你只看了一面。'],
    ['「言在後」，是照片背面有寫字嗎？', Y, '把照片拿出來，翻過來看。']],
  news: [
    ['「舊紙」說的是報紙嗎？', Y, '很多年前的報紙，還貼在這個房間裡。'],
    ['「鏡邊有字」，就貼在鏡子旁邊嗎？', Y, '有鏡子的那面牆，去看窗戶。']],
  vm: [
    ['「一聲留在耳機旁」，是有人留言給我嗎？', Y, '打開手機的「電話」，看語音信箱。'],
    ['「順聽不解」，照平常那樣聽就聽得懂嗎？', N, '聽不懂，那句話是反過來的。']],
  brick: [
    ['「倒讀留言」，那句話要從最後一個字念回來嗎？', Y, '「我在門右邊的牆角。」'],
    ['「一塊鬆磚」，牆角的磚頭拿得下來嗎？', Y, '門右邊的牆角，最下面那塊。']],
  yian: [
    ['「門外呼名不是人」，說的是怡安嗎？', Y, '她不是人。'],
    ['「一聲應了門難閉」，我可以回她嗎？', N, '不要回訊息，也不要出聲，等她走。']],
  mcam: [
    ['「不在窗」，敲玻璃的聲音是從鏡子來的嗎？', Y, '梳妝台那面鏡子。'],
    ['「肉眼看來空一片」，我這樣看得到她嗎？', N, '用眼睛看，什麼都沒有。'],
    ['「手中一照」，是用手機拍嗎？', Y, '站在鏡子前面，打開相機拍一張。']],
  crack: [
    ['「鏡難圓」，是鏡子破了嗎？', Y, '去梳妝台看，有一塊掉下來了。'],
    ['「莫嫌破物」，碎片要留著嗎？', Y, '撿起來，它很利，等一下會用到。']],
  pillow: [
    ['「不容摸」，是阿嬤不准語晴碰的那個枕頭嗎？', Y, '就是床上那個。'],
    ['「線縫之中藏一物」，枕頭裡面有東西嗎？', Y, '縫得很密，用手扯不開。'],
    ['「鋒芒劃過」，是用鏡子的碎片割嗎？', Y, '拿著碎片，點床上的枕頭。']],
  drawer: [
    ['「小匙難開大門閂」，這把鑰匙開得了門嗎？', N, '太小了，不是開門的。'],
    ['「燈下案」，說的是那張書桌嗎？', Y, '拿著鑰匙，點書桌的抽屜。']],
  wet: [
    ['「水浸多年」，泡過水的信還看得到字嗎？', Y, '照到光，就看得到。'],
    ['「案頭」，是要放到書桌上嗎？', Y, '拿著那封泡過水的信，點書桌的桌面。']],
  slip: [
    ['「一真一假」，有一封信是假的嗎？', Y, '兩封說的不一樣，只能信一封。'],
    ['「那夜何人曾出戶」，正雄那天晚上有出門嗎？', Y, '窗戶上的舊報紙有寫。'],
    ['那泡過水的那封才是真的嗎？', Y, '拿著那封信，點門，從門縫底下塞出去給她。']],
  out: [
    ['「鎖開門啟」，門已經開了嗎？', Y, '去開門，走出去。']],
  rsee: [
    ['「橋上無人似有人」，橋上真的有人嗎？', Y, '她一直都在那裡。'],
    ['「凡胎肉眼難相見」，我這樣看得到她嗎？', N, '你的眼睛看不到，手機看得到。'],
    ['「鏡裡」，是說手機的鏡頭嗎？', Y, '走到石橋，打開相機拍。']],
  rbike: [
    ['「鐵馬」，是照片裡那台腳踏車嗎？', Y, '那是正雄的車。'],
    ['「老屋門前」，車還停在老房子門口嗎？', Y, '還在，走回老房子門口看。']],
  rfind: [
    ['「少一鈴」，是車鈴掉了嗎？', Y, '那天晚上，掉在這條路上。'],
    ['「唯有孤燈照得明」，掉在有燈的地方嗎？', Y, '路口站牌旁邊的地上。']],
  bell: [
    ['「當歸舊主」，車鈴要還給正雄的車嗎？', Y, '拿著車鈴，點那台腳踏車。']],
  ring: [
    ['「亂按千回她不聽」，是我按錯了嗎？', Y, '要照正雄當年的按法。'],
    ['「同窗」說的是小芸嗎？', Y, '她跟你說過「叮叮　叮　叮叮叮」，照著按。']],
  talk: [
    ['「紅衣已轉身」，她聽到鈴聲了嗎？', Y, '她在石橋上等你過去。'],
    ['「莫假舊時人」，我可以說我是正雄嗎？', N, '不行，要跟她說你是他的孫子。']],
  tix: [
    ['「車後行囊」，腳踏車後面那包是正雄的嗎？', Y, '他本來要帶去找她的。'],
    ['「借取鋒芒」，是用鏡子的碎片割繩子嗎？', Y, '拿著碎片，點那台腳踏車。']],
  give: [
    ['「夜夜立寒更」，她還在橋上等嗎？', Y, '她還在等那班車。'],
    ['「兩張舊票」，車票要拿給她嗎？', Y, '拿著車票，去石橋上給她。']],
  clock: [
    ['「四更四刻」，說的是手機上的 4:44 嗎？', Y, '時間一直停在這裡，可是車是 4:45 的。'],
    ['「時刻行一步」，我可以自己把時間往前調嗎？', Y, '手機的「設定」，「日期與時間」。先關掉自動設定，再調到 4:45。']],
  dawn: [
    ['「車聲遠去不回頭」，她走了嗎？', Y, '她搭上那班車了。'],
    ['「石橋尚有當年物」，橋上有留東西嗎？', Y, '去石橋，看欄杆上面。']],
  yu: [
    ['「猶有一息輕」，橋下那個人還活著嗎？', Y, '去橋下叫她。']],
  wip: [
    ['「時候未來」，我現在只能等嗎？', Y, '再等一下，會有動靜。']]
};
// 每一關一支籤（只有詩），白話在「解籤」那頁用 ASK 慢慢問。你的籤跟語晴那張用同一種籤紙（康寶要一樣的樣式），但沒有第幾籤；語晴的第十二籤放在「紀錄」
const POEM = {
  s1: ['夜半行人過水涯', '廟前燈火照歸家', '欲知此去何方路', '且看留影在誰家'],
  s2: ['四句籤詩四道門', '句頭一字是原根', '不須細解其中意', '順著排來自有痕'],
  s3: ['藏起影中還有人', '背燈獨立在溪濱', '莫言此客不相識', '細看衣裳是己身'],
  box: ['阿嬤年年記一天', '多盛白飯在廳前', '欲開木盒尋何日', '孫女曾將筆記傳'],
  back: ['盒中舊照已蒙塵', '正面看完未是真', '人影不言言在後', '翻來才見寫書人'],
  news: ['窗上糊來舊紙黃', '多年舊事未曾藏', '鏡邊有字無人讀', '湊近燈前看幾行'],
  vm: ['鈴響無人語半藏', '一聲留在耳機旁', '順聽不解其中意', '倒轉頭來話自長'],
  brick: ['倒讀留言字字明', '門邊牆角有餘聲', '右手低頭尋一處', '一塊鬆磚叩便驚'],
  yian: ['門外呼名不是人', '好言好語假相親', '一聲應了門難閉', '閉口天光自脫身'],
  mcam: ['夜半輕敲不在窗', '鏡中有客立成雙', '肉眼看來空一片', '手中一照現紅妝'],
  crack: ['一聲脆響鏡難圓', '碎片落在妝台邊', '莫嫌破物無用處', '留得鋒芒在眼前'],
  pillow: ['床頭有枕不容摸', '阿嬤年年說莫挪', '線縫之中藏一物', '鋒芒劃過便知多'],
  drawer: ['小匙難開大門閂', '莫向門前試幾番', '夜夜伏書燈下案', '其中一格鎖猶寒'],
  wet: ['紙上淚痕字已沉', '水浸多年不可尋', '案頭自有光明處', '攤開一照見初心'],
  slip: ['兩紙書來兩樣情', '一真一假不分明', '那夜何人曾出戶', '窗前舊紙有公評'],
  out: ['一室關人到此休', '鎖開門啟莫回頭', '溪邊有路無燈火', '且順溪聲往下流'],
  rsee: ['橋上無人似有人', '風來不見裙邊塵', '凡胎肉眼難相見', '鏡裡分明一女身'],
  rbike: ['影中成對笑顏開', '身旁鐵馬載春來', '人去多年車尚在', '老屋門前長綠苔'],
  rfind: ['鐵馬無聲少一鈴', '當年落地未曾停', '長街盡是昏昏處', '唯有孤燈照得明'],
  bell: ['鈴已尋回莫久留', '當歸舊主舊龍頭', '物還原處方能響', '響過溪橋水自流'],
  ring: ['亂按千回她不聽', '當年暗號有人銘', '同窗曾說深宵響', '數著叮叮到天明'],
  talk: ['橋上紅衣已轉身', '千言莫假舊時人', '你非當日赴約客', '照實開口最為真'],
  tix: ['車後行囊綁得牢', '當年心事未曾拋', '繩頭老結難開解', '借取鋒芒割一刀'],
  give: ['橋頭夜夜立寒更', '車未來時燈自明', '莫問伊人何不去', '兩張舊票未同行'],
  clock: ['票在手中車未來', '四更四刻鎖樓台', '若教時刻行一步', '天光一路向東開'],
  dawn: ['一夜風停雨亦收', '車聲遠去不回頭', '石橋尚有當年物', '趁早前行莫久留'],
  yu: ['橋下人眠夢未醒', '手寒猶有一息輕', '紅花放下曾回首', '喚她一句便天明'],
  wip: ['時候未來莫強求', '船到橋邊自有舟', '今夜且將門戶閉', '一燈相伴莫行遊']
};
const QIAN = {no:'第十二籤', d:'12月12日 23:52・清溪宮', lines:['一盞孤燈照水濱','七夜紅花莫近身','三更有聲休應答','九泉舊約待歸人'], note:'解曰：路邊紅物，莫收莫拾。夜半喚名，不可應聲。舊約未了，七夜為期。'};

/* ---------- 畫面骨架 ---------- */
$('screens').innerHTML = `
<section class="scr" id="lock">
  <div class="tm" id="ltm"></div><div class="dt" id="ldt"></div>
  <div class="nts" id="lnts"></div>
  <div class="lkbtn l">🔦</div><div class="lkbtn r">📷</div>
  <div class="swipe">往上滑以解鎖</div>
</section>
<section class="scr hide" id="pin">
  <div>輸入密碼</div><div class="dots" id="dots"><i></i><i></i><i></i><i></i></div>
  <div class="pad" id="pad"></div><div class="lockhint" id="lockhint"></div>
</section>
<section class="scr hide" id="home"><div class="apps" id="apps"></div><div class="pgdots"><i></i><i></i></div><div class="dock" id="dock"></div></section>
<section class="scr hide appv ios" id="photos"></section>
<section class="scr hide appv ios" id="msgs"></section>
<section class="scr hide appv" id="chatapp"></section>
<section class="scr hide appv" id="chatl"></section>
<section class="scr hide appv ios" id="chatv"></section>
<section class="scr hide appv ios" id="map"></section>
<section class="scr hide appv ios" id="notes"></section>
<section class="scr hide appv" id="temple"></section>
<section class="scr hide appv ios" id="phone"></section>
<section class="scr hide appv ios" id="cal"></section>
<section class="scr hide appv" id="cam"></section>
<section class="scr hide appv ios" id="settings"></section>
<section class="scr hide appv ios" id="blank"></section>
<section class="scr hide appv" id="wea"></section>`;

let cur = 'lock';
const LT = new Set(['chatapp','chatl','photos','msgs','chatv','map','notes','phone','cal','settings','blank']);
const remember = v => { try { sessionStorage.setItem('pp-last', v); } catch(e) {} };
function go(id) {
  if (id === 'home') remember('home');
  if (id === cur) return;
  $(cur).classList.add('hide'); $(id).classList.remove('hide'); cur = id;
  $('ph').classList.toggle('lt', LT.has(id));
  $('bar').style.display = (id === 'lock' || id === 'pin') ? 'none' : 'block';
}
$('bar').style.display = 'none';
$('bar').onclick = () => { if (cur !== 'home') { renderHome(); go('home'); } };
document.addEventListener('click', e => { if (e.target.closest('[data-home]')) $('bar').onclick(); }); // App 第一層左上角的返回鍵

/* ---------- 時間、電量 ---------- */
const roomR = () => { try { return JSON.parse(localStorage.getItem('picked-room-v1') || '{}'); } catch(e) { return {}; } };
// 到了溪邊，手機的時間一直停在 4:44，天亮才走
const nowHM = () => { const f = IN_ROOM && roomR().f || {}, d = new Date(); return f.bank && !f.done ? (f.dawn || f.gave && S.read.t45 ? '04:45' : '04:44') : pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
function tick() {
  const d = new Date(), t = nowHM();
  $('clk').textContent = t; $('ltm').textContent = t;
  $('ldt').textContent = (d.getMonth()+1) + '月' + d.getDate() + '日 星期' + '日一二三四五六'[d.getDay()];
}
tick(); setInterval(tick, 5000);
let bat = 23;
function drawBat() { $('pct').textContent = bat + '%'; $('bfill').style.width = bat + '%'; if (bat <= 10) { $('bfill').style.background = '#ff3b30'; $('dim').style.opacity = .22; } }
// 密室：一開始沒電；接上行動電源後從 8% 邊帶著走邊充
const powered = IN_ROOM && !!(roomR().f || {}).charged;
let charging = powered;
if (IN_ROOM) bat = powered ? (S.bat || 8) : 1;
function drawBat2() { drawBat(); $('sb').classList.toggle('chg', !!charging); if (charging) { $('bfill').style.background = '#34c759'; $('dim').style.opacity = 0; } }
function chgPop() { const c = document.createElement('div'); c.className = 'chgpop'; c.innerHTML = `<svg viewBox="0 0 10 16" width="12" height="18"><path d="M6 0 0 9h4l-1 7 6-9H5z" fill="currentColor"/></svg><span>充電中</span><i><b></b></i><span>${bat}%</span>`; $('ph').appendChild(c); requestAnimationFrame(() => c.classList.add('on')); setTimeout(() => { c.classList.remove('on'); setTimeout(() => c.remove(), 400); }, 2600); }
drawBat2(); setInterval(() => { if (charging) { if (bat < 100) { bat++; S.bat = bat; save(); drawBat2(); } } else if (bat > 5 && !IN_ROOM) { bat--; drawBat(); } }, 40000);
function deadScreen() {
  const d = document.createElement('div'); d.className = 'dead'; d.id = 'dead';
  d.innerHTML = `<svg viewBox="0 0 120 60" width="120"><rect x="2" y="8" width="100" height="44" rx="9" fill="none" stroke="#ff3b30" stroke-width="4"/><rect x="106" y="22" width="8" height="16" rx="3" fill="#ff3b30"/><rect x="9" y="15" width="7" height="30" rx="3" fill="#ff3b30"/></svg><svg viewBox="0 0 40 80" width="22" style="margin-top:26px"><rect x="12" y="0" width="16" height="22" rx="3" fill="#8e8e93"/><path d="M20 22v58" stroke="#8e8e93" stroke-width="5" fill="none"/></svg>`;
  $('ph').appendChild(d);
}
function powerOn() {
  charging = true; bat = 8; S.bat = 8; save();
  const d = $('dead'); if (!d) return;
  d.innerHTML = '<div class="boot"></div>';
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 600); drawBat2(); chgPop(); if (S.stage === 0 && !S.read.intro) setTimeout(introCall, 2500); }, 3200);
}
if (IN_ROOM && !powered) deadScreen();

/* ---------- 鎖定畫面 ---------- */
function renderLockNts() {
  $('lnts').innerHTML = (S.read['nudge:0:0'] ? `<div class="nt"><small>剛剛</small><b>LINE</b>小芸：語晴～小饅頭生日那天的蛋糕照片傳我啦 🎂</div>` : '') +
  (S.read.intro ? `<div class="nt"><small>剛剛</small><b>LINE</b>媽媽：晴晴 接電話 拜託</div><div class="nt"><small>剛剛</small><b>LINE</b>媽媽：未接來電</div>` : '') + `
  <div class="nt"><small>3 天前</small><b>提醒事項</b>別忘了小饅頭生日 03/12 🎂</div>
  <div class="nt"><small>12/14</small><b>未接來電</b>媽媽（5）</div>
  <div class="nt"><small>12/13</small><b>LINE</b>期末報告🔥：有人聯絡得到她嗎（+12）</div>
  <div class="nt"><small>04:46</small><b>+886 9••• ••• 444</b>真的真的很對不起……（+2）</div>`;
}
renderLockNts();
let sy = null;
$('lock').addEventListener('pointerdown', e => { sy = e.clientY; });
$('lock').addEventListener('pointerup', e => { if (sy !== null && sy - e.clientY > 40) go('pin'); sy = null; });
$('lock').addEventListener('click', e => { if (e.target.closest('.swipe')) go('pin'); });

let code = '', wrong = 0;
// 鎖定畫面還進不去求籤，提示放在密碼底下：錯 2 次或停 45 秒給一半，錯 4 次或停 2 分鐘講清楚
function pinTip() { const s = S.pinT || 0, k = wrong >= 4 || s >= 120 ? 2 : wrong >= 2 || s >= 45 ? 1 : 0; $('lockhint').textContent = S.stage ? '' : ['', '密碼提示：小饅頭', '密碼提示：小饅頭的生日，月日四碼'][k]; }
setInterval(() => { if (document.hidden || S.stage || cur !== 'pin' || $('dead')) return; S.pinT = (S.pinT || 0) + 5; save(); pinTip(); }, 5000);
pinTip();
const KEYS = ['1','2','3','4','5','6','7','8','9','','0','⌫'];
$('pad').innerHTML = KEYS.map(k => k ? `<button type="button" class="${k==='⌫'?'x':''}" data-k="${k}">${k==='⌫'?'取消':k}</button>` : '<span></span>').join('');
const drawDots = () => { [...$('dots').children].forEach((d,i) => d.classList.toggle('on', i < code.length)); const x = $('pad').querySelector('.x'); if (x) x.textContent = code.length ? '刪除' : '取消'; };
$('pad').onclick = e => {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  if (k === '⌫') { if (!code.length) { go('lock'); return; } code = code.slice(0,-1); drawDots(); return; }
  if (code.length >= 4) return;
  code += k; drawDots();
  if (code.length === 4) setTimeout(() => {
    if (code === '0312') { if (S.stage < 1) { S.stage = 1; save(); } unlocked(); }
    else { wrong++; $('dots').classList.add('shake'); setTimeout(() => $('dots').classList.remove('shake'), 400); pinTip();
    }
    code = ''; drawDots();
  }, 160);
};

let liveStarted = false;
function unlocked() { renderHome(); go('home'); startLive(); }
function startLive() {
  if (liveStarted) return; liveStarted = true;
  LIVE.filter(x => !x.key).forEach(x => setTimeout(() => pushLive(x), x.t * 1000));
}
function pushLive(x) {
  if (!x.when(S.stage) || IN_ROOM && (roomR().f || {}).bank) return; // 到溪邊之後不再插播，免得蓋掉線索
  const id = 'live:' + x.m; if (S.read[id]) return;
  const th = listOf(x.src).find(t => t.id === x.th);
  if (th.msgs.some(m => m[5]) || S.sent[x.src + ':' + x.th]) return; // 玩家已經跟他聊過，就不再推「你開機了嗎」這種訊息
  const d = new Date(), hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  if (!th.msgs.some(m => m[1] === x.m)) { ensureToday(th, x.src); pushMsg(x.src, th, ['l', x.m, hm]); }
  th.unread = 1; S.read[id] = 1; save();
  banner(x.src === 'sms' ? IC.msg : IC.chat, x.src === 'sms' ? th.n : 'LINE・' + th.n, x.m, () => openChat(x.src, th.id));
  if (cur === 'home') renderHome(); if (cur === 'msgs' || cur === 'chatapp') renderList(cur === 'msgs' ? 'sms' : 'chat');
}

/* ---------- 主畫面 ---------- */
const APPS = [['chat','LINE','chat'],['pho','相簿','photos'],['map','地圖','map'],['not','備忘錄','notes'],['tem','求籤','temple'],['cal','行事曆','cal'],['wea','天氣','wea'],['set','設定','settings']];
let torchTog = null;
const DOCK = [['phn','電話','phone'],['msg','訊息','msgs'],IN_ROOM ? ['tor','手電筒','torch'] : ['pho','相簿','photos'],['cam','相機','cam']];
const UNREAD = {mom:3, grp:12, kai:3, yun:4, cls:37};
function badgeOf(o) {
  if (o === 'chat') return CHATS.filter(t => t.unread !== 0 && !t.muted).reduce((n, t) => n + (UNREAD[t.id] || 1), 0);
  if (o === 'msgs') return SMS.filter(t => t.unread !== 0).length;
  if (o === 'phone') return (S.read.calls ? 0 : 6) + (S.vm && !S.vmSeen ? 1 : 0);
  if (o === 'temple') return S.stage === 2 && !S.read.qian ? 1 : 0;
  return 0;
}
function appBtn(a) { const b = badgeOf(a[2]); return `<button class="app" data-o="${a[2]}" data-n="${a[1]}"><span class="ic">${IC[a[0]]}</span>${b?`<span class="badge">${b}</span>`:''}<span>${a[1]}</span></button>`; }
function renderHome() {
  const d = new Date();
  $('apps').innerHTML = `
    <div class="wg wg-w"><div><small>溪洲</small><b>17°</b></div><div class="wg-s">☁️ 多雲<br><small>最高 20° 最低 15°</small></div></div>
    <div class="wg wg-c"><small>星期${'日一二三四五六'[d.getDay()]}</small><b>${d.getDate()}</b><span>12/18 期末報告繳交</span></div>
    <button class="wg wg-p" id="wgp"><span class="wg-img">${pic('cat','tim')}</span><span class="wg-t">回憶・一個月前</span></button>
    ${APPS.map(appBtn).join('')}`;
  $('dock').innerHTML = DOCK.map(appBtn).join('');
  document.querySelectorAll('#home .app').forEach(b => b.onclick = () => open(b.dataset.o, b.dataset.n));
  $('wgp').onclick = () => { ptab = 'lib'; renderPhotos(); go('photos'); viewer(PHOTOS, PHOTOS.findIndex(p => p.id === 'cat')); };
}
function open(o, name) {
  if (IN_ROOM && o === 'cam') { toRoom({a:'cam'}); return; }
  if (o === 'torch') { if (torchTog) torchTog(); return; }
  if (!o) { blank(name); return; }
  remember(o);
  if (o === 'chat' || o === 'msgs') { renderList(o === 'msgs' ? 'sms' : 'chat'); go(o === 'msgs' ? 'msgs' : 'chatapp'); return; }
  ({photos:renderPhotos, map:renderMap, notes:renderNotes, temple:renderTemple, phone:renderPhone, cal:renderCal, cam:renderCam, settings:renderSettings, wea:renderWea})[o]();
  go(o);
}
function blank(name) {
  const t = {'天氣':'無法更新天氣：沒有網路連線。','時鐘':'鬧鐘・每天 07:30（已關閉）','語音備忘':'沒有錄音。'}[name] || '';
  $('blank').innerHTML = `<div class="hd">${esc(name)}</div><div class="empty">${esc(t)}</div>`; go('blank');
}

/* ---------- 相簿 ---------- */
let ptab = 'lib', plist = [], pidx = 0;
function renderPhotos() {
  const s = $('photos');
  s.innerHTML = `<div class="hd">${ptab === 'lib' ? '圖庫' : '相簿'}<span class="hdr">${ptab === 'lib' ? '<span class="pill">選取</span>' : ''}</span></div><div class="tabs"><button data-t="lib" class="${ptab==='lib'?'on':''}">圖庫</button><button data-t="alb" class="${ptab==='alb'?'on':''}">相簿</button></div><div class="body" id="pbody"></div>`;
  s.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { ptab = b.dataset.t; renderPhotos(); });
  const body = $('pbody');
  if (ptab === 'lib') { body.innerHTML = gridHTML(PHOTOS); bindGrid(body, PHOTOS); }
  else {
    body.innerHTML = `<div class="albums">
      <button data-a="all"><div class="cv">${thumb(PHOTOS.find(p => p.id === 'tmp'))}</div>最近項目<small>${PHOTOS.length}</small></button>
      <button data-a="fav"><div class="cv">${thumb(PHOTOS.find(p => p.id === 'cat'))}</div>喜好項目<small>1</small></button>
      <button data-a="shot"><div class="cv" style="color:#555">沒有項目</div>截圖<small>0</small></button>
      <button data-a="hid"><div class="cv" style="font-size:34px">🔒</div>已隱藏<small>${S.stage>=3?HIDDEN.length:'已上鎖'}</small></button></div>`;
    body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => album(b.dataset.a));
  }
}
const gridHTML = list => `<div class="grid">${list.map((p,i) => `<button data-i="${i}" aria-label="照片">${thumb(p)}</button>`).join('')}</div>`;
function bindGrid(el, list) { el.querySelectorAll('.grid button').forEach(b => b.onclick = () => viewer(list, +b.dataset.i)); }
function album(a) {
  const back = `<div class="hd sm"><button class="back" id="pback">‹ 相簿</button><span>${{all:'最近項目',fav:'喜好項目',shot:'截圖',hid:'已隱藏'}[a]}</span><span class="r"></span></div>`;
  const s = $('photos');
  if (a === 'hid' && S.stage < 3) {
    s.innerHTML = back + `<div class="hlock"><div class="hl-ic">🔒</div><b>輸入密碼</b><small>檢視「已隱藏」相簿需要輸入 4 位數密碼</small>
      <div class="hl-dots" id="hdots"><i></i><i></i><i></i><i></i></div><div class="hl-tip">密碼提示：那晚的籤</div><div class="hl-msg" id="hmsg"></div>
      <div class="hl-pad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k => k ? `<button data-k="${k}">${k === '⌫' ? '刪除' : k}</button>` : '<span></span>').join('')}</div></div>`;
    $('pback').onclick = renderPhotos;
    let hc = '';
    const dots = () => [...$('hdots').children].forEach((d, i) => d.classList.toggle('on', i < hc.length));
    s.querySelectorAll('.hl-pad [data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k; if (k === '⌫') { hc = hc.slice(0, -1); dots(); return; }
      if (hc.length >= 4) return; hc += k; dots(); $('hmsg').textContent = '';
      if (hc.length === 4) setTimeout(() => {
        if (hc === '1739') { S.stage = 3; save(); album('hid'); setTimeout(act1Done, 2600); }
        else { $('hdots').classList.add('shake'); setTimeout(() => $('hdots').classList.remove('shake'), 400); $('hmsg').textContent = '密碼錯誤'; hc = ''; dots(); }
      }, 150);
    });
    return;
  }
  const list = a === 'hid' ? HIDDEN : a === 'fav' ? [PHOTOS.find(p => p.id === 'cat')] : a === 'shot' ? [] : PHOTOS;
  s.innerHTML = back + `<div class="body">${list.length ? gridHTML(list) : '<div class="empty">沒有項目</div>'}</div>`;
  $('pback').onclick = renderPhotos; bindGrid(s, list);
}
function viewer(list, i) {
  plist = list; pidx = i;
  const v = document.createElement('div'); v.className = 'view'; v.id = 'view';
  v.innerHTML = `<div class="hd sm"><button class="back" id="vback">‹ 返回</button><span id="vtitle" style="font-size:14px;text-align:center"></span><span class="r"></span></div><div class="stage" id="stage"></div><div class="info" id="vinfo"></div><div class="vbar"><button id="vprev" aria-label="上一張">‹</button><button id="vinf" aria-label="資訊">ⓘ</button><button id="vnext" aria-label="下一張">›</button></div>`;
  $('photos').appendChild(v);
  $('ph').classList.remove('lt');
  $('vback').onclick = () => { v.remove(); $('ph').classList.add('lt'); };
  $('vprev').onclick = () => step(-1); $('vnext').onclick = () => step(1);
  $('vinf').onclick = () => $('vinfo').classList.toggle('on');
  bindZoom($('stage'));
  drawView();
}
function step(d) { const n = pidx + d; if (n < 0 || n >= plist.length) return; pidx = n; drawView(); }
// 原況照片：打開會動一下、有聲音，點一下重播。合照那張是他按車鈴（只響一次，暗號的節奏留給 Keep筆記）
function livePhoto(p) {
  const box = $('stage').firstChild; box.classList.add('live');
  box.innerHTML = `<div class="lvin">${pic(p.id,'sim')}<img class="lv2" src="img/${p.live}.jpg" alt=""></div><span class="lvb">◉ 原況</span>`;
  let busy = 0;
  const play = () => {
    if (busy || !box.isConnected) return; busy = 1; box.classList.add('go');
    setTimeout(() => { if (box.isConnected) toRoom({a:'ding'}); }, 900);
    setTimeout(() => { box.classList.remove('go'); setTimeout(() => { busy = 0; }, 500); }, 3000);
  };
  $('stage').onclick = play; const im = box.querySelector('.lv2'), t = () => setTimeout(play, 700);
  im.complete ? t() : im.onload = t;
}
function drawView() {
  const p = plist[pidx];
  const oldE = $('vedit'); if (oldE) oldE.remove();
  $('stage').innerHTML = p.paper ? `<div class="paper">${RULES}</div>` : `<div style="width:100%;aspect-ratio:3/4">${pic(p.id,'sim')}</div>`;
  zoom = 1; tx = 0; ty = 0;
  $('stage').onclick = null; if (p.live) livePhoto(p);
  $('vtitle').innerHTML = esc(p.d.split(' ')[0]) + '<br><small style="color:#888">' + esc(p.d.split(' ').slice(1).join(' ')) + '</small>';
  const pk = p.loc && Object.keys(PLACES).find(k => p.loc.includes(k));
  $('vinfo').innerHTML = `<b>${esc(p.d)}</b>${p.loc ? (pk ? `<button class="vloc" id="vloc">📍 ${esc(p.loc)}<small>在地圖中顯示 ›</small></button>` : `<span>📍 ${esc(p.loc)}</span>`) : ''}${p.dev?`<span>${esc(p.dev)}</span>`:''}`;
  if (pk) $('vloc').onclick = e => { e.stopPropagation(); open('map'); search(pk); };
  if (IN_ROOM && (p.id === 'shot_yu' || p.id === 'shot_sweet')) toRoom({a:'look', k: p.id});
  if (p.id === 'tmp') { S.read.sawTemple = 1; save(); }
  if (p.id === 'h7' && IN_ROOM) setTimeout(() => toRoom({a:'seenme'}), 2500);
}
let zoom = 1, tx = 0, ty = 0;
function bindZoom(el) {
  const pts = new Map(); let d0 = 0, z0 = 1, sx = 0, last = 0, moved = false;
  const apply = () => { const c = el.firstChild; if (c) c.style.transform = `translate(${tx}px,${ty}px) scale(${zoom})`; };
  el.onpointerdown = e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); sx = e.clientX; moved = false;
    if (pts.size === 2) { const [a,b] = [...pts.values()]; d0 = Math.hypot(a[0]-b[0], a[1]-b[1]); z0 = zoom; } };
  el.onpointermove = e => { if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId); const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (Math.abs(e.clientX - sx) > 6) moved = true;
    if (pts.size === 2) { const [a,b] = [...pts.values()]; zoom = Math.min(4, Math.max(1, z0 * Math.hypot(a[0]-b[0], a[1]-b[1]) / d0)); apply(); }
    else if (zoom > 1) { tx += dx; ty += dy; apply(); } };
  el.onpointerup = e => { pts.delete(e.pointerId);
    if (zoom === 1 && pts.size === 0 && Math.abs(e.clientX - sx) > 50) { step(e.clientX < sx ? 1 : -1); return; }
    const now = Date.now(); if (!moved && now - last < 300) { zoom = zoom > 1 ? 1 : 2.5; tx = ty = 0; apply(); } last = now; };
}

/* ---------- 聊天畫面（LINE、簡訊共用） ---------- */
const SV = {
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.4a11 11 0 0 0 7.2 7.2l1.4-2.2 4.3 1.6V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.1A1.5 1.5 0 0 1 5 3.5z"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  newc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1.2 0-2.3-.2-3.3-.6L4 20l1.3-3.6C4.5 15.1 4 13.4 4 11.5 4 7.4 7.6 4 12 4s8 3.4 8 7.5z"/><path d="M12 8.5v6M9 11.5h6"/></svg>',
  sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 5-5 3 3 2-2 4 4"/></svg>',
  emo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0"/><circle cx="9.3" cy="10" r=".6" fill="currentColor"/><circle cx="14.7" cy="10" r=".6" fill="currentColor"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.5 20.5 21 12 3.5 3.5l1 6.8L14 12l-9.5 1.7z"/></svg>',
  alb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m12 8.6 1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/></svg>',
  sq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 5h14v10.5L13.5 19H5z"/><path d="M13.5 19v-3.5H19"/></svg>',
  add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 4.5v15M4.5 12h15"/></svg>',
  scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M7 12h10"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m15.5 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  t_today:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4a8 8 0 1 0 8 8"/><path d="M12 8a4 4 0 1 0 4 4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></svg>',
  t_home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></svg>',
  t_chat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.3c0 4.3-4 7.8-9 7.8-1.1 0-2.2-.2-3.2-.5L4.2 20.5l1.2-3.8C3.9 15.3 3 13.4 3 11.3 3 7 7 3.5 12 3.5s9 3.5 9 7.8z"/></svg>',
  t_voom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3.5"/><path d="m10 9 5 3-5 3z"/></svg>',
  t_news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/></svg>',
  t_wal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M15 12.5h5.5M6 6l9-2.5L16 6"/></svg>'
};
const LINEAV = '<svg viewBox="0 0 60 60" style="width:100%;height:100%"><rect width="60" height="60" fill="#06c755"/><path d="M30 13c-11 0-20 7.2-20 16.2 0 8 7 14.7 16.7 16 .7.1 1.5.5 1.7 1 .2.5.1 1.3.1 1.8l-.3 1.7c-.1.5-.4 2 1.8 1.1s11.8-7 16.1-11.9c3-3.3 3.9-6.6 3.9-9.7C50 20.2 41 13 30 13z" fill="#fff"/><text x="30" y="33" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="10" fill="#06c755">LINE</text></svg>';
const KEEPAV = '<svg viewBox="0 0 60 60" style="width:100%;height:100%"><rect width="60" height="60" fill="#06c755"/><path d="M21 16h18v28l-9-6-9 6z" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"/></svg>';
const avOf = t => t.av === 'LINEAV' ? LINEAV : t.av === 'KEEPAV' ? KEEPAV : t.av;
const WK = '日一二三四五六';
function fmtWhen(d, hm) {
  const ap = hm => { if (!hm) return ''; let [h, m] = hm.split(':').map(Number); return (h < 12 ? '上午 ' : '下午 ') + ((h % 12) || 12) + ':' + String(m).padStart(2, '0'); };
  if (d === '今天' || !d.includes('/')) return ap(hm);
  const [mo, da] = d.split('（')[0].split('/').map(Number), now = new Date();
  const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dt = new Date(now.getFullYear(), mo - 1, da);
  const diff = Math.round((t0 - dt) / 864e5);
  if (diff === 1) return '昨天';
  if (diff > 1 && diff < 7) return '星期' + WK[dt.getDay()];
  return mo + '/' + da;
}
const tsOf = t => { let d = ''; t.msgs.forEach(m => { if (m[0] === 'ts') d = m[1]; }); return d; };
const lastMsg = t => { const m = t.msgs.filter(m => m[0] !== 'ts').slice(-1)[0] || ['','','']; const d = tsOf(t);
  const txt = m[0] === 'sys' ? m[1] : m[0] === 'lp' ? '傳送了照片' : m[0].includes('st') ? (m[0][0] === 'r' ? '你傳送了貼圖' : '傳送了貼圖') : (t.group && m[3] && m[0][0] !== 'r' ? m[3] + '：' : '') + m[1];
  return [txt, fmtWhen(d, m[2])]; };
const sortKey = t => { const d = tsOf(t), m = (t.msgs.filter(m => m[0] !== 'ts').slice(-1)[0] || [])[2] || '00:00';
  if (d === '今天') return 2e7 + +m.replace(':', ''); const [mo, da] = d.split('（')[0].split('/').map(Number); return (mo * 100 + da) * 1e4 + +m.replace(':', ''); };
const ensureToday = (t, src = 'chat') => { if (tsOf(t) !== '今天') pushMsg(src, t, ['ts', '今天']); };
// 聊天紀錄存起來：重新整理後，你傳的、對方回的、後來進來的訊息都還在
function pushMsg(src, t, m) { t.msgs.push(m); (S.hist[src + ':' + t.id] = S.hist[src + ':' + t.id] || []).push(m); save(); }
function renderList(src) {
  const el = $(src === 'sms' ? 'msgs' : 'chatapp'), list = listOf(src);
  if (src === 'sms') {
    const rows = list.slice().sort((a, b) => sortKey(b) - sortKey(a));
    el.innerHTML = navI('<span class="lk">編輯</span>', `<span class="lk">${IS.compose}</span>`) + '<div class="hd">訊息</div>' + searchI() + `<div class="body ilist sms">${rows.map(t => { const lm = t.msgs.filter(m => m[0] !== 'ts').slice(-1)[0]; const un = t.unread !== 0 && !t.official; return `<button data-t="${t.id}"><i class="${un ? 'ud' : ''}"></i><span class="av">${t.official ? iniAv(t.n) : PERSON}</span><span class="t"><b>${esc(t.n)}</b><span class="sub">${esc(lm[0] === 'lp' ? '傳送了照片' : lm[1])}</span></span><span class="when">${whenI(tsOf(t), lm[2])}${IS.chev}</span></button>`; }).join('')}</div>`;
    el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => openChat(src, b.dataset.t));
    return;
  }
  const rows = list.slice().sort((a, b) => sortKey(b) - sortKey(a));
  const total = badgeOf('chat');
  const row = t => { const [lm, lt] = lastMsg(t); const un = t.unread !== 0 && !t.official;
    return `<button data-t="${t.id}"><span class="avw"><span class="av" style="background:${t.c}">${avOf(t)}</span>${t.official ? '<i class="oab">★</i>' : ''}</span><span class="t"><b><span class="nm">${esc(t.n)}</span>${t.group ? ` <em>(${t.group})</em>` : ''}${t.muted ? `<span class="mut">${SV.mute}</span>` : ''}</b><span class="sub">${esc(lm)}</span></span><span class="when">${esc(lt)}${un ? `<i class="cnt${t.muted ? ' g' : ''}">${UNREAD[t.id] || 1}</i>` : ''}</span></button>`; };
  el.innerHTML = `<div class="lnh"><span class="lnp">聊天<i>▾</i></span><span class="lnf2">好友</span><span class="lni">${SV.alb}${SV.sq}${SV.add}</span></div>
    <div class="lns">${SV.search}<span>搜尋</span>${SV.scan}</div>
    <div class="body list s-chat">
      <div class="lnad"><div><b>新角色「夜櫻」限時登場！</b><span>首抽保底 SSR，今晚 12 點前領取</span><small>AD・星海物語</small></div><span class="adimg"></span></div>
      <div class="lnbd"><span class="av bd">🎂</span><span class="t"><b>查看今日壽星！</b><span class="sub">林柏翰、Amy Chen</span></span><span class="chev">›</span></div>
      ${rows.map(row).join('')}</div>
    <nav class="lnt">${[['t_home','主頁',1],['t_chat','聊天'],['t_today','TODAY',1],['t_wal','錢包',1]].map(([k, n, dot]) => `<span class="${k === 't_chat' ? 'on' : ''}">${SV[k]}${k === 't_chat' && total ? `<i>${total}</i>` : dot ? '<i class="d"></i>' : ''}${n}</span>`).join('')}</nav>`;
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = e => { const t = CHATS.find(x => x.id === b.dataset.t); if (e.target.closest('.avw')) { profile(t.n, t.group ? t : null); return; } openChat(src, b.dataset.t); });
}
let ct = null, csrc = 'chat', lastK = '';
/* ---------- LINE 個人頁（點大頭貼） ---------- */
const PROF = {
  '媽媽': {av: AV.mom, cover: 'av_g9', st: '晴晴 看到回家 媽媽不罵你'},
  '阿凱': {av: AV.kai, cover: 'av_g8', st: '12/12 之後就聯絡不到她了 有消息拜託告訴我'},
  '小芸': {av: AV.yun, cover: 'av_g6', st: '今天也是收到花的一天 🌹'},
  '怡安': {av: '<img class="avi" src="img/av_g4.jpg" alt="">', cover: 'av_g4', st: ''},
  '陳品妤': {av: AV.pin, cover: 'av_g9', st: '期末 please 放過我'},
  '班代 柏翰': {av: AV.bo, cover: 'av_g2', st: '有事找班代 沒事也可以'},
  '溪洲大學 學生宿舍': {av: AV.dorm, cover: 'av_g3', st: '溪洲大學學生宿舍官方帳號・服務時間 08:00–22:00', oa: 1},
  'LINE': {av: 'LINEAV', cover: '', st: 'LINE 官方帳號', oa: 1},
  'Keep筆記': {av: 'KEEPAV', cover: '', st: '只有你看得到的聊天室'}
};
const MEMBERS = {grp: ['陳語晴', '阿凱', '小芸', '怡安'], cls: ['班代 柏翰', '陳品妤', '阿凱', '小芸', '怡安']};
function profile(name, t) {
  const pf = PROF[name] || {av: t ? t.av : PERSON, cover: '', st: ''}, isG = t && t.group;
  const av = isG ? avOf(t) : (pf.av === 'LINEAV' ? LINEAV : pf.av === 'KEEPAV' ? KEEPAV : pf.av);
  const cover = isG ? (t.id === 'grp' ? 'av_g1' : 'av_g2') : pf.cover;
  const mem = isG ? (MEMBERS[t.id] || []) : [];
  const o = document.createElement('div'); o.className = 'lpf';
  o.innerHTML = `<div class="lpf-bg" style="${cover ? `background-image:url(img/${cover}.jpg)` : 'background:#5b6170'}"></div>
    <div class="lpf-top"><button class="x" aria-label="關閉">✕</button><span>${SV.search}${SV.menu}</span></div>
    <div class="lpf-main"><span class="lpf-av">${av}</span><b>${esc(isG ? t.n : name)}${isG ? ` (${t.group})` : ''}</b>${pf.st && !isG ? `<p>${esc(pf.st)}</p>` : ''}
      ${isG ? `<div class="lpf-mem">${mem.slice(0, 5).map(n => { const q = PROF[n] || {}; return `<span><i>${n === '陳語晴' ? iniAv('語') : q.av || PERSON}</i>${esc(n.replace('班代 ', ''))}</span>`; }).join('')}${t.group > 5 ? `<span><i class="more">+${t.group - 5}</i>成員</span>` : ''}</div>` : ''}
      <div class="lpf-btns"><button data-a="chat">${SV.t_chat}<span>聊天</span></button>${pf.oa ? `<button data-a="post">${SV.t_news}<span>貼文</span></button>` : `<button data-a="call">${SV.phone}<span>語音通話</span></button><button data-a="video">${SV.t_voom}<span>視訊通話</span></button>`}</div></div>`;
  (cur === 'chatl' ? $('chatl') : $('chatapp')).appendChild(o);
  const wasLt = $('ph').classList.contains('lt'); $('ph').classList.remove('lt');
  const close = () => { o.remove(); if (wasLt) $('ph').classList.add('lt'); };
  o.querySelector('.x').onclick = close;
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'chat') { close(); const th = t || CHATS.find(x => x.n === name); if (th) { if (cur !== 'chatl' || ct !== th) openChat('chat', th.id); } else banner(IC.chat, 'LINE', '你們還不是好友，無法傳送訊息。', null); }
    else if (a === 'post') banner(IC.chat, 'LINE', '目前沒有貼文。', null);
    else banner(IC.chat, 'LINE', '通話失敗：網路連線不穩定。', null);
  });
}
const keyOf = (m, t) => m[0] === 'ts' || m[0] === 'sys' ? '' : m[0][0] === 'r' ? 'r' : 'l:' + (m[3] || t.id);
function bubble(m, t, cont) {
  if (m[0] === 'sys') return `<div class="ts sys">${esc(m[1])}</div>`;
  if (m[0] === 'ts') return `<div class="ts">${csrc === 'sms' ? '<b>簡訊</b><br>' + esc(m[1] === '今天' ? '今天' : whenI(m[1], '')) : esc(m[1])}</div>`;
  const right = m[0][0] === 'r', st = m[0].includes('st'), line = csrc === 'chat';
  const time = m[2] ? `<span class="mt"${m[5] ? ` data-mid="${m[5]}"` : ''}>${readTxt(m, t)}${esc(m[2])}</span>` : '';
  const body = m[0] === 'lp' ? `<div class="mpic"><img src="img/${esc(m[1])}" alt="" draggable="false"></div>` : st ? `<div class="stk">${m[1]}</div>` : `<div class="m ${right ? 'r' : 'l'}${cont ? '' : ' tail'}">${m[6] ? `<div class="qt"><b>語晴</b>${esc(m[6])}</div>` : ''}${esc(m[1])}</div>`;
  if (right) return `<div class="row-r${cont ? ' cont' : ''}">${time}${body}</div>`;
  if (!line) return `<div class="row-l"><div class="row-b">${body}${time}</div></div>`;
  const XAV = {'陳品妤':{av:AV.pin,c:'#ccc'}, '班代 柏翰':{av:AV.bo,c:'#ccc'}};
  const mem = t.group && m[3] ? (CHATS.find(x => x.n === m[3]) || XAV[m[3]]) : null, who2 = mem || t;
  const av = cont ? '<span class="av sm sp"></span>' : `<span class="av sm" data-pf="${esc(m[3] || t.n)}" style="background:${who2.c}">${avOf(who2)}</span>`;
  const who = !cont ? `<div class="who">${esc(m[3] || t.n)}</div>` : '';
  return `<div class="row-l${cont ? ' cont' : ''}">${av}<div>${who}<div class="row-b">${body}${time}</div></div></div>`;
}
function renderMsgs(t) { lastK = ''; return t.msgs.map(m => { const k = keyOf(m, t), h = bubble(m, t, k && k === lastK); lastK = k; return h; }).join(''); }
function addMsg(m, t) { const k = keyOf(m, t); add(bubble(m, t, k && k === lastK)); lastK = k; }
function openChat(src, id) {
  remember('c:' + src + ':' + id);
  csrc = src; const t = listOf(src).find(x => x.id === id); ct = t; t.unread = 0; UNREAD[t.id] = 0;
  const screen = src === 'sms' ? 'chatv' : 'chatl';
  ['chatv','chatl'].forEach(x => { if (x !== screen) $(x).innerHTML = ''; });
  if (src === 'chat') {
    const others = badgeOf('chat');
    $(screen).innerHTML = `<div class="lnc"><button class="lnb" id="cback">‹${others ? `<span>${others}</span>` : ''}</button><b>${esc(t.n)}${t.group ? ` (${t.group})` : ''}</b><span class="lni">${SV.search}${t.official ? '' : SV.phone}${SV.menu}</span></div>
      <div class="chat s-chat" id="chat"></div>${kicked(t) ? '<div class="inp s-chat lnno">你已不是此群組的成員</div>' : t.official ? '<div class="inp s-chat lnno">此官方帳號不提供一對一聊天</div>' :
      `<form class="lnin" id="form"><span class="ico">${SV.plus}</span><span class="ico">${SV.cam}</span><span class="ico">${SV.img}</span><label class="fld"><input id="txt" placeholder="Aa" autocomplete="off" enterkeyhint="send"><span class="ico e">${SV.emo}</span></label><button aria-label="送出" id="sbtn" class="ico">${SV.mic}</button></form>`}`;
  } else {
    const un = SMS.filter(x => x !== t && x.unread !== 0 && !x.official).length;
    $(screen).innerHTML = `<div class="ichd"><button class="lk" id="cback">${IS.back}${un ? `<span class="bc">${un}</span>` : ''}</button><span class="who"><span class="av">${t.official ? iniAv(t.n) : PERSON}</span><small>${esc(t.n)} ›</small></span><span></span></div>
      <div class="chat s-sms" id="chat"></div>${t.official ? '<div class="inoreply">此寄件者不支援回覆。</div>' : `<form class="iin" id="form"><span class="ipl">${IS.plus}</span><label class="ifl"><input id="txt" placeholder="簡訊" autocomplete="off" enterkeyhint="send"><button aria-label="送出" id="sbtn">${IS.mic}</button></label></form>`}`;
  }
  $('cback').onclick = () => { renderList(src); go(src === 'sms' ? 'msgs' : 'chatapp'); };
  $('chat').innerHTML = renderMsgs(t);
  if (src === 'chat') $('chat').onclick = e => { const a = e.target.closest('[data-pf]'); if (a) profile(a.dataset.pf, null); };
  $('chat').scrollTop = 1e6;
  if ($('form')) {
    $('form').onsubmit = e => { e.preventDefault(); send(t); };
    { const sb = $('sbtn'), on2 = src === 'chat' ? SV.send : IS.up, off2 = src === 'chat' ? SV.mic : IS.mic; $('txt').oninput = () => { const on = !!$('txt').value.trim(); sb.innerHTML = on ? on2 : off2; sb.classList.toggle('go', on); }; }
  }
  go(screen);
}
// 已讀與回覆照真人節奏：對方不會秒讀，讀了也要想一下才回；離開聊天室時回覆會跳通知
const rnd = (a, b) => (a + Math.random() * (b - a)) * 1000;
const READ = {mom:[1, 3], kai:[2, 5], yun:[1, 3], grp:[1, 4]};
function readTxt(m, t) {
  if (m[0][0] !== 'r' || csrc !== 'chat' || t.self) return '';
  if (m.length > 4) return m[4] ? (t.group ? `已讀 ${m[4]}<br>` : '已讀<br>') : '';
  return t.group ? `已讀 ${t.group - 1}<br>` : '已讀<br>';
}
function markRead(m, t, n) {
  m[4] = n; save(); if (ct !== t) return;
  const el = document.querySelector(`[data-mid="${m[5]}"]`); if (el) el.innerHTML = readTxt(m, t) + esc(m[2]);
}
// 對方怎麼回：每個人聊三段（反應 → 線索 → 收尾），收尾後已讀不回
// 亂講話：第一次對方覺得怪但照樣給線索；連續亂講兩次就直接收尾
// 一句話＝字串，或 [內容, 群組發話人]；'ST:😤' 是貼圖；SYS 是系統訊息（被移出群組）
const REL = /語晴|雨晴|手機|撿|路邊|地上|在哪|哪裡|誰|廟|照片|相簿|失蹤|找|警察|報警|阿嬤|媽|她|幫|知道|發生|怎麼|為什麼|嗎|？|\?|你好|哈囉|嗨|hi|hello|我是|不好意思|抱歉|擔心|沒事|回家|聯絡/i;
const REVEAL = /撿|我不是|不是她|不是語晴|不是晴晴|路邊|地上|你好|您好|我是|不好意思|抱歉|請問|失主|陌生|這支手機|這隻手機/i;
const TALK = {
  mom: {her: ['晴晴！！','你跑去哪裡了 為什麼都不接電話','你現在在哪 媽媽去接你'],
        steps: [['……你講話怎麼這樣','你不是晴晴 你是誰？？','為什麼拿著我女兒的手機'], ['她 12/12 晚上最後一次打給我','說她在一間廟裡','後來就再也打不通了'], ['我要去派出所了','不要再傳了']],
        off1: ['你在說什麼？？','我女兒失蹤了'], off2: ['我要報警了','不要再傳了']},
  kai: {her: ['你終於回了！！','你到底跑去哪 我找你找好幾天了'],
        herNext: ['……你不是語晴對吧','她不會這樣打字','你是誰'],
        steps: [['……你不是語晴對吧','你是誰','我是她男朋友 她人呢'], ['她那天晚上傳了一張廟的照片給我','你去看她相簿 應該還在'], ['我要去找她室友了','先這樣']],
        off1: ['？？','你在鬧嗎'], off2: ['神經病']},
  yun: {her: ['你回我了！！','你在哪？我好擔心你'],
        steps: [['……等等 你不是她','你是誰啊'], ['語晴回阿嬤家了啦 她跟我說的','你把手機放回原處就好 不要亂翻'], ['ST:😤','你這個怪人！我不跟你說了']],
        off1: ['哈哈你好好笑喔'], off2: ['ST:😤','你這個怪人！我不跟你說了']},
  grp: {her: [['？？？','小芸'],['語晴你終於出現了','小芸'],['你在哪啦','阿凱']],
        steps: [[['……等等 這不是語晴吧','阿凱'],['你是誰','阿凱']], [['語晴 12/12 晚上說她要去「問神明」','阿凱'],['之後就沒消息了','阿凱']], [['好了 不要再亂傳','阿凱'],'SYS:阿凱已將你移出群組']],
        off1: [['這誰啊','阿凱']], off2: [['不要亂','阿凱'],'SYS:阿凱已將你移出群組']},
  unk: {steps: [['不要怪我……']], silentOff: 1}
};
// 玩家現在卡在哪一步（求籤 App 用這個決定可以問什麼）
function hintKey() {
  const r = roomR(), f = r.f || {}, n = r.night || 1;
  if (n === 1 && !f.box) return ['s1', 's1', 's2', 's3'][S.stage] || 's3';
  if (!f.box) return 'box'; if (!f.back) return 'back'; if (!f.news) return 'news';
  if (!f.heard) return 'vm'; if (!f.card) return 'brick';
  if (f.open) return !f.bank ? 'out' : f.punched || f.yusee ? 'yu' : f.dawn ? 'dawn' : f.gave ? 'clock' : f.rung ? (!f.told ? 'talk' : f.tix ? 'give' : 'tix') : f.belled ? 'ring' : f.bell ? 'bell' : !f.seen ? 'rsee' : f.bikeseen ? 'rfind' : 'rbike';
  if (f.yend) return f.truth ? 'slip' : f.letters ? 'wet' : f.key ? 'drawer' : f.shard ? 'pillow' : f.broke ? 'crack' : 'mcam';
  return f.yian ? 'yian' : 'wip';
}
const convOf = (src, t) => S.conv[src + ':' + t.id] = S.conv[src + ':' + t.id] || {n: 0, off: 0, done: 0};
// 溪邊：小芸自己提起「半夜的聲音」之後，要接得住追問。只說她知道的：像腳踏車鈴、每天按的都一樣
const SNDQ = /聲音|鈴|啥|什麼|甚麼|哪|怎|記|節奏|幾下|還有|有啊|一樣|[?？]/;
function yunSound(v) {
  const c = convOf('chat', {id:'yun'}), n = c.snd || 0, you = !c.n && !REVEAL.test(v) ? '你' : '她'; // 還以為是語晴就說「你」，起疑了就說「她」
  if (!S.read['p:other'] || n > 2 || !SNDQ.test(v)) return null;
  c.snd = n + 1; save();
  return [[`就${you}說很像腳踏車鈴的那個啊`, '每天半夜都在按'], [`${you}說每天晚上按的都一樣`, '聽到都會背了'], ['我只知道這樣', '我又沒聽過']][n];
}
function pickReply(src, t, v) {
  const snd = t.id === 'yun' && src === 'chat' && yunSound(v); if (snd) return snd;
  const T = TALK[t.id], c = convOf(src, t); if (!T) return null;
  let out;
  if (c.done) return null;
  // 第一次回：對方以為是語晴本人；除非一開口就露餡（說撿到、說我是誰）
  if (T.her && !c.n && !c.her) { c.her = 1; save(); if (!REVEAL.test(v)) { c.her = 2; save(); return T.her; } }
  if (c.her === 2 && !c.n && T.herNext) { c.n = 1; save(); return T.herNext; }
  if (!REL.test(v) && !(c.her && !c.n)) { // 剛以為是語晴的下一句：不管講什麼都直接起疑
    if (T.silentOff) return null;
    if (c.off) { out = T.off2; c.done = 1; }
    else { c.off = 1; out = T.off1.concat(T.steps[c.n++]); }
  } else { c.off = 0; out = T.steps[c.n++]; }
  if (c.n >= T.steps.length) c.done = 1;
  save(); return out;
}
const kicked = t => t.group && (S.conv['chat:' + t.id] || {}).done;
function send(t) {
  const v = $('txt').value.trim(); if (!v) return; $('txt').value = ''; if ($('txt').oninput) $('txt').oninput();
  const d = new Date(), hm = nowHM(), src = csrc;
  if (tsOf(t) !== '今天') { pushMsg(src, t, ['ts', '今天']); addMsg(['ts', '今天'], t); }
  const m = ['r', v, hm, undefined, 0, 'm' + Date.now()]; pushMsg(src, t, m); addMsg(m, t);
  if (t.self) return;
  const key = src + ':' + t.id;
  const [lo, hi] = READ[t.id] || [1, 5];
  // 先讀
  const readAt = rnd(lo, hi);
  if (src === 'chat') {
    if (t.group) { let n = 0; const step = () => { n++; markRead(m, t, n); if (n < t.group - 1) setTimeout(step, rnd(1, 4)); }; setTimeout(step, readAt); }
    else setTimeout(() => markRead(m, t, 1), readAt);
  }
  if (t.pending) { t.queued = v; return; } // 對方還在回上一則：回完再處理你最後傳的那句
  respond(src, t, v, readAt + rnd(2, 5));
}
function respond(src, t, v, at) {
  if (t.id === 'yian') { setTimeout(() => toRoom({a:'bad', k:'yian'}), 2500); return; }
  const key = src + ':' + t.id;
  const reply = pickReply(src, t, v); if (!reply) return;
  t.pending = 1;
  reply.forEach((r0, k) => {
    const [r, who] = Array.isArray(r0) ? r0 : [r0, t.group ? '小芸' : undefined];
    if (k) at += rnd(0.8, 1.8) + r.length * 80;
    setTimeout(() => {
      const now = new Date(), hm2 = nowHM();
      const rm = r.startsWith('SYS:') ? ['sys', r.slice(4)] : r.startsWith('ST:') ? ['st', r.slice(3), hm2, who] : ['l', r, hm2, who];
      pushMsg(src, t, rm);
      if (rm[0] === 'sys' && ct === t && cur === 'chatl') { const f = $('form'); if (f) f.outerHTML = '<div class="inp s-chat lnno">你已不是此群組的成員</div>'; }
      if (k === reply.length - 1) { S.sent[key] = 1; save(); t.pending = 0; if (t.queued) { const q = t.queued; t.queued = null; respond(src, t, q, rnd(2, 4)); } }
      if (ct === t && (cur === 'chatl' || cur === 'chatv')) { addMsg(rm, t); return; }
      t.unread = 1; UNREAD[t.id] = (UNREAD[t.id] || 0) + 1;
      banner(src === 'sms' ? IC.msg : IC.chat, src === 'sms' ? t.n : (t.group ? t.n : 'LINE'), (rm[0] === 'sys' ? '' : src === 'chat' ? (who || t.n) + '：' : '') + (rm[0] === 'st' ? '傳送了貼圖' : rm[0] === 'sys' ? rm[1] : r), () => { renderList(src); openChat(src, t.id); });
      if (cur === 'home') renderHome(); if (cur === 'msgs' || cur === 'chatapp') renderList(cur === 'msgs' ? 'sms' : 'chat');
    }, at);
  });
}
function add(html) { const c = $('chat'); if (!c) return; c.insertAdjacentHTML('beforeend', html); c.scrollTop = 1e6; }

/* ---------- 地圖 ---------- */
let mapPin = null;
function renderMap() {
  const s = $('map');
  const roads = `<path d="M0 70 Q40 60 100 75" stroke="#fff" stroke-width="3" fill="none"/><path d="M45 0 L55 100" stroke="#fff" stroke-width="3"/><path d="M0 30 L100 50" stroke="#fff" stroke-width="2"/><path d="M70 0 Q75 40 100 30" stroke="#fff" stroke-width="2" fill="none"/><path d="M60 100 Q80 50 100 10" stroke="#a7d4f5" stroke-width="5" fill="none" opacity=".9"/><text x="92" y="44" font-size="2.6" fill="#5a86b0">溪洲溪</text><rect x="20" y="56" width="14" height="10" fill="#cfe8c4"/><rect x="47" y="34" width="12" height="9" fill="#e8dcc9"/>`;
  const pins = Object.entries(PLACES).filter(([k]) => k !== '清溪宮' || S.stage >= 2 || mapPin === '清溪宮')
    .map(([k,p]) => `<g transform="translate(${p.x} ${p.y})"><path d="M0 0c-2.6 0-4.6-2-4.6-4.6C-4.6-8.2 0-12 0-12s4.6 3.8 4.6 7.4C4.6-2 2.6 0 0 0z" transform="scale(.7) translate(0 2)" fill="${k==='清溪宮'?'#b3122c':k===mapPin?'#ea4335':'#ea4335'}"/><text y="3.2" font-size="2.8" text-anchor="middle" fill="#333">${p.t.split('・')[0]}</text></g>`).join('');
  s.innerHTML = `<div class="mapv"><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMin meet"><rect x="-100" y="-100" width="300" height="300" fill="#f3f1ed"/>${roads}${pins}</svg>
    <form class="msearch" id="msf"><span class="mg">${SV.search}</span><input id="mq" placeholder="在這裡搜尋" autocomplete="off" enterkeyhint="search"></form>
    <div class="sheet" id="sheet"></div></div>`;
  $('msf').onsubmit = e => { e.preventDefault(); search($('mq').value.trim()); };
  mapPin ? showPlace(mapPin) : showTL();
}
function showTL() {
  const days = Object.keys(TL);
  $('sheet').innerHTML = `<div class="grab"></div><b style="font-size:18px">時間軸</b><div style="color:#999;font-size:13px;margin-bottom:8px">她的位置紀錄</div>
    <div class="days">${days.map(d => `<button data-d="${d}" class="${d===S.tl?'on':''}">${d}</button>`).join('')}</div>
    <ul class="tl">${TL[S.tl].map(r => `<li${r[2]?' class="offr"':''}><time>${r[0]}</time><span class="${r[2]?'off':''}">${r[2]?'⚠︎ ':'📍 '}${r[1]}</span></li>`).join('')}</ul><div class="tloff" id="tloff"></div>`;
  $('sheet').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { S.tl = b.dataset.d; save(); showTL(); });
  const off = $('sheet').querySelector('.offr');
  if (off) off.onclick = () => { $('tloff').innerHTML = '22:10 之後，她把定位關掉了。之後去了哪裡，這裡沒有紀錄。<br>不過照片拍下來的時候，通常會記下位置。'; };
}
function search(q) {
  if (!q) return;
  const key = Object.keys(PLACES).find(k => q.includes(k) || k.includes(q) && q.length >= 2 || (k === '清溪宮' && /清溪/.test(q)));
  if (!key) { $('sheet').innerHTML = `<div class="grab"></div><div class="empty" style="padding:24px">找不到「${esc(q)}」<br><small>試試其他地點名稱</small></div><button class="btn ghost" id="tlb" style="width:100%">回到時間軸</button>`; $('tlb').onclick = () => { mapPin = null; showTL(); }; return; }
  mapPin = key;
  if (key === '清溪宮' && S.stage === 1) { S.stage = 2; save(); setTimeout(() => banner(IC.tem, '求籤', '已同步 1 則籤詩紀錄（清溪宮）', () => { ttab = 'mine'; open('temple'); }), 9000); }
  renderMap();
}
function showPlace(k) {
  const p = PLACES[k];
  const chk = k === '清溪宮' ? `<div class="chk">📍 語晴在這裡打過卡<br><span style="color:#ccc">12月12日 23:51・「求到了。」</span></div>` : k === '東門夜市' ? `<div class="chk">她在 12/10、12/12 都來過</div>` : '';
  $('sheet').innerHTML = `<div class="grab"></div><div class="place"><b>${p.t}</b><span>${p.s}</span>${chk}</div><button class="btn ghost" id="tlb" style="width:100%;margin-top:14px">回到時間軸</button>`;
  $('tlb').onclick = () => { mapPin = null; renderMap(); };
}

/* ---------- 備忘錄 ---------- */
const HERNOTES = [
  {t:'小姑姑打來', d:'12/11', b:'小姑姑問我是不是帶阿凱回去過。\n\n她說她以前也會夢到那座橋，醒來的時候人就站在橋上。\n後來跟男朋友分手，就沒有再夢到了。\n大姑姑沒有分手。\n\n我去問阿嬤，阿嬤說不用分手，詛咒可以破。\n12/12 半夜，把一朵紅花跟自己的手機一起放在石橋下，放好就走，不要回頭。\n手機有人撿走，就算破了。\n\n我問她那撿到的人會怎樣，她叫我不要問。'},
  {t:'期末報告分工', d:'12/09', b:'我：前言＋第二章\n阿凱：問卷\n小芸：簡報\n\n12/18 交！！'},
  {t:'這個月要還的', d:'12/02', b:'- 阿凱 夜市 120\n- 小芸 飲料 65\n- 圖書館的書 12/20'},
  {t:'阿嬤說的話', d:'11/19', b:'阿嬤說，有事情想不通，就去廟裡問神明。\n問之前要先講清楚自己是誰、住哪裡。\n\n籤要擲到聖筊才算數。\n\n阿嬤每年 4/17 都會多煮一碗飯，擺在神明廳旁邊。\n問她給誰的，她只說：「阿妹的。」\n\n阿嬤每個月都會去打掃老家那間房間，床上的枕頭從來不准我碰。'}
];
function renderNotes() {
  const mine = S.notes, total = mine.length + HERNOTES.length;
  const nrow = (n, attr, i) => `<button ${attr}="${i}"><b>${esc(n.t || '新增備忘錄')}</b><span><em>${esc(n.d)}</em>　${esc((n.b || '').split('\n').find(x => x.trim() && x !== n.t) || '沒有其他文字')}</span></button>`;
  $('notes').innerHTML = navI(`<button class="lk yel" data-home>${IS.back}主畫面</button>`, `<span class="lk yel">${IS.more}</span>`) + `<div class="hd">備忘錄</div>${searchI()}<div class="body grp nl">
    ${mine.length ? `<div class="gh">你的筆記</div><div class="card">${mine.map((n, i) => nrow(n, 'data-m', i)).join('')}</div>` : '<div class="gh">你的筆記</div><div class="card"><div class="ntip">點右下角 ✎，把線索和想法記下來。</div></div>'}
    <div class="gh">前 30 天</div><div class="card">${HERNOTES.slice(0, 3).map((n, i) => nrow(n, 'data-h', i)).join('')}</div>
    <div class="gh">11月</div><div class="card">${nrow(HERNOTES[3], 'data-h', 3)}</div>
  </div><nav class="ntool"><span></span><small>${total} 則備忘錄</small><button class="lk yel" id="newn" aria-label="新增筆記">${IS.compose}</button></nav>`;
  $('notes').querySelectorAll('[data-h]').forEach(b => b.onclick = () => readNote(HERNOTES[+b.dataset.h]));
  $('notes').querySelectorAll('[data-m]').forEach(b => b.onclick = () => editNote(+b.dataset.m));
  $('newn').onclick = () => { const d = new Date(); S.notes.unshift({t:'', b:'', d:(d.getMonth()+1)+'/'+d.getDate()}); save(); editNote(0); };
}
function readNote(n) {
  $('notes').innerHTML = navI(`<button class="lk yel" id="nback">${IS.back}備忘錄</button>`, `<span class="lk yel">${IS.share}${IS.more}</span>`) +
    `<div class="ndoc"><div class="ndt">2026年${n.d.replace('/', '月')}日</div><h3>${esc(n.t)}</h3>${esc(n.b)}</div>`;
  $('nback').onclick = renderNotes;
}
function editNote(i) {
  const n = S.notes[i];
  $('notes').innerHTML = navI(`<button class="lk yel" id="nback">${IS.back}備忘錄</button>`, `<button class="lk yel" id="ndone">完成</button>`) +
    `<div class="ndt">2026年${n.d.replace('/', '月')}日</div><input class="ntitle" id="nt" placeholder="標題" value="${esc(n.t)}"><textarea class="ned" id="nb" placeholder="記下線索、密碼、想法…">${esc(n.b)}</textarea>
    <nav class="ntool"><button class="lk yel" id="ndel" aria-label="刪除">${IS.trash}</button><span></span><span></span></nav>`;
  const sync = () => { n.t = $('nt').value; n.b = $('nb').value; save(); };
  $('nt').oninput = sync; $('nb').oninput = sync;
  const back = () => { if (!n.t && !n.b) S.notes.splice(i, 1); save(); renderNotes(); };
  $('nback').onclick = back; $('ndone').onclick = back;
  $('ndel').onclick = () => { S.notes.splice(i, 1); save(); renderNotes(); };
  setTimeout(() => { const el = n.t ? $('nb') : $('nt'); if (el) el.focus(); }, 50);
}

/* ---------- 求籤 ---------- */
let ttab = 'draw', qsel = -1, streak = 0;
const blk = flat => flat
  ? '<path d="M30 4C12 4 4 30 6 50s11 42 24 42 22-22 24-42S48 4 30 4z" fill="#c4362c"/><path d="M30 12c-11 0-16 21-15 38s7 34 15 34" fill="none" stroke="#e8604f" stroke-width="3"/>'
  : '<path d="M30 4C12 4 4 30 6 50s11 42 24 42 22-22 24-42S48 4 30 4z" fill="#7e1717"/><path d="M30 4C12 4 4 30 6 50s11 42 24 42" fill="#9c2620"/>';
function renderTemple() {
  if (S.stage === 2) { S.read.qian = 1; save(); }
  $('temple').innerHTML = `<div class="hd">求籤</div><div class="tabs">${[['draw','求籤'],['toss','解籤'],['mine','紀錄']].map(([k, n]) => `<button data-t="${k}" class="${ttab===k?'on':''}">${n}</button>`).join('')}</div><div class="tbody" id="tbody"></div>`;
  $('temple').querySelectorAll('.tabs button').forEach(b => b.onclick = () => { ttab = b.dataset.t; renderTemple(); });
  ({draw: qianView, toss: tossView, mine: mineView})[ttab]();
}
// 這一關的籤：關卡往前就換一支。d＝求過了，n＝解籤問到第幾題
function slip() { const k = hintKey(); if (!S.hint || S.hint.k !== k || S.hint.d === undefined) { S.hint = {k, n: 0, d: 0}; qsel = -1; save(); } return S.hint; }
const goTab = t => { ttab = t; renderTemple(); };
// 清溪宮的籤紙：head 右邊直排的籤頭、notes 左邊的解曰
const slipHTML = (head, lines, notes) => `<div class="qp"><img src="img/qian.jpg" alt="籤詩">
      <div class="qp-in">
        <div class="qp-h">清溪宮　${head}</div>
        <div class="qp-l">${lines.map(l => `<span>${l}</span>`).join('')}</div>
        <div class="qp-n"><span>解曰</span>${notes}</div>
        <div class="qp-seal">清溪<br>宮印</div>
      </div></div>`;
const paperHTML = k => `<div class="myq">${slipHTML('<b>神明賜籤</b>', POEM[k], '<span>詩意自參</span><span>不明再問</span>')}</div>`;
function qianView() {
  const h = slip(), b = $('tbody');
  if (h.d) { b.innerHTML = paperHTML(h.k) + `<button class="toss" id="goask">解籤</button>`; $('goask').onclick = () => goTab('toss'); return; }
  b.innerHTML = `<div class="tbt">心裡想著現在的處境，再求一支籤。</div><div class="tube" id="tube"><i></i><i></i><i></i><i></i><i></i></div><button class="toss" id="draw">求籤</button>`;
  $('draw').onclick = () => { $('draw').disabled = true; $('tube').classList.add('go');
    setTimeout(() => { const s = slip(); s.d = 1; save(); if ($('tube')) qianView(); }, 1500); };
}
function tossView() {
  const {k, d, n} = slip();
  if (!d) { $('tbody').innerHTML = `<div class="empty">還沒有籤<br><small>先求一支籤，才能解籤。</small></div><button class="toss" id="godraw">去求籤</button>`; $('godraw').onclick = () => goTab('draw'); return; }
  const qs = ASK[k].slice(0, n + 1).map(([q, r, a]) => ({q, r, a})); // 擲過才露下一題
  $('tbody').innerHTML = `<div class="tbt">籤詩哪一句看不懂，就擲筊問神明。</div>
    <div class="qs">${qs.map((h,i) => `<button data-q="${i}" class="${i===qsel?'on':''}">${esc(h.q)}</button>`).join('')}</div>
    <div class="blocks"><svg class="blk" id="b1" viewBox="0 0 60 96">${blk(1)}</svg><svg class="blk" id="b2" viewBox="0 0 60 96">${blk(0)}</svg></div>
    <button class="toss" id="toss" ${qsel<0?'disabled':''}>擲筊</button><div class="res" id="res"></div>`;
  $('tbody').querySelectorAll('[data-q]').forEach(b => b.onclick = () => { qsel = +b.dataset.q; tossView(); });
  $('toss').onclick = () => { if (hintKey() !== k) return tossView(); toss(qs[qsel], k, qsel); };
}
function toss(h, k, i) {
  $('toss').disabled = true; $('tbody').querySelectorAll('[data-q]').forEach(b => b.disabled = true); $('res').innerHTML = '';
  $('b1').style.transform = `translateY(-90px) rotate(${380 + Math.random()*60}deg)`;
  $('b2').style.transform = `translateY(-100px) rotate(${-380 - Math.random()*60}deg)`;
  setTimeout(() => {
    if (!$('b1') || !$('res')) return; // 擲到一半切走
    if (S.hint.k === k && S.hint.n === i) { S.hint.n++; save(); tossView(); }
    $('tbody').querySelectorAll('[data-q]').forEach(b => b.disabled = false);
    const f = {聖筊:[1,0], 笑筊:[1,1], 陰筊:[0,0]}[h.r];
    $('b1').innerHTML = blk(f[0]); $('b2').innerHTML = blk(f[1]);
    $('b1').style.transform = 'rotate(-10deg)'; $('b2').style.transform = 'rotate(12deg)';
    const what = {聖筊:'一平一凸，神明同意', 笑筊:'兩面都平，神明笑而不答', 陰筊:'兩面都凸，神明不同意'}[h.r];
    $('res').innerHTML = `${h.r}<small>${what}<br>${esc(h.a)}</small>`;
    $('toss').disabled = false;
  }, 750);
}
function mineView() {
  if (S.stage < 2) { $('tbody').innerHTML = `<div class="empty">沒有紀錄<br><small>在廟宇打卡後，籤詩會自動同步到這裡。</small></div>`; return; }
  $('tbody').innerHTML = `<div style="color:#d9c49a;font-size:13px;align-self:flex-start">${QIAN.d}</div>` + slipHTML('<b>第十二籤</b>　<i>下下</i>', QIAN.lines, '<span>路邊紅物　莫收莫拾</span><span>夜半喚名　不可應聲</span><span>舊約未了　七夜為期</span><span class="qp-c">尋人在水邊　婚姻已許</span>');
}


/* ---------- iOS 共用 ---------- */
const apI = hm => { if (!hm) return ''; let [h, m] = hm.split(':').map(Number); return (h < 12 ? '上午' : '下午') + ((h % 12) || 12) + ':' + String(m).padStart(2, '0'); };
function dayI(mo, da, hm) {
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dt = new Date(now.getFullYear(), mo - 1, da);
  const diff = Math.round((t0 - dt) / 864e5);
  if (diff === 0) return apI(hm); if (diff === 1) return '昨天'; if (diff > 1 && diff < 7) return '星期' + WK[dt.getDay()];
  return dt.getFullYear() + '/' + mo + '/' + da;
}
const whenI = (d, hm) => { if (d === '今天' || !d.includes('/')) return apI(hm); const [mo, da] = d.split('（')[0].split('/').map(Number); return dayI(mo, da, hm); };
const PERSON = '<svg viewBox="0 0 40 40" style="width:100%;height:100%"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5abb8"/><stop offset="1" stop-color="#858b98"/></linearGradient></defs><rect width="40" height="40" fill="url(#pg)"/><circle cx="20" cy="16" r="7" fill="#fff"/><path d="M6 36c2-8 8-11 14-11s12 3 14 11z" fill="#fff"/></svg>';
const iniAv = n => `<span class="ini">${esc([...n][0])}</span>`;
const IS = {
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 11v6" stroke-linecap="round"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/></svg>',
  compose:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="16" cy="12" r="1" fill="currentColor"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v9h14v-9h-1"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 6.5V12l3.5 2.2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3.4" fill="#fff"/><path d="M5.8 18.4c1.4-2.5 3.6-3.6 6.2-3.6s4.8 1.1 6.2 3.6" fill="#fff"/></svg>',
  pad:'<svg viewBox="0 0 24 24" fill="currentColor"><g>' + [5,12,19].map(x => [4,10,16].map(y => `<circle cx="${x}" cy="${y}" r="2.3"/>`).join('')).join('') + '<circle cx="12" cy="21.5" r="2.3"/></g></svg>',
  vm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="6.5" cy="12" r="4"/><circle cx="17.5" cy="12" r="4"/><path d="M6.5 16h11"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-8 8 8 8"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>',
  flash:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/></svg>',
  flip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 4v4h-4M4 20v-4h4"/></svg>'
};
const navI = (left, right, title) => `<div class="nav">${left || '<span></span>'}<b class="nt">${title || ''}</b><span class="nr">${right || ''}</span></div>`;
const searchI = (ph = '搜尋') => `<div class="srch">${SV.search}<span>${ph}</span>${IS.mic}</div>`;

/* ---------- 電話（照 iOS） ---------- */
let ptabP = 'rec', recF = 'all';
const CALLS = [['媽媽','行動電話',12,14,'21:15',1,5],['媽媽','行動電話',12,13,'10:20',1,3],['+886 9••• ••• 444','台灣',12,14,'04:44',1,1],['阿凱','行動電話',12,13,'09:02',1,2],['小芸','行動電話',12,12,'18:40',0,1],['阿嬤','住家',12,6,'19:30',0,1]];
const CONTACTS = ['小芸','怡安','阿凱','阿嬤','媽媽','爸爸','宿舍櫃台','房東 林先生'];
function renderPhone() {
  S.read.calls = 1; save();
  const el = $('phone'); let body = '';
  if (ptabP === 'rec') {
    const rows = CALLS.filter(c => recF === 'all' || c[5]);
    body = navI('<span class="lk">編輯</span>', '', `<span class="seg"><button data-f="all" class="${recF==='all'?'on':''}">全部</button><button data-f="miss" class="${recF==='miss'?'on':''}">未接來電</button></span>`) +
      `<div class="hd">最近通話</div><div class="body ilist">${rows.map(c => `<div class="irow ical"><span class="ph-i">${c[5] ? '' : '<svg viewBox="0 0 24 24" fill="#8a8a8e"><path d="M6 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7l1.3-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10.400 19 5 13.600 4.500 5.100A1.5 1.5 0 0 1 6 3.5z"/></svg>'}</span><span class="t"><b class="${c[5]?'red':''}">${esc(c[0])}${c[6]>1?` (${c[6]})`:''}</b><span class="sub">${c[1]}</span></span><span class="when">${dayI(c[2], c[3], c[4])}</span><span class="ib">${IS.info}</span></div>`).join('')}</div>`;
  } else if (ptabP === 'fav') {
    body = navI('<span class="lk">編輯</span>', `<span class="lk">${IS.plus}</span>`) + `<div class="hd">喜好項目</div><div class="body ilist">${[['媽媽','行動電話'],['阿嬤','住家']].map(c => `<div class="irow ical"><span class="av">${PERSON}</span><span class="t"><b>${c[0]}</b><span class="sub">${IS.clock.replace('fill="currentColor"','fill="#8a8a8e" style="width:12px;height:12px;vertical-align:-1px"')} ${c[1]}</span></span><span class="ib">${IS.info}</span></div>`).join('')}</div>`;
  } else if (ptabP === 'con') {
    body = navI('<span class="lk">群組</span>', `<span class="lk">${IS.plus}</span>`) + `<div class="hd">聯絡資訊</div>${searchI()}<div class="body ilist"><div class="irow me"><span class="av big">${iniAv('語')}</span><span class="t"><b>陳語晴</b><span class="sub">我的名片</span></span></div>${CONTACTS.map(n => `<div class="irow con"><span class="t"><b>${esc(n)}</b></span></div>`).join('')}<div class="cnt-n">${CONTACTS.length} 位聯絡人</div></div>`;
  } else if (ptabP === 'key') {
    const K = [['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
    body = `<div class="kp"><div class="kpn" id="kpn"></div><div class="kpg">${K.map(k => `<button data-k="${k[0]}"><b>${k[0]}</b><small>${k[1]}</small></button>`).join('')}</div><button class="kpc" id="kpc"><svg viewBox="0 0 24 24" fill="#fff"><path d="M6 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7l1.3-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10.4 19 5 13.6 4.5 5.1A1.5 1.5 0 0 1 6 3.5z"/></svg></button></div>`;
  } else {
    if (S.vm) S.vmSeen = 1;
    body = navI('<span class="lk">問候語</span>', '') + `<div class="hd">語音信箱</div><div class="body">${!S.vm ? '<div class="iempty">沒有語音留言</div>' :
      `<div class="vm"><div class="vm-h"><span class="dot${S.vmHeard ? ' off' : ''}"></span><b>+886 9••• ••• 444</b><small>今天 04:44</small></div>
      <div class="vm-p"><button id="vmplay" class="vm-b">▶</button><div class="vm-bar"><i id="vmprog"></i></div><span class="vm-t">0:07</span><button id="vmmore" class="vm-m">⋯</button></div>
      <div class="vm-menu" id="vmmenu"><button data-v="share">分享</button><button data-v="del">刪除</button></div>
      <p class="vm-tx" id="vmtx">「角牆的邊右門在我」</p><p class="vm-q">語音留言轉錄（信心度低）</p></div>`}</div>`;
  }
  const tabs = [['fav','喜好項目',IS.star],['rec','最近通話',IS.clock],['con','聯絡資訊',IS.user],['key','鍵盤',IS.pad],['vm','語音信箱',IS.vm]];
  el.innerHTML = body + `<nav class="itab">${tabs.map(t => `<button data-p="${t[0]}" class="${ptabP===t[0]?'on':''}">${t[2]}<span>${t[1]}</span></button>`).join('')}</nav>`;
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { ptabP = b.dataset.p; renderPhone(); });
  el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { recF = b.dataset.f; renderPhone(); });
  const nosim = () => banner(IC.phn, '電話', '通話失敗：網路連線不穩定。', null);
  el.querySelectorAll('.irow.ical').forEach(r => r.onclick = nosim);
  if (ptabP === 'vm' && S.vm) {
    if (!S.vmHeard) { S.vmHeard = 1; save(); toRoom({a:'heard'}); }
    const play = () => {
      const pr = $('vmprog'); pr.style.transition = 'none'; pr.style.width = '0'; $('vmtx').textContent = '播放中…';
      requestAnimationFrame(() => { pr.style.transition = 'width 7s linear'; pr.style.width = '100%'; });
      setTimeout(() => {
        $('vmtx').textContent = '「角牆的邊右門在我」';
        banner(IC.phn, '電話', '只聽得到沙沙的雜音，中間好像有人在講話，聽不出來在講什麼。', null);
      }, 7000);
    };
    $('vmplay').onclick = () => play();
    $('vmmore').onclick = () => $('vmmenu').classList.toggle('on');
    el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
      $('vmmenu').classList.remove('on');
      banner(IC.phn, '電話', b.dataset.v === 'del' ? '無法刪除這則留言。' : '無法分享這則留言。', null);
    });
  }
  if (ptabP === 'key') {
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const n = $('kpn'); if (n.textContent.length < 14) n.textContent += b.dataset.k; });
    $('kpc').onclick = () => { if ($('kpn').textContent) nosim(); };
  }
}

/* ---------- 行事曆（照 iOS） ---------- */
const EVENTS = {12:[['跟阿凱看電影','下午2:00','#34c759']], 18:[['期末報告繳交','下午11:59','#ff3b30']], 25:[['社團交換禮物','下午7:00','#ff9500']]};
let calSel = 0;
function renderCal() {
  const first = new Date(2026, 11, 1).getDay(), now = new Date(), today = now.getMonth() === 11 && now.getFullYear() === 2026 ? now.getDate() : 16;
  if (!calSel) calSel = today;
  let cells = [];
  for (let i = 0; i < first; i++) cells.push('<span></span>');
  for (let d = 1; d <= 31; d++) { const wk = (first + d - 1) % 7; cells.push(`<button data-d="${d}" class="${d===today?'td':''} ${d===calSel?'sel':''} ${wk===0||wk===6?'we':''}"><b>${d}</b>${EVENTS[d]?'<i></i>':''}</button>`); }
  if (IN_ROOM && calSel === 13 && EVENTS[13] && (roomR().f || {}).gave) toRoom({a:'look', k:'cal'});
  const ev = EVENTS[calSel] || [];
  $('cal').innerHTML = navI(`<button class="lk red" data-home>${IS.back}主畫面</button>`, `<span class="lk red">${IS.list}${SV.search}${IS.plus}</span>`) +
    `<div class="calh">12月</div><div class="calw">${'日一二三四五六'.split('').map(w => `<span>${w}</span>`).join('')}</div><div class="calg">${cells.join('')}</div>
    <div class="cald">${'12月' + calSel + '日 星期' + WK[new Date(2026, 11, calSel).getDay()]}</div>
    <div class="body cale">${ev.length ? ev.map(e => `<div class="ev"><i style="background:${e[2]}"></i><b>${e[0]}</b><span>${e[1]}</span></div>`).join('') : '<div class="iempty sm">沒有活動</div>'}</div>
    <nav class="ctool"><button class="lk red" id="caltd">今天</button><span>行事曆</span><span>收件匣</span></nav>`;
  $('caltd').onclick = () => { calSel = today; renderCal(); };
  $('cal').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { calSel = +b.dataset.d; renderCal(); });
}

/* ---------- 相機（照 iOS） ---------- */
function renderCam() {
  $('cam').innerHTML = `<div class="camtop"><span>${IS.flash}</span><span class="live">◎</span></div>
    <div class="camv"><div class="camz"><span>.5</span><span class="on">1×</span><span>2</span></div></div>
    <div class="cammodes"><span>縮時攝影</span><span>慢動作</span><span>影片</span><span class="on">照片</span><span>人像</span><span>全景</span></div>
    <div class="cambot"><span class="camth"><img src="img/tmp.jpg" alt=""></span><button class="shut" id="shut" aria-label="拍照"></button><span class="camfl">${IS.flip}</span></div>`;
  $('shut').onclick = () => { const f = document.createElement('div'); f.className = 'camflash'; $('cam').appendChild(f); setTimeout(() => f.remove(), 300); setTimeout(() => banner(IC.cam, '無法儲存照片', '儲存空間已滿。', null), 500); };
}

/* ---------- 天氣（照 iOS；停在她失聯那晚的資料） ---------- */
function renderWea() {
  const sun = IN_ROOM && !!(roomR().f || {}).dawn;
  const hrs = [['現在','☁︎',17],['0時','☁︎',17],['1時','☁︎',16],['2時','☂︎',16],['3時','☂︎',15],['4時','☂︎',15],['5時','☁︎',15],['6時','☁︎',16]];
  const days = [['今天','☁︎',15,20],['星期四','☂︎',14,19],['星期五','☂︎',14,18],['星期六','☁︎',13,19],['星期日','☀︎',14,22],['星期一','☁︎',15,21]];
  $('wea').innerHTML = `<div class="wx"><div class="wxw">${sun ? '剛剛更新' : '⚠︎ 無法更新・上次更新 12/12 下午11:40'}</div>
    <div class="wxc"><small>我的位置</small><b>溪洲</b><div class="wxt">17°</div><div>${sun ? '日出' : '多雲'}</div><div>最高 20° 最低 15°</div></div>
    <div class="wxcard"><div class="wxn">${sun ? '雨停了。今天會是晴天。' : '預計多雲天氣將持續至凌晨 2 時左右，隨後可能下雨。'}</div><div class="wxh">${hrs.map(h => `<span><small>${h[0]}</small><i>${h[1]}</i><b>${h[2]}°</b></span>`).join('')}</div></div>
    <div class="wxcard"><div class="wxn">📅 10 日天氣預報</div>${days.map(d => `<div class="wxd"><span>${d[0]}</span><i>${d[1]}</i><small>${d[2]}°</small><span class="wbar"><em style="left:${(d[2]-12)*8}%;right:${(24-d[3])*8}%"></em></span><b>${d[3]}°</b></div>`).join('')}</div></div>`;
}

/* ---------- 設定（照 iOS） ---------- */
const SETG = [
  [['#ff9500','✈︎','飛航模式','tg'],['#007aff','ᯤ','Wi‑Fi','未連線'],['#007aff','ᛒ','藍牙','開啟'],['#34c759','▮','行動服務','無 SIM 卡'],['#34c759','⌁','電池','']],
  [['#ff3b30','◉','通知',''],['#ff2d55','♪','聲音與觸覺回饋',''],['#5856d6','☾','專注模式',''],['#5856d6','⌛︎','螢幕使用時間','']],
  [['#8e8e93','⚙︎','一般',''],['#8e8e93','◐','控制中心',''],['#007aff','◷','日期與時間',''],['#007aff','☀︎','螢幕顯示與亮度',''],['#5856d6','▦','主畫面與 App 資料庫',''],['#32ade6','❀','背景圖片','']],
  [['#34c759','☺︎','面容 ID 與密碼',''],['#007aff','✋︎','隱私權與安全性','']]
];
const DEV = /^(localhost|127\.|192\.168\.)/.test(location.hostname); // 跳關只在本機出現
function renderSettings() {
  const row = r => `<div class="srow"${r[2] === '日期與時間' ? ' id="setdt"' : ''}><span class="sic" style="background:${r[0]}">${r[1]}</span><span class="st">${r[2]}</span>${r[3] === 'tg' ? '<span class="tg"></span>' : `<span class="sv">${r[2] === '電池' ? bat + '%' : r[3]}</span>${IS.chev}`}</div>`;
  $('settings').innerHTML = `<div class="hd">設定</div>${searchI()}<div class="body grp">
    <div class="card"><div class="srow prof"><span class="av big">${iniAv('語')}</span><span class="st"><b>陳語晴</b><small>帳號、雲端、媒體與購買項目</small></span>${IS.chev}</div></div>
    ${SETG.map(g => `<div class="card">${g.map(row).join('')}</div>`).join('')}
    ${DEV ? `<div class="gh">試玩（開發用）</div>
    <div class="card"><button class="srow" data-j="1"><span class="st">跳到第 2 關：她最後去了哪</span>${IS.chev}</button><button class="srow" data-j="2"><span class="st">跳到第 3 關：第一首籤詩</span>${IS.chev}</button><button class="srow" id="reset"><span class="st" style="color:#ff3b30">重新開始</span></button></div>` : ''}
    <div class="gf">語晴的手機・iOS 風格模擬</div></div>`;
  $('settings').querySelectorAll('[data-j]').forEach(b => b.onclick = () => { S.stage = +b.dataset.j; save(); banner(IC.set, '試玩跳關', '已跳到第 ' + (S.stage + 1) + ' 關', null); renderHome(); go('home'); });
  if (DEV) $('reset').onclick = () => { try { localStorage.removeItem(KEY); localStorage.removeItem('picked-room-v1'); sessionStorage.clear(); } catch(e) {} (IN_ROOM ? top : window).location.reload(); };
  const tg = $('settings').querySelector('.tg'); tg.onclick = () => tg.classList.toggle('on');
  $('setdt').onclick = renderTime;
}
// 設定 → 日期與時間。到溪邊後手機一直停在 4:44；把車票給她之後改成 4:45，車就來了。其他時間、其他時候改都會自己跳回去
let autoT = true;
function renderTime() {
  let [h, m] = nowHM().split(':').map(Number);
  const canSet = () => IN_ROOM && (roomR().f || {}).bank && !(roomR().f || {}).dawn;
  $('settings').innerHTML = `<div class="hd sm"><button class="back" id="dtb">‹ 設定</button><span>日期與時間</span><span class="r"></span></div><div class="body grp">
    <div class="card"><div class="srow"><span class="st">24 小時制</span><span class="sv">開啟</span></div><button class="srow" id="dta"><span class="st">自動設定</span><span class="tg${autoT ? ' on' : ''}"></span></button></div>
    <div class="card dtc${autoT ? ' off' : ''}"><div class="srow"><span class="st">時間</span><span class="sv" id="dtv"></span></div>
      <div class="dtw">${[['h', '時', 60], ['m', '分', 1]].map(([k, n]) => `<div><button data-t="${k}" data-d="1" aria-label="${n}往前">▲</button><b id="dt${k}"></b><button data-t="${k}" data-d="-1" aria-label="${n}往後">▼</button></div>`).join('<i>:</i>')}</div></div>
    <div class="gf" id="dtn"></div></div>`;
  const draw = () => { $('dth').textContent = pad2(h); $('dtm').textContent = pad2(m); $('dtv').textContent = pad2(h) + ':' + pad2(m); }, note = t => { $('dtn').textContent = t; };
  draw(); $('dtb').onclick = renderSettings; let bk = null, busy = false;
  $('dta').onclick = () => { if (busy) return; if (!canSet()) return note('目前無法更改。'); autoT = !autoT; renderTime(); };
  $('settings').querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    if (autoT || busy) return; if (b.dataset.t === 'h') h = (h + +b.dataset.d + 24) % 24; else m = (m + +b.dataset.d + 60) % 60;
    note(''); draw(); clearTimeout(bk);
    bk = setTimeout(() => { // 停手才算數，不然一路按過去會誤觸
      if ((roomR().f || {}).gave && h === 4 && m === 45) { busy = true; S.read.t45 = 1; save(); tick(); banner(IC.cal, '行事曆', '去台北，現在', null); setTimeout(() => toRoom({a:'time45'}), 2600); return; }
      if (h === 4 && m === 44) return; h = 4; m = 44; draw(); note('時間自己跳回 04:44。');
    }, 1300);
  });
}

/* ---------- 通知橫幅 ---------- */
let bt;
let lastFn = null;
function banner(icon, title, msg, fn) {
  if (fn) lastFn = fn;
  const b = $('ban');
  b.innerHTML = `<span class="bi">${icon}</span><span class="bt"><small>現在</small><b>${esc(title)}</b>${esc(msg)}</span>`;
  b.classList.add('on'); if (IN_ROOM) toRoom({a:'notify', t: title, m: msg});
  b.onclick = () => { b.classList.remove('on'); if (fn) { const v = $('view'); if (v) v.remove(); fn(); } };
  clearTimeout(bt); bt = setTimeout(() => b.classList.remove('on'), 5000);
}

/* ---------- 第一段完成 ---------- */
function act1Done() {
  if (IN_ROOM) return;
  const d = document.createElement('div'); d.className = 'done';
  d.innerHTML = `<h2>第一段完成</h2><p>你打開了她藏起來的照片。<br>每一張的背景裡，都有同一個人。<br>而且一張比一張近。</p><p style="color:#888;font-size:13px">第二段製作中</p><button class="btn" id="dok">繼續看照片</button>`;
  $('ph').appendChild(d); $('dok').onclick = () => d.remove();
}

/* ---------- 開場：手機自己響起來（不放說明文字） ---------- */
function introCall() {
  const c = document.createElement('div'); c.className = 'call'; c.id = 'call';
  c.innerHTML = `<div class="cl-top"><small>LINE 語音通話</small><span class="cl-av"><img src="img/av_mom.jpg" alt=""></span><b>媽媽</b><small id="clst">來電中…</small></div>
    <div class="cl-btns"><button id="cldec"><i class="r">✕</i>拒絕</button><button id="clacc"><i class="g">✆</i>接聽</button></div>`;
  $('ph').appendChild(c); $('ph').classList.add('ring');
  try { navigator.vibrate && navigator.vibrate([500, 400, 500, 400, 500, 400, 500]); } catch(e) {}
  let ended = false;
  const end = (txt) => {
    if (ended) return; ended = true; $('ph').classList.remove('ring');
    $('clst').textContent = txt; c.classList.add('end');
    setTimeout(() => {
      c.remove(); S.read.intro = 1;
      const mom = CHATS.find(t => t.id === 'mom'), d = new Date(), hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
      ensureToday(mom); pushMsg('chat', mom, ['l', '晴晴 接電話 拜託', hm]); mom.unread = 1; UNREAD.mom = (UNREAD.mom || 0) + 1;
      save(); renderLockNts();
      setTimeout(() => banner(IC.chat, 'LINE', '媽媽：晴晴 接電話 拜託', null), 900);
    }, 1200);
  };
  const tmo = setTimeout(() => end('未接來電'), 9000);
  $('cldec').onclick = () => { clearTimeout(tmo); end('通話已結束'); };
  $('clacc').onclick = () => { clearTimeout(tmo); $('clst').textContent = '連線中…'; setTimeout(() => end('通話失敗：網路連線不穩定'), 1800); };
}

/* ---------- 卡關提示：卡太久，手機自然收到一則訊息推一下 ---------- */
// ask＝對方還以為是語晴本人；known＝對方已經知道是陌生人撿到；對方不跟你聊了就改用系統通知
const NUDGE = {
  0: [{at: 120, who: 'yun', ask: '語晴～小饅頭生日那天的蛋糕照片傳我啦 🎂'}],
  1: [{at: 180, who: 'kai', ask: '語晴 你那天傳給我的那張廟的照片是哪裡？', known: '欸 撿到手機的 你看過她相簿裡 12/12 半夜那張了嗎？那是她傳給我的最後一張照片', sys: ['pho', '相簿', '回憶：12月12日 深夜', 'photos']},
      {at: 360, who: 'mom', ask: '晴晴 你那天打給我說在廟裡 是哪一間廟？', known: '你還在嗎 她最後一次打給我 說她在一間廟裡 照片上應該看得到地點', sys: ['map', '地圖', '12月12日的時間軸，有 1 個地點沒有顯示', 'map']}],
  2: [{at: 180, who: 'kai', ask: '語晴 你上次說抽到的籤很怪 是寫什麼', known: '她那晚有去求籤 求籤 App 裡應該還有紀錄', sys: ['tem', '求籤', '紀錄裡有 1 則籤詩還沒看', 'temple']},
      {at: 360, who: 'mom', ask: '晴晴 阿嬤說你上次求的籤 每一句開頭都是數字 很少見', known: '她阿嬤說 她求的那支籤每一句開頭都是數字 很少見', sys: ['tem', '求籤', '籤詩小提示：留意每一句的第一個字', 'temple']}]
};
function knows(p) {
  const c = S.conv['chat:' + p], th = CHATS.find(t => t.id === p);
  if (c && c.done) return 'done';
  return (c && c.n > 0) || th.msgs.some(m => m[5]) ? 'known' : 'ask';
}
function nudge(h) {
  const k = knows(h.who);
  if (k === 'done') { banner(IC[h.sys[0]], h.sys[1], h.sys[2], () => { if (h.sys[3] === 'temple') ttab = 'mine'; open(h.sys[3]); }); return; }
  const th = CHATS.find(t => t.id === h.who), text = k === 'known' ? h.known : h.ask;
  const d = new Date(), hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  ensureToday(th); const m = ['l', text, hm]; pushMsg('chat', th, m);
  if (ct === th && cur === 'chatl') { addMsg(m, th); return; }
  th.unread = 1; UNREAD[th.id] = (UNREAD[th.id] || 0) + 1;
  banner(IC.chat, 'LINE', th.n + '：' + text, S.stage >= 1 ? () => { renderList('chat'); openChat('chat', th.id); } : null);
  if (cur === 'home') renderHome(); if (cur === 'chatapp') renderList('chat'); if (cur === 'lock') renderLockNts();
}
setInterval(() => {
  if (document.hidden || !S.read.intro || $('view') && false) return;
  const st = S.stage, list = NUDGE[st]; if (!list) return;
  S.idle = S.idle || {}; S.idle[st] = (S.idle[st] || 0) + 5;
  list.forEach((h, i) => { const id = 'nudge:' + st + ':' + i; if (!S.read[id] && S.idle[st] >= h.at) { S.read[id] = 1; nudge(h); } });
  save();
}, 5000);

/* ---------- 開始 ---------- */
// 把存下來的聊天紀錄接回去
Object.entries(S.hist).forEach(([k, arr]) => { const [src, id] = k.split(':'); const th = listOf(src).find(t => t.id === id); if (th) arr.forEach(m => th.msgs.push(m)); });
if (S.stage === 0 && !S.read.intro && !IN_ROOM) setTimeout(introCall, 1200);
// 同一步卡了 200 秒：求籤 App 跳一次通知，每一步各一次（手機解鎖後都有）
if (IN_ROOM) setInterval(() => {
  if (document.hidden || S.stage < 1 || cur === 'temple' || (roomR().f || {}).done) return;
  const k = hintKey(); if (k === 'wip' || S.read['tip:' + k]) return; S.stuck = S.stuck && S.stuck.k === k ? S.stuck : {k, t: 0}; S.stuck.t += 5;
  if (S.stuck.t >= 200) { S.read['tip:' + k] = 1; banner(IC.tem, '求籤', '有事想不通，可以求一支籤', () => { ttab = 'draw'; open('temple'); }); }
  save();
}, 5000);

/* ---------- 密室模式：控制中心（點右上角狀態列）＋鎖屏手電筒、相機 ---------- */
if (IN_ROOM) {
  document.body.classList.add('inroom');
  const cc = document.createElement('div'); cc.className = 'cc'; cc.id = 'cc';
  cc.innerHTML = `<div class="ccg"><div class="cct" id="cct"><i>🔦</i><small>手電筒</small></div><div class="cct" id="ccc"><i>📷</i><small>相機</small></div><div class="cct off"><i>✈︎</i><small>飛航模式</small></div><div class="cct off"><i>ᯤ</i><small>Wi‑Fi</small></div></div><div class="ccx">點一下空白處關閉</div>`;
  $('ph').appendChild(cc);
  let torch = false;
  const setT = on => { torch = on; $('cct').classList.toggle('on', on); document.querySelector('.lkbtn.l').classList.toggle('on', on); };
  const tog = () => { setT(!torch); toRoom({a:'torch', on: torch}); };
  torchTog = tog;
  document.addEventListener('click', e => { if (!cc.classList.contains('show') && e.clientY < 44 && e.clientX > $('ph').clientWidth * 0.55) { e.stopPropagation(); e.preventDefault(); cc.classList.add('show'); } }, true);
  cc.onclick = e => { if (e.target === cc || e.target.classList.contains('ccx')) cc.classList.remove('show'); };
  $('cct').onclick = () => { tog(); cc.classList.remove('show'); };
  $('ccc').onclick = () => { cc.classList.remove('show'); toRoom({a:'cam'}); };
  document.querySelector('.lkbtn.l').onclick = tog;
  document.querySelector('.lkbtn.r').onclick = () => toRoom({a:'cam'});
  addEventListener('message', e => {
    const m = e.data; if (!m || !m.pp) return;
    if (m.a === 'torch') setT(m.on);
    if (m.a === 'power') powerOn();
    if (m.a === 'shot' && !PHOTOS.includes(RULESHOT)) PHOTOS.push(RULESHOT);
    if (m.a === 'tell') push(m.k);
    if (m.a === 'openlast' && lastFn) lastFn(); // 有紅點時拿起手機，直接開到那一則
    if (m.a === 'vm') { S.vm = 1; save(); banner(IC.phn, '電話', '語音信箱：1 則新留言', () => { ptabP = 'vm'; open('phone'); }); if (cur === 'home') renderHome(); }
    if (m.a === 'yian2') yianEnd();
    if (m.a === 'yian') {
      yianMsg();
    }
  });
}
// 照片載完才有高度，再捲到底一次，最後一則才不會被擋
document.addEventListener('load', e => { const c = $('chat'); if (c && c.contains(e.target)) c.scrollTop = 1e6; }, true);
// 聊天裡的照片：點一下全螢幕看，再點一下關掉
document.addEventListener('click', e => {
  const i = e.target.closest('.mpic img'); if (!i) return;
  const v = document.createElement('div'); v.className = 'pview'; v.innerHTML = `<img src="${i.src}" alt="">`;
  v.onclick = () => v.remove(); (document.querySelector('.phone') || document.body).appendChild(v);
});
// 怡安：叫「正雄」，說要幫你開門，只要你回一個「好」
function yianPush(text) {
  const th = CHATS.find(t => t.id === 'yian'), d = new Date(), hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  const pic = text.startsWith('PIC:'); if (pic) text = text.slice(4);
  ensureToday(th, 'chat'); const m = [pic ? 'lp' : 'l', text, hm]; pushMsg('chat', th, m); if (pic) text = '傳送了照片';
  if (ct === th && cur === 'chatl') { addMsg(m, th); return; }
  th.unread = 1; UNREAD.yian = (UNREAD.yian || 0) + 1; save();
  banner(IC.chat, 'LINE', '怡安：' + text, () => { renderList('chat'); openChat('chat', 'yian'); });
  if (cur === 'home') renderHome(); if (cur === 'chatapp') renderList('chat');
}
function yianMsg() {
  const th = CHATS.find(t => t.id === 'yian'); if (th.msgs.length) return;
  const L = ['正雄', '你被關在房間裡對不對', '我在外面 我幫你開門', 'PIC:yian_door.jpg', '你只要回我一個「好」'];
  L.forEach((t, k) => setTimeout(() => { yianPush(t); if (k === L.length - 1) toRoom({a:'ysent'}); }, k * 3500));
}
// 收到一則訊息：已經有同一句就不重複
const put = (src, list, id, text, quote) => {
  const th = list.find(t => t.id === id), m = ['l', text, nowHM()]; if (quote) m[6] = quote; // 引用語晴以前傳的那句
  if (th.msgs.some(x => x[1] === text)) return;
  ensureToday(th, src); pushMsg(src, th, m);
  if (ct === th && (cur === 'chatl' || cur === 'chatv')) { addMsg(m, th); return; }
  th.unread = 1; UNREAD[id] = (UNREAD[id] || 0) + 1;
  banner(src === 'sms' ? IC.msg : IC.chat, src === 'sms' ? th.n : 'LINE', (src === 'sms' ? '' : th.n + '：') + text, () => { renderList(src); openChat(src, id); });
  if (cur === 'home') renderHome();
};
// 溪邊：每做完一步，換一個 app 跳通知（康寶：不要一直用簡訊）。只給事實或畫面，不能叫玩家做什麼
const openPhoto = p => { ptab = 'lib'; renderPhotos(); go('photos'); viewer(PHOTOS, PHOTOS.indexOf(p)); };
const addPhoto = p => { if (!PHOTOS.includes(p)) PHOTOS.push(p); if (cur === 'photos' && !$('view')) renderPhotos(); };
const addTrip = () => { EVENTS[13] = [['去台北　第一班車', '上午4:45', '#8c1a1d']]; };
const PUSH = {
  bank: () => { addPhoto(RSHOT.yu); banner(IC.pho, '相簿', '你有一則新回憶：石橋', () => openPhoto(RSHOT.yu)); },
  seen: () => { addPhoto(RSHOT.seen); banner(IC.pho, '相簿', '新增了 1 張照片', () => openPhoto(RSHOT.seen)); },
  other: () => put('chat', CHATS, 'yun', '這個後來還有嗎', '叮叮　叮　叮叮叮'),
  rung: () => banner(IC.phn, '電話', '未顯示號碼 來電中…', xlCall),
  gave: () => { addTrip(); banner(IC.cal, '行事曆', '去台北，1 分鐘後', () => { calSel = 13; open('cal'); }); },
  dawn: () => banner(IC.wea, '天氣', '溪洲：日出，雨停了', () => open('wea'))
};
function push(k) { S.read['p:' + k] = 1; save(); PUSH[k](); }
// 她打來：接起來只有一句
function xlCall() {
  if ($('call')) return;
  const c = document.createElement('div'); c.className = 'call'; c.id = 'call';
  c.innerHTML = `<div class="cl-top"><small>行動電話</small><span class="cl-av" style="background:#2a2a2e"></span><b>未顯示號碼</b><small id="clst">來電中…</small></div>
    <div class="cl-btns"><button id="cldec"><i class="r">✕</i>拒絕</button><button id="clacc"><i class="g">✆</i>接聽</button></div>`;
  $('ph').appendChild(c); $('ph').classList.add('ring');
  const end = t => { $('ph').classList.remove('ring'); $('clst').textContent = t; c.classList.add('end'); setTimeout(() => c.remove(), 1200); };
  $('cldec').onclick = () => end('通話已結束');
  $('clacc').onclick = () => { $('ph').classList.remove('ring'); c.classList.add('end'); $('clst').textContent = '00:01'; toRoom({a:'line'}); setTimeout(() => { $('clst').className = 'say'; $('clst').textContent = '「……正雄？」'; }, 1500); setTimeout(() => { $('clst').textContent = '「我還在橋上。」'; }, 4000); setTimeout(() => { $('clst').className = ''; end('通話已結束'); }, 7000); };
}
// 重新整理：之前加進手機的東西要還在，還沒跳的那一則補跳
if (IN_ROOM) { const f = roomR().f || {}; if (f.gave) addTrip(); if (!TL[S.tl]) S.tl = '12/12';
  setTimeout(() => { const f = roomR().f || {}, k = f.done ? null : f.dawn ? 'dawn' : f.gave ? 'gave' : f.rung ? (f.told ? null : 'rung') : f.seen ? null : f.bank ? 'bank' : null; if (k && !S.read['p:' + k]) push(k); }, 6000); }
// 門外那一關過了：她傳的訊息全部收回
function yianEnd() {
  const th = CHATS.find(t => t.id === 'yian');
  if (th.msgs.some(m => m[0] === 'sys')) return;
  setTimeout(() => {
    const rc = m => m[0] === 'l' || m[0] === 'lp' ? ['sys', '怡安已收回訊息'] : m;
    th.msgs = th.msgs.map(rc); S.hist['chat:yian'] = (S.hist['chat:yian'] || []).map(rc); save();
    if (ct === th && cur === 'chatl') openChat('chat', 'yian'); else if (cur === 'chatapp') renderList('chat');
    toRoom({a:'yend'});
  }, 600);
}
// 已解鎖過：重新整理直接回到上次的畫面，不用再滑一次、輸一次密碼
if (S.stage >= 1) {
  let last = 'home'; try { last = sessionStorage.getItem('pp-last') || 'home'; } catch(e) {}
  unlocked();
  if (last.startsWith('c:')) { const [, src, id] = last.split(':'); if (listOf(src).some(t => t.id === id)) { renderList(src); openChat(src, id); } }
  else if (last !== 'home') { try { open(last); } catch(e) { go('home'); } }
}
})();
