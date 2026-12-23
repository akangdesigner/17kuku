const C = ['#ff6f5e', '#5cd6b4', '#ffd23f', '#8c6cf0', '#b23344', '#45aef0', '#ff9f43'], I = '#2a2025';
// 前 5 款是真的，後面是假資料：名稱、類別、一句介紹、怎麼玩、圖
const G = [
  ['陪逛模擬器', '反應', '陪她逛到打烊就算贏。', ['跟著她走，別走丟', '她回頭時按住假笑', '怒氣滿了會吵架'], 'shopping', 2],
  ['冒牌信箱', '解謎', '有人盜用你的帳號栽贓你。', ['打開信箱讀信', '找出說法對不起來的地方', '指出盜帳號的人'], 'mail1', 0],
  ['內鬼信箱', '解謎', '離職同事的信箱不太對勁。', ['翻她留下的信', '照信裡的線索作答', '一共 15 題'], 'mail2', 1],
  ['夜影傭兵團', '動腦', '帶一隊傭兵，一格一格打過去。', ['編好你的隊伍', '走位、出牌', '建議用電腦玩'], 'nightshade', 3],
  ['撿到的手機', '解謎', '枕頭旁有一支不是你的手機。', ['還在製作中'], 'phone', 4, 1],
  ...[['搶停車位', '反應'], ['老闆在後面', '反應'], ['垃圾車來了', '反應'], ['排隊買雞排', '反應'], ['電梯快關門', '反應'], ['誰偷吃布丁', '解謎'], ['消失的室友', '解謎'], ['密碼忘光光', '解謎'], ['加班到天亮', '動腦'], ['疊到倒為止', '動腦'], ['湊滿免運', '動腦'], ['群組已讀', '動腦'], ['半夜的超商', '恐怖'], ['樓上的腳步聲', '恐怖'], ['最後一班車', '恐怖']]
    .map(([n, k], i) => [n, k, '假資料，這裡放一句介紹。', ['第一步怎麼做', '第二步怎麼做', '怎樣算贏'], '', (i * 3 + 5) % 7])
].map(([n, k, d, how, img, c, soon], i) => ({ i, n, k, d, how, img, c: C[c], soon, dark: ['#8c6cf0', '#b23344'].includes(C[c]) }));
const $ = s => document.querySelector(s), list = $('#list'), info = $('#info');
let view = location.hash.slice(1) || 'street', cur = 0, page = 0; const PER = 8;
const pic = g => g.img ? `<img src="/img/${g.img}.jpg" alt="${g.n}畫面">` : `<span class="fake" style="--c:${g.c}">${g.n[0]}</span>`;
const lab = g => `data-i="${g.i}" class="it${g.i === cur ? ' on' : ''}${g.dark ? ' dark' : ''}" style="--c:${g.c}" aria-label="${g.n}"`;
const detail = (g, go) => `<div class="pic">${pic(g)}</div><div class="tx"><h2>${g.n}</h2><p>${g.d}</p><h3>怎麼玩</h3><ol>${g.how.map(h => `<li>${h}</li>`).join('')}</ol><button class="go"${g.soon ? ' disabled' : ''}>${g.soon ? '製作中' : go}</button></div>`;
const roof = [ // 五種屋頂輪流用
  c => `<path d="M8 230V88a72 72 0 0 1 144 0v142Z" fill="${c}"/>`,
  c => `<path d="M12 56h136v174H12Z" fill="${c}"/><path d="M4 40h152v18H4Z" fill="#fff"/>`,
  c => `<path d="M12 60V34h22v14h24V34h44v14h24V34h22v196H12Z" fill="${c}"/>`,
  c => `<path d="M14 84h132v146H14Z" fill="${c}"/><path d="M2 88 80 26l78 62Z" fill="#5b3a48"/>`,
  c => `<path d="M12 66h136v164H12Z" fill="${c}"/><path d="M12 66q17-34 34 0 17-34 34 0 17-34 34 0 17-34 34 0" fill="#fff"/>`];
const shop = g => { const f = g.n.length > 5 ? 19 : 23; return `<button ${lab(g)}><svg viewBox="0 0 160 232"><g stroke="${I}" stroke-width="5" stroke-linejoin="round">${roof[g.i % 5](g.c)}<rect x="17" y="90" width="126" height="38" rx="6" fill="#fff"/><rect x="26" y="138" width="108" height="72" fill="${g.c}"/>${g.img ? `<image href="/img/${g.img}.jpg" x="26" y="138" width="108" height="72" preserveAspectRatio="xMidYMid slice"/><rect x="26" y="138" width="108" height="72" fill="none"/>` : ''}</g>${g.img ? '' : `<text x="80" y="191" font-size="46" fill="#fff" stroke="${I}" stroke-width="7" paint-order="stroke">${g.n[0]}</text>`}<text x="80" y="${109 + f * .36}" font-size="${f}" fill="${I}">${g.n}</text>${g.soon ? `<g transform="rotate(-6 80 176)"><path d="M14 162h132v26H14Z" fill="#ffd23f" stroke="${I}" stroke-width="4"/><text x="80" y="182" font-size="18" fill="${I}">製作中</text></g>` : ''}</svg></button>`; };
const views = {
  street() {
    const n = Math.ceil((G.length + 1) / PER), names = '一二三四五六七八九';
    list.innerHTML = `<div class="row">${G.slice(page * PER, page * PER + PER).map(shop).join('')}${page === n - 1 ? '<a class="lot" href="#street">這塊地<br>留給你</a>' : ''}</div><div class="sea">${Array.from({ length: n }, (_, p) => `<button data-p="${p}"${p === page ? ' class="on"' : ''}>哭哭${names[p]}街</button>`).join('')}</div>`;
    info.innerHTML = detail(G[cur], '進店開始玩');
  },
  shelf() {
    info.innerHTML = '';
    const card = g => g.i === cur ? `<div class="open" style="--c:${g.c}">${detail(g, '插卡，開始玩')}</div>` : `<button ${lab(g)}><i>${pic(g)}</i><b>${g.n}</b></button>`;
    list.innerHTML = `<div class="sh">${G.slice(0, 10).map(card).join('')}</div><div class="sh">${G.slice(10).map(card).join('')}<a class="slot" href="#shelf">下一片放這裡</a></div>`;
  },
  menu() {
    const ks = [...new Set(G.map(g => g.k))];
    list.innerHTML = ks.map(k => `<div class="cat"><h3>${k}類</h3>${G.filter(g => g.k === k).map(g => `<button ${lab(g)}><i></i><b>${g.n}</b><em>${g.soon ? '製作中' : '0 元'}</em></button>`).join('')}</div>`).join('') + '<a class="own" href="#menu">自己帶料來也可以：投稿你的遊戲</a>';
    info.innerHTML = detail(G[cur], '開始玩');
  }
};
function draw() { document.body.className = view; document.querySelectorAll('#sw button').forEach(b => b.classList.toggle('on', b.dataset.v === view)); views[view](); }
function pick(i) { cur = i; page = Math.floor(i / PER); draw(); }
document.onclick = e => {
  const v = e.target.closest('[data-v]'), i = e.target.closest('[data-i]'), p = e.target.closest('[data-p]');
  if (v) { view = v.dataset.v; history.replaceState(0, '', '#' + view); draw(); }
  else if (i) pick(+i.dataset.i);
  else if (p) { page = +p.dataset.p; draw(); }
  else if (e.target.id === 'lucky') { let n; do n = Math.floor(Math.random() * G.length); while (n === cur || G[n].soon); pick(n); }
  else if (e.target.closest('a')) e.preventDefault();
};
if (!views[view]) view = 'street'; draw();
