/* 片頭、片尾：民俗剪紙。每秒 12 格、每格手抖一點點，像有人在推紙片。素材在 img/paper（tools/paper.cjs 產生） */
const Paper = (() => {
  const SET = {intro: ['night', 'grass', 'bridge', 'phone', 'stem', 'hdwalk', 'hdput', 'hdback'], outro: ['night', 'grass', 'dawn', 'bridge', 'bride', 'man', 'bus', 'stem', 'hold'], slip: ['door', 'hold'], dawn: ['door'], found: ['road', 'stoop', 'lamp', 'phone', 'hand', 'grass'], recall: ['phone', 'hold'], wake: ['dawn', 'night', 'bridge', 'grass', 'yulie', 'yusit', 'yutalk', 'yuput', 'yuturn', 'granny', 'bride', 'phone', 'stoop', 'stem'], sister: ['road', 'bride', 'pov', 'block', 'sister', 'granny']}, I = {}, P = {};
  const load = k => Promise.all(SET[k || 'intro'].map(n => P[n] = P[n] || new Promise((ok, no) => { const i = I[n] = new Image(); let c = 0; i.onload = ok; i.onerror = () => c++ < 3 ? setTimeout(() => { i.src = `img/paper/${n}.webp?r=${c}`; }, 300 * c) : (delete P[n], no()); i.src = `img/paper/${n}.webp`; })));
  const cl = v => Math.max(0, Math.min(1, v)), at = (t, a, b) => cl((t - a) / (b - a));
  const out = k => 1 - Math.pow(1 - k, 3), io = k => k * k * (3 - 2 * k);
  const back = k => k <= 0 ? 0 : 1 + 2.1 * Math.pow(k - 1, 3) + 1.1 * Math.pow(k - 1, 2); // 推過頭一點再回來
  const rnd = n => { const s = Math.sin(n * 91.7) * 43758.5; return s - Math.floor(s) - .5; };
  const LEN = {intro: 21, outro: 19.6, sister: 18.6, slip: 15, dawn: 8.4, found: 13.2, recall: 14.6, wake: 36.4};
  const DIM = {}; // 壓暗的新娘：只看得出是一個蓋紅布的人
  const SIL = {}; function sil(k, col = 'rgba(158,138,126,.86)') { const n = k + col; if (SIL[n]) return SIL[n]; const i = I[k], c = SIL[n] = document.createElement('canvas'), x = c.getContext('2d'); c.width = i.width; c.height = i.height; x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; } // 沒有臉的淡灰影子
  function dim(a) { if (DIM[a]) return DIM[a]; const c = DIM[a] = document.createElement('canvas'), i = I.bride; c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(0, 0, 0, i.height); g.addColorStop(0, `rgba(12,2,4,${a})`); g.addColorStop(1, `rgba(12,2,4,${a + .38})`); x.fillStyle = g; x.fillRect(0, 0, i.width, i.height); return c; }
  // 一張紙：底部中心位置、寬、轉角、影子、橫向縮放（負的＝翻面）
  function piece(x, im, cx, by, w, rot, sh, sx) {
    const h = w * im.height / im.width; x.save(); x.translate(cx, by); x.rotate(rot); x.scale(sx || 1, 1);
    x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = sh * 1.6; x.shadowOffsetX = sh * .5; x.shadowOffsetY = sh; x.drawImage(im, -w / 2, -h, w, h); x.restore();
  }
  function cover(x, im, W, H, z, dx, dy) { const k = Math.max(W / im.width, H / im.height) * z, w = im.width * k, h = im.height * k; x.drawImage(im, W / 2 - w / 2 + dx, H - h + dy, w, h); }
  function grass(x, W, H, t, j, up, px) {
    const gz = Math.max(W / 1344, H / 756) * 1.16; x.save(); x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = 14 * px; x.shadowOffsetY = -3 * px;
    x.translate(W / 2, H); x.rotate(j(7, .004) + Math.sin(t * 1.7) * .004); x.drawImage(I.grass, -672 * gz, -406 * gz + (1 - up) * 440 * gz, 1344 * gz, 436 * gz); x.restore();
  }
  function dark(x, W, H, a) { const g = x.createRadialGradient(W / 2, H * .52, Math.min(W, H) * .25, W / 2, H * .52, Math.hypot(W, H) * .58); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, H); }

  // 字幕：每段動畫自己一張表 [開始, 結束, 字]
  const TELL = {
    intro: [[7.6, 9.8, '「拜託……趕快有人來撿。」'], [11.8, 13.1, '「對不起喔。」']],
    sister: [[.3, 2.4, '那天晚上，正雄騎車去接秀蓮。'], [2.7, 4.7, '「秀蓮在橋上等我。」'], [5.8, 8, '「回去。不准過橋。」'], [8.7, 11.2, '「是我叫他們來的。不要再來找我妹妹。」'], [11.6, 13.7, '「秀蓮！我有來！」'], [16, 99, '這個姊姊，就是語晴的阿嬤。']],
    slip: [[.4, 2.6, '我把泡過水的信，塞進門縫底下。'], [3.7, 5.6, '信塞到一半，被外面的人拿走了。'], [6, 8.2, '她站在門外，把信看完。'], [8.6, 11.2, '「原來那天晚上，他有來找我。」'], [12.4, 14.6, '門鎖自己打開了。']],
    found: [[.5, 2.7, '我昨天走溪邊那條路回家，'], [3.2, 5.4, '看到地上有一支手機。'], [9.4, 11.2, '等一下，這個背影是我吧？'], [11.4, 99, '所以手機是我撿的。']],
    recall: [[.4, 3.1, '「你怎麼沒有來」，跟鏡子上的字一樣。'], [3.6, 6.6, '手機一直震，她在收回訊息。'], [10.6, 99, '收完最後一則，時鐘停了。']],
    wake: [[2.7, 5.4, '「是你撿到我的手機嗎？」'], [6.3, 8.9, '「我阿嬤說，我們家被詛咒了。」'], [9.5, 12.6, '「陳家的女生只要交了男朋友，就會出事。」'], [13.2, 15.8, '「她叫我把紅花跟手機放在橋下。」'], [16.2, 19, '「有人撿走，詛咒就會轉到那個人身上。」'], [19.7, 21.9, '「我放好手機，一回頭就看到她。」'], [22.1, 24, '「然後我就昏過去了。」'], [24.6, 27.1, '「對不起……可是我真的好害怕。」'], [27.3, 30.4, '我說：「沒事了……她的怨念已經消除了。」'], [33, 99, '「喂，媽……我現在回去。」']],
    dawn: [[1.9, 4, '時間終於走到四點四十五分。'], [5, 8.2, '遠遠傳來客運的喇叭聲，天亮了。']],
    outro: [[.4, 2.8, '秀蓮在這座橋上，等了正雄五十八年。'], [3.1, 5.6, '其實那天晚上，正雄有來找她。'], [5.9, 8.3, '我們解開了當年的誤會。'], [8.6, 12, '她搭上那班客運，執念也終於放下了。'], [14, 16.4, '阿公從來沒跟我們講過這件事。'], [16.7, 99, '這張車票，我會一直留著。']]
  };
  function tell(x, W, H, t, L) { const cx = W / 2;
    const l = L.find(l => t >= l[0] && t < l[1]);
    if (l) { const fs = Math.min(W * .049, H * .048), a = Math.min(at(t, l[0], l[0] + .3), 1 - at(t, l[1] - .25, l[1])), y = H * (H > W ? .935 : .9); x.save(); x.globalAlpha = a; const g = x.createLinearGradient(0, y - fs * 2.4, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.4, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,.9)'); x.fillStyle = g; x.fillRect(0, y - fs * 2.4, W, H); x.font = `600 ${fs}px "Noto Serif TC","Songti TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#f1e6cf'; x.fillText(l[2], cx, y); x.restore(); }
  }
  // 躺在地上的手機和花：大小要照真的比例、手機要有厚度（康寶：壓扁變平板很假）
  function flat(x, X, Y, h, lit) { const w = h * I.phone.width / I.phone.height, d = Math.max(2, h * .07), one = (im, on) => { x.save(); x.scale(1, .5); x.rotate(-1.12); x.drawImage(im, -w / 2, -h / 2, w, h); if (on) { x.fillStyle = '#d3dcd8'; x.fillRect(-w * .39, -h * .365, w * .78, h * .73); } x.restore(); };
    if (lit) { const g = x.createRadialGradient(X, Y, 0, X, Y, h * 1.3); g.addColorStop(0, 'rgba(196,214,220,.45)'); g.addColorStop(1, 'rgba(150,180,200,0)'); x.fillStyle = g; x.fillRect(X - h * 2, Y - h * 2, h * 4, h * 4); }
    x.save(); x.translate(X, Y); x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(h * .02, d, h * .5, h * .19, -.05, 0, 7); x.fill(); for (let n = d; n > 0; n--) { x.save(); x.translate(0, n); one(sil('phone', 'rgba(74,10,12,.95)')); x.restore(); } one(I.phone, lit); x.restore(); }
  function rose(x, X, Y, w, px) { x.save(); x.translate(X, Y); x.scale(1, .6); x.rotate(1.25); piece(x, I.stem, 0, w * .5, w, 0, 4 * px); x.restore(); }
  /* 片頭：語晴丟手機那一晚，不露臉（康寶：不要 4:44、紅衣人忽遠忽近那種 AI 套路）。
     0 拿手電筒走到橋邊，一直回頭 → 5.4 蹲下放手機和紅花 → 10.2 走掉前停一下 → 手機亮「媽媽 來電中」→ 片名。
     不能拍到有人撿走：玩家醒來手機在枕頭旁邊，要到 found 才知道是自己撿的 */
  function intro(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, m = Math.min(W * 1.25, H), px = m / 700; x.fillStyle = '#060303'; x.fillRect(0, 0, W, H);
    const back = (z, y) => { cover(x, I.night, W, H, z, j(1, 1), j(2, 1)); x.fillStyle = 'rgba(8,3,3,.38)'; x.fillRect(0, 0, W, H); const u = Math.max(W * 1.2, H * 1.35); piece(x, I.bridge, cx + u * .16, H * y, u, j(6, .002), 10 * px); x.fillStyle = 'rgba(8,3,3,.3)'; x.fillRect(0, 0, W, H);
      x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 14 * px; const g = x.createLinearGradient(0, H * (y - .02), 0, H); g.addColorStop(0, '#3b3226'); g.addColorStop(.5, '#292118'); g.addColorStop(1, '#120d0a'); x.fillStyle = g; x.beginPath(); x.moveTo(-9, H * y); x.quadraticCurveTo(cx, H * (y - .05), W + 9, H * (y + .03)); x.lineTo(W + 9, H * 1.2); x.lineTo(-9, H * 1.2); x.fill(); x.restore(); };
    const beam = (X, Y, dx, dy, w, a) => { x.save(); x.globalCompositeOperation = 'lighter'; const g = x.createLinearGradient(X, Y, X + dx, Y + dy); g.addColorStop(0, `rgba(255,232,180,${.5 * a})`); g.addColorStop(1, `rgba(255,220,160,0)`); x.fillStyle = g; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + dx - w, Y + dy); x.lineTo(X + dx + w, Y + dy); x.fill(); x.translate(X + dx, Y + dy); x.scale(1, .28); const q = x.createRadialGradient(0, 0, 0, 0, 0, w * 1.5); q.addColorStop(0, `rgba(255,228,170,${.42 * a})`); q.addColorStop(1, 'rgba(255,220,160,0)'); x.fillStyle = q; x.fillRect(-w * 2, -w * 2, w * 4, w * 4); x.restore(); };
    if (t < 5.4) { // 走過來，回頭看有沒有人
      back(1.08, .74); const h = m * .6, w = h * I.hdwalk.width / I.hdwalk.height, go = at(t, .4, 2.7) * .72 + at(t, 4.2, 5.4) * .28, mv = (t > .4 && t < 2.7) || t > 4.2, look = t > 3 && t < 4 ? -1 : 1, fl = t > 2.9 && t < 4.1 ? Math.max(.05, Math.min(1, Math.abs(t - 3) / .1, Math.abs(t - 4) / .1)) : 1;
      const X = -w + (cx + w * .1 + w) * go, by = H * .9 - (mv ? Math.abs(Math.sin(t * 6.5)) * 9 * px : 0), a = .85 + j(5, .12); beam(X + look * fl * w * .4, by - h * .45, look * m * .34, h * .47, m * .13, a); piece(x, I.hdwalk, X, by, w, (mv ? Math.sin(t * 6.5) * .02 : 0) + j(3, .004), 9 * px, look * fl);
    } else if (t < 10.2) { // 蹲下來放手機和花
      back(1.3, .6); const h = m * .6, w = h * I.hdput.width / I.hdput.height, X = cx - (H > W ? W * .24 : m * .16), by = H * (H > W ? .82 : .76), a = .8 + j(5, .1), gx = X + w * .62; beam(X + w * .2, by - h * .3, w * .5, h * .3, m * .16, a * .7);
      if (t > 7) rose(x, gx + m * .1, by + m * .02, m * .075, px); if (t > 6.3) flat(x, gx + m * .01, by + m * .02, m * .13);
      piece(x, I.hdput, X + (t < 6.3 ? 0 : -at(t, 6.3, 7) * m * .02), by, w, Math.sin(t * 2.2) * .008 + (t > 7.4 ? j(4, .008) : j(4, .003)), 11 * px);
    } else if (t < 15.4) { // 走掉，中間停下來看一下
      back(1.14 + .004 * (t - 10.2), .64); const far = io(at(t, 10.5, 11.6)) * .4 + io(at(t, 13.3, 15.2)) * .6, mv = (t > 10.5 && t < 11.6) || (t > 13.3 && t < 15.2), h = m * (.62 - .46 * far), w = h * I.hdback.width / I.hdback.height, X = cx - m * .08 - Math.min(W * .2, m * .4) * far, by = H * (.82 - .15 * far) - (mv ? Math.abs(Math.sin(t * 6.5)) * 6 * px * (1 - .6 * far) : 0), o = 1 - at(t, 14.8, 15.3), a = (.8 + j(5, .1)) * o;
      const gx = cx + (H > W ? W * .14 : m * .2), gy = H * (H > W ? .82 : .79); rose(x, gx + m * .09, gy + m * .012, m * .07, px); flat(x, gx, gy, m * .115);
      if (o > 0) { beam(X + w * .4, by - h * .4, w * .35, h * .38, h * .22, a); x.globalAlpha = o; piece(x, I.hdback, X, by, w, (mv ? Math.sin(t * 6.5) * .022 : 0) + j(3, .004), 8 * px); x.globalAlpha = 1; }
    } else if (t < 18) { // 近景，從正上方拍：手機躺在地上，媽媽打來
      const lit = t > 16 && t < 17.7, h = Math.min(m * .56, W * .56), w = h * I.phone.width / I.phone.height, X = cx - (H > W ? W * .1 : m * .12), Y = H * .5, z = 1 + .02 * (t - 15.4); x.fillStyle = '#241c14'; x.fillRect(0, 0, W, H); x.save(); x.translate(cx, H / 2); x.scale(z, z); x.translate(-cx, -H / 2);
      for (let i = 0; i < 90; i++) { const lx = (rnd(i * 7) + .5) * W * 1.1 - W * .05, ly = (rnd(i * 13 + 5) + .5) * H * 1.1 - H * .05, L = m * (.03 + .05 * (rnd(i * 3) + .5)); x.save(); x.translate(lx, ly); x.rotate(rnd(i * 11) * 6.3); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 5 * px; x.shadowOffsetY = 2 * px; x.fillStyle = ['#3a2e20', '#2f2619', '#46382a', '#33301f'][i % 4]; x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -L * .5, L, 0); x.quadraticCurveTo(0, L * .5, -L, 0); x.fill(); x.restore(); } // 落葉
      if (lit) { const g = x.createRadialGradient(X, Y, h * .2, X, Y, h * 1.3); g.addColorStop(0, 'rgba(196,214,220,.5)'); g.addColorStop(1, 'rgba(150,180,200,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      piece(x, I.stem, X + w * 1.12, Y + h * .5, h * .42, .3, 8 * px);
      x.save(); x.translate(X, Y); x.rotate(-.2 + (lit && (t - 16) % .7 < .36 ? j(9, .025) : 0)); const d = h * .022; x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = 18 * px; x.shadowOffsetY = 8 * px; x.drawImage(sil('phone', 'rgba(74,10,12,.95)'), -w / 2 + d * .5, -h / 2 + d, w, h); x.shadowColor = 'transparent'; for (let n = d; n > 0; n -= 1) x.drawImage(sil('phone', 'rgba(74,10,12,.95)'), -w / 2 + n * .5, -h / 2 + n, w, h); x.drawImage(I.phone, -w / 2, -h / 2, w, h);
      if (lit) { x.translate(0, h / 2); x.fillStyle = '#d3dcd8'; x.fillRect(-w * .39, -h * .865, w * .78, h * .73); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#2a1712'; x.font = `900 ${w * .27}px "Noto Serif TC","Songti TC",serif`; x.fillText('媽媽', 0, -h * .6); x.fillStyle = '#8c1a1d'; x.font = `700 ${w * .12}px "Noto Serif TC","Songti TC",serif`; x.fillText('來電中', 0, -h * .42); } x.restore(); x.restore(); dark(x, W, H, .9); if (!lit) { x.fillStyle = 'rgba(4,2,2,.45)'; x.fillRect(0, 0, W, H); }
    }
    if (t < 15.4) { grass(x, W, H, t, j, 1, px); dark(x, W, H, .84); }
    let b = Math.max(1 - at(t, 0, .8), at(t, 17.7, 18)); [5.4, 10.2, 15.4].forEach(c => { b = Math.max(b, t < c ? at(t, c - .25, c) : 1 - at(t, c, c + .35)); }); shade(x, W, H, b);
    const fs = Math.min(W * .3, H * .3); ['紅', '花'].forEach((c, i) => { // 片名：兩張紙字貼上去
      const k = at(t, 18.5 + i * .4, 18.72 + i * .4); if (k <= 0) return; const s = 1 + (1 - out(k)) * .5; x.save(); x.translate(cx + (i ? 1 : -1) * fs * .56, H * .5); x.rotate((i ? .03 : -.035) + j(30 + i, .008)); x.scale(s, s); x.font = `900 ${fs}px "Noto Serif TC","Songti TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = 16 * px; x.shadowOffsetY = 9 * px; x.fillStyle = '#e9dcc0'; x.fillText(c, 0, 0); x.restore(); });
    tell(x, W, H, t, TELL.intro);
  }

  /* 片尾：她站在橋上等 → 那晚正雄騎車來找她，還沒到就淡掉（半路被攔下，他沒有真的來）→ 誤會解開、天亮 → 客運來，她自己搭車走 → 橋上剩一朵花 */
  function outro(x, W, H, q, f) {
    const t = Math.max(Math.min(q, .9), q - 1.92); // 開頭多停一下，字才看得完
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, u = Math.min(W * 1.7, H * 1.5), cx = W / 2, px = u / 1000, day = io(at(t, 2.5, 3.7));
    x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H); x.globalAlpha = out(at(t, 0, .7)); cover(x, I.night, W, H, 1.05, j(1, 1.2), j(2, 1)); x.globalAlpha = 1;
    if (day) { x.globalAlpha = day; cover(x, I.dawn, W, H, 1.1 - .03 * t / 8, j(1, 1), j(2, 1) + (1 - day) * H * .05); x.globalAlpha = 1; }
    const by = H * .86, bh = u * I.bridge.height / I.bridge.width, deck = by - bh * .62, foot = deck + bh * .1, up = back(at(t, .1, .7));
    const ride = io(at(t, .9, 2.2)), gone = t > 5.35, stop = cx - Math.min(u * .26, W * .3), fade = 1 - at(t, 2.5, 3.3), from = cx - Math.max(W, u) * .72;
    x.save(); x.beginPath(); x.rect(0, 0, W, deck + bh * .07); x.clip();
    if (!gone) piece(x, I.bride, cx + u * .035, foot + (1 - up) * u * .4 + io(at(t, 4.85, 5.35)) * u * .3, u * .11, Math.sin(q * 2.1) * .012 + j(3, .008), 7 * px);
    x.restore();
    if (t > .9 && fade > 0) { x.globalAlpha = .72 * fade; const mx = from + (stop - from) * ride, k = Math.min(1, Math.abs(mx - cx) / (u * .5)); piece(x, I.man, mx, deck + bh * (-.02 + .4 * k * k) - (ride < 1 ? Math.abs(Math.sin(t * 9)) * 2.5 * px : 0), u * .21, -.13 * k + j(4, .012), 8 * px, -1); x.globalAlpha = 1; }
    piece(x, I.bridge, cx + j(5, 1.4), by + (1 - up) * H * .6, u, j(6, .003), 12 * px);
    if (day) { x.fillStyle = `rgba(255,226,190,${.1 * day})`; x.fillRect(0, 0, W, H); }
    if (gone) { x.save(); x.translate(cx + u * .02, deck - bh * .13); x.rotate(-1.42 + j(12, .01)); const w = u * .055; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 5 * px; x.shadowOffsetY = 3 * px; x.drawImage(I.stem, -w / 2, -w, w, w * I.stem.height / I.stem.width); x.restore(); } // 欄杆上的紅花
    // 客運：從右邊來，停一下，往左邊走；車窗是透明的，看得到她坐在裡面
    if (t > 3.7 && t < 7.4) {
      const bw = u * .92, hb = bw * I.bus.height / I.bus.width, far = Math.max(W, u) / 2 + bw * .62, a = out(at(t, 3.7, 4.9)), b = Math.pow(at(t, 5.7, 7.3), 1.8), X = cx + far * (1 - a) - far * b, base = H * .985 - Math.abs(Math.sin(t * 11)) * 2.2 * px * (a < 1 || b > 0 ? 1 : .4);
      if (gone) { const hc = hb * .72, wc = hc * I.bride.width / I.bride.height; piece(x, I.bride, X + bw * .06, base - hb * .8 + hc, wc, j(13, .01), 0); }
      piece(x, I.bus, X, base, bw, j(14, .004), 14 * px);
    }
    if (day < 1) { x.globalAlpha = 1 - day; grass(x, W, H, q, j, up, px); x.globalAlpha = 1; dark(x, W, H, .72 * (1 - day)); }
    if (day) dark(x, W, H, .28 * day);
    if (t > 6.2) for (let i = 0; i < 16; i++) { // 花瓣被風吹走
      const s = 6.2 + i * .07, k = (t - s) / 2.2; if (k <= 0 || k > 1) continue; const r = u * (.007 + .006 * (rnd(i * 5) + .5)); x.save(); x.translate(cx + u * .02 - k * W * (.5 + .5 * (rnd(i) + .5)), deck - bh * .1 - Math.sin(k * 3 + i) * u * .06 - k * u * (.08 + .2 * (rnd(i * 3) + .5))); x.rotate(k * 7 + i); x.scale(1, .4 + .6 * Math.abs(Math.cos(k * 8 + i)));
      x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 4 * px; x.shadowOffsetY = 3 * px; x.fillStyle = i % 3 ? '#9c1f22' : '#7a1519'; x.beginPath(); x.moveTo(-r * 1.6, 0); x.quadraticCurveTo(-r * .4, -r * 1.1, r * 1.5, -r * .2); x.quadraticCurveTo(r * .2, r * 1.1, -r * 1.6, 0); x.fill(); x.restore(); }
  }
  /* 兩封信看懂之後：正雄的第一視角。騎車去接她 → 被攔下 → 姊姊走出來 → 被往後拖 → 姊姊翻過來變成阿嬤 */
  function sister(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, px = Math.min(W, H) / 700;
    x.fillStyle = '#080404'; x.fillRect(0, 0, W, H);
    if (t < 14.2) {
      const go = at(t, .2, 5.4), back2 = Math.pow(at(t, 11.3, 14.1), 1.5), hit = t > 5.4 && t < 5.9 ? 1 - at(t, 5.4, 5.9) : 0, drag = t > 11.3 ? 1 : 0;
      const z = (1.04 + .81 * Math.pow(go, 1.5)) * (1 - .4 * back2), k = Math.max(W / I.road.width, H / I.road.height) * z, rw = I.road.width * k, rh = I.road.height * k, ride = t < 5.4 ? 1 : 0;
      const vy = H * .53 + ride * Math.sin(t * 9) * 3 * px + hit * j(1, 40) * px + drag * j(2, 16) * px;
      x.save(); x.translate(cx, H / 2); x.rotate(ride * Math.sin(t * 4.5) * .008 + drag * j(3, .05) + hit * j(4, .04)); x.translate(-cx, -H / 2);
      x.drawImage(I.road, cx - rw / 2, vy - rh * .53, rw, rh);
      const bh = rh * .085; piece(x, dim(.08), cx + j(5, .6), vy - rh * .04, bh * I.bride.width / I.bride.height, 0, 2 * px); // 橋上的她
      // 擋路的人：越來越近，煞車停住
      const near = t < 3.7 ? 0 : 1 / (1 + 16 * (1 - at(t, 3.7, 5.4))), s = near / (1 + 2.4 * back2), w = Math.min(H * .78, W * .8) * s, h = w * I.block.height / I.block.width, foot = vy + h * .8;
      if (s > 0) {
        const lx = cx - w * .46 + w * .0, ly = foot - h * .84, g = x.createRadialGradient(lx, ly, 0, lx, ly, w * 1.1 + 1); g.addColorStop(0, `rgba(255,120,50,${.45 + j(6, .1)})`); g.addColorStop(1, 'rgba(255,80,30,0)'); x.fillStyle = g; x.fillRect(-W, -H, W * 3, H * 3);
        const c = out(at(t, 8, 8.8)), sh = h * .9;
        piece(x, I.block, cx - w * .5, foot, w, j(7, .005), 10 * px * s);
        if (c > 0) piece(x, I.sister, cx + w * .36 + (1 - c) * W * .7, foot + h * .02 - Math.abs(Math.sin(t * 7)) * (c < 1 ? 6 : 0) * px, sh * I.sister.width / I.sister.height, j(8, .005), 10 * px * s);
      }
      x.restore();
      const tall = H > W, pw = Math.min(W * (tall ? 1.5 : 1.12), H * 1.4), dip = hit * H * .05 + io(at(t, 11.3, 12.1)) * H * .7; // 把手：被拖走時鬆開
      if (dip < H * .69) piece(x, I.pov, cx + ride * Math.sin(t * 4.5) * 8 * px + j(9, 1.5), H * (tall ? .93 : 1.03) + dip + ride * Math.sin(t * 9) * 5 * px, pw, ride * Math.sin(t * 4.5) * .018 + hit * j(10, .06), 16 * px);
      if (tall) { const g = x.createLinearGradient(0, H * .87, 0, H * .93); g.addColorStop(0, 'rgba(4,2,2,0)'); g.addColorStop(1, 'rgba(4,2,2,1)'); x.fillStyle = g; x.fillRect(0, H * .87, W, H); }
      dark(x, W, H, .8 + .18 * back2); const b = Math.max(1 - at(t, 1.4, 2.4), at(t, 13.4, 14.1)); if (b) { x.fillStyle = `rgba(6,3,3,${b})`; x.fillRect(0, 0, W, H); }
    } else { // 只剩姊姊的臉，紙片翻過來
      const p = at(t, 15.4, 16.1), h = 1.55 * Math.min(H, W * 1.5), top = H * .1, sx = Math.max(.02, Math.abs(1 - 2 * p)), zoom = 1 + .02 * (t - 14.2), a = at(t, 14.3, 15);
      const g = x.createRadialGradient(cx, H * .4, 0, cx, H * .4, Math.max(W, H) * .55); g.addColorStop(0, 'rgba(150,60,35,.42)'); g.addColorStop(1, 'rgba(20,6,6,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const im = p < .5 ? I.sister : I.granny, hh = (p < .5 ? h : h * .95) * zoom; piece(x, im, cx, top + hh, hh * im.width / im.height, j(3, .005), 12 * px, sx);
      dark(x, W, H, .85); if (a < 1) { x.fillStyle = `rgba(6,3,3,${1 - a})`; x.fillRect(0, 0, W, H); }
    }
    tell(x, W, H, t, TELL.sister);
  }
  /* ---- 主角的第一視角：門、信、時鐘、車票 ---- */
  // 手上那張紙：hold.webp 裡紙的位置＝寬 .27～.727、高 0～.712
  const LET = ['阿妹：', '那天晚上正雄', '有出門，他騎', '車騎到半路，', '是我叫林家的', '人把他攔下來', '的。他沒有不', '要妳。　姊姊'];
  const ink = (x, X, Y, w, h) => { x.save(); x.globalCompositeOperation = 'multiply'; [[.22, .32, .2], [.72, .76, .26], [.5, .5, .15]].forEach(([a, b, c]) => { const g = x.createRadialGradient(X + w * a, Y + h * b, 0, X + w * a, Y + h * b, w * c); g.addColorStop(0, 'rgba(150,130,100,.3)'); g.addColorStop(.8, 'rgba(140,115,85,.26)'); g.addColorStop(1, 'rgba(120,96,70,0)'); x.fillStyle = g; x.fillRect(X, Y, w, h); });
    const q = h * .105; x.font = `600 ${q}px "Kaiti TC","BiauKai","Noto Serif TC","Songti TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(38,30,34,.82)'; x.shadowColor = 'rgba(50,42,52,.6)'; x.shadowBlur = q * .35; LET.forEach((c, i) => [...c].forEach((z, k) => x.fillText(z, X + w * (.87 - i * .106), Y + h * (.17 + k * .133)))); x.restore(); };
  function ticket(x, X, Y, w, h) { x.save(); x.translate(X + w / 2, Y + h / 2); x.strokeStyle = '#8c3427'; x.lineWidth = w * .008; x.strokeRect(-w * .37, -h * .41, w * .74, h * .82); x.textAlign = 'center'; x.textBaseline = 'middle'; const f = (s, y, z, c, b) => { x.font = `${b} ${w * z}px "Noto Serif TC","Songti TC",serif`; x.fillStyle = c; x.fillText(s, 0, h * y); }; f('溪洲客運　單程票', -.28, .045, '#3a2c1c', 600); f('石橋 → 臺北', -.08, .098, '#3a2c1c', 900); f('民國五十七年十二月十三日', .12, .043, '#3a2c1c', 600); f('第一班　上午 4:45 開', .27, .052, '#8c3427', 900); x.restore(); }
  const PW = .457, PH = .712; let EH; // EH：把中間的紙挖掉，只剩兩隻手
  const empty = () => { if (EH) return EH; const i = I.hold, c = EH = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); x.clearRect(i.width * .315, 0, i.width * .37, i.height * .75); [[0, .33], [.56, .2]].forEach(([y, h]) => x.clearRect(i.width * .265, i.height * y, i.width * .47, i.height * h)); return c; };
  function held(x, cx, top, w, rot, sh, print) { const h = w * I.hold.height / I.hold.width; x.save(); x.translate(cx, top); x.rotate(rot); piece(x, I.hold, 0, h, w, 0, sh); print(x, -w * (.5 - .27), 0, w * PW, h * PH); x.restore(); }
  // 門：bot＝門底的高度，dw＝門寬，o＝開多少，glow＝門縫的光 [r,g,b,強度]，see＝門後面看到什麼
  function door(x, W, H, bot, dw, o, glow, j, see, feet, under) {
    const cx = W / 2, dh = dw * I.door.height / I.door.width, gap = dw * .05, L = cx - dw / 2, px = dw / 600, [r, g0, b, a] = glow;
    x.fillStyle = '#21160f'; x.fillRect(-W, -H, W * 3, H * 3); for (let i = 0; i < 7; i++) { x.fillStyle = i % 2 ? 'rgba(120,70,40,.07)' : 'rgba(0,0,0,.16)'; x.fillRect(-W, bot - dh * (.16 + i * .17) + rnd(i) * 30 * px, W * 3, dh * .085); }
    x.fillStyle = '#130b08'; x.fillRect(-W, bot + gap, W * 3, H * 3); // 地板
    let g = x.createRadialGradient(cx, bot + gap, 0, cx, bot + gap, dw * .95); g.addColorStop(0, `rgba(${r},${g0},${b},${.48 * a})`); g.addColorStop(1, `rgba(${r},${g0},${b},0)`); x.fillStyle = g; x.fillRect(-W, bot + gap, W * 3, H * 3);
    x.save(); x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = 16 * px; x.fillStyle = '#0f0805'; x.fillRect(L - dw * .075, bot - dh - dw * .07, dw * 1.15, dh + dw * .07 + gap); x.restore(); // 門框
    x.save(); x.beginPath(); x.rect(L, bot - dh, dw, dh + gap); x.clip(); x.fillStyle = `rgb(${r * a},${g0 * a},${b * a})`; x.fillRect(L, bot - dh, dw, dh + gap); if (see) see(); if (feet) feet(L, bot, gap); x.restore();
    if (under) { x.save(); x.beginPath(); x.rect(-W, bot, W * 3, H * 3); x.clip(); under(gap); x.restore(); }
    const sx = 1 - o * .93; x.save(); x.beginPath(); x.rect(L - 2, bot - dh, dw + 4, dh); x.clip(); piece(x, I.door, L + dw * sx / 2, bot, dw, j(50, .0016), 9 * px, sx); if (o) { x.fillStyle = `rgba(0,0,0,${.55 * o})`; x.fillRect(L, bot - dh, dw * sx, dh); } x.restore();
    g = x.createLinearGradient(0, bot, 0, bot - dw * .34); g.addColorStop(0, `rgba(${r},${g0},${b},${.22 * a})`); g.addColorStop(1, `rgba(${r},${g0},${b},0)`); if (o < .5) { x.fillStyle = g; x.fillRect(L, bot - dw * .34, dw, dw * .34); }
  }
  /* 把真信塞出去：信塞到一半被拿走 → 門外的人看信 → 她走開 → 抬頭看到門鎖自己開 */
  function slip(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, tall = H > W, px = Math.min(W, H) / 700, dw = Math.min(W * (tall ? 1.12 : .95), H * .95), up = io(at(t, 11.2, 12.2)), bot = H * (.64 + (tall ? .1 : .62) * up), w = Math.min(H * .95, W * 1.45), hh = w * I.hold.height / I.hold.width, ph = hh * PH;
    x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H);
    const push = io(at(t, 1.9, 3.4)), yank = out(at(t, 4.1, 4.45)), away = io(at(t, 10.4, 11.4)), tremble = t > 3.5 && t < 4.1 ? j(9, 8) * px : 0;
    const top = H * .5 + (1 - out(at(t, 0, .8))) * H * .6 + push * (bot - ph * .5 - H * .5) + tremble;
    door(x, W, H, bot, dw, t > 12.45 ? .035 : 0, [205, 62, 30, .92 - .06 * j(6, 1) - .45 * away], j, null, (L, b, gap) => { x.fillStyle = 'rgba(18,2,2,.92)'; [-.105, .06].forEach((d, i) => { const X = cx + dw * (d + away * .75) + (t > 8 && t < 10 ? j(20 + i, 1.5) * px : 0), s = dw * .085; x.beginPath(); x.ellipse(X, b + gap, s * .72, gap * .8, 0, Math.PI, 0); x.fill(); x.fillRect(X - s * .5, b - 4, s, gap * .6); }); }, gap => {
      if (push < 1 && t < 4.1) return; const sheetTop = top - yank * ph * 1.3; if (yank < 1) { const s = w * PW, X = cx - s / 2; x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 10 * px; x.shadowOffsetY = 5 * px; const i = I.hold; x.drawImage(i, i.width * .32, 0, i.width * .36, i.height * PH, X, sheetTop, s, ph); x.restore(); ink(x, X, sheetTop, s, ph); } });
    if (t < 4.1) { x.save(); if (push > .35) { x.beginPath(); x.rect(0, bot, W, H); x.clip(); } held(x, cx + j(3, 1.5), top, w, j(4, .006), 12 * px, ink); x.restore(); }
    else if (t < 4.9) { const e = empty(), k = out(at(t, 4.1, 4.9)); [[-1, 0], [1, .5]].forEach(([d, s]) => { x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 14 * px; x.drawImage(e, e.width * s, 0, e.width / 2, e.height, cx + (d < 0 ? -w / 2 : 0) + d * k * w * .16, top + k * H * .75, w / 2, hh); x.restore(); }); }
    dark(x, W, H, .72); const b = 1 - at(t, 0, .6) + at(t, 14.6, 15); if (b) { x.fillStyle = `rgba(6,3,3,${Math.min(1, b)})`; x.fillRect(0, 0, W, H); } tell(x, W, H, t, TELL.slip);
  }
  // 桌上那個時鐘：R 半徑、mn 分針、sec 秒針
  function clock(x, W, H, R, mn, sec) {
    const cy = H * .46, px = Math.min(W, H) / 700, cx = W / 2, sheet = (c, d) => { x.save(); x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = 14 * px; x.shadowOffsetY = 8 * px; x.fillStyle = c; x.beginPath(); d(); x.fill(); x.restore(); };
    let g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .6); g.addColorStop(0, '#4a1d14'); g.addColorStop(1, '#120807'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    [['#2a1710', 1.38], ['#3d2417', 1.3], ['#54321f', 1.2]].forEach(([c, k]) => sheet(c, () => { x.moveTo(cx - R * k, cy + R * 1.35); x.lineTo(cx - R * k, cy); x.arc(cx, cy, R * k, Math.PI, 0); x.lineTo(cx + R * k, cy + R * 1.35); })); sheet('#24130d', () => x.rect(cx - R * 1.55, cy + R * 1.24, R * 3.1, R * .2));
    sheet('#8c6a34', () => x.arc(cx, cy, R * 1.05, 0, 7)); sheet('#d9c9a4', () => x.arc(cx, cy, R * .97, 0, 7));
    for (let i = 0; i < 60; i++) { x.save(); x.translate(cx, cy); x.rotate(i * Math.PI / 30); x.fillStyle = '#3a2618'; const b = i % 5 === 0; x.fillRect(-R * (b ? .016 : .005), -R * .9, R * (b ? .032 : .01), R * (b ? .13 : .05)); x.restore(); }
    const hand = (a, l, w, c) => { x.save(); x.translate(cx, cy); x.rotate(a); sheet(c, () => { x.moveTo(-w, R * .14); x.lineTo(-w * .7, -l * .8); x.lineTo(0, -l); x.lineTo(w * .7, -l * .8); x.lineTo(w, R * .14); }); x.restore(); };
    hand((4 + mn / 60) * Math.PI / 6, R * .52, R * .045, '#2b1a12'); hand(mn * Math.PI / 30, R * .8, R * .032, '#2b1a12'); hand(sec * Math.PI / 30, R * .86, R * .012, '#8c1a1d'); sheet('#6e1719', () => x.arc(cx, cy, R * .06, 0, 7));
  }
  // 籤詩：語晴求的第十二籤，一句一句應驗。直排紙條，從上面垂下來貼在旁邊 [開始, 結束, 句子, 左或右]
  const VERSE = {found: [[1.2, 5.2, '一盞孤燈照水濱', -1], [6, 9.2, '七夜紅花莫近身', 1]], recall: [[1.4, 5.6, '三更有聲休應答', -1], [9.8, 99, '九泉舊約待歸人', 1]]};
  function verse(x, W, H, t, f, L) {
    L.forEach(([a, b, s, side], i) => { const k = back(at(t, a, a + .5)), o = Math.pow(at(t, b, b + .4), 2); if (k <= 0 || o >= 1) return;
      const fs = Math.min(H * .05, W * .068), w = fs * 1.75, h = fs * 9.4, X = W / 2 + side * Math.min(W * .5 - w * .72, H * .72), Y = H * .07 - (1 - k) * h * 1.2 - o * h * 1.3;
      x.save(); x.translate(X, Y); x.rotate(side * .022 + Math.sin(t * 1.4 + i) * .008); x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = fs * .5; x.shadowOffsetY = fs * .22; x.fillStyle = '#dccba2'; x.beginPath();
      for (let n = 0; n <= 14; n++) x.lineTo(-w / 2 + rnd(n + i * 40) * fs * .1, h * n / 14); for (let n = 14; n >= 0; n--) x.lineTo(w / 2 + rnd(n + 70 + i * 40) * fs * .1, h * n / 14); x.fill();
      x.shadowColor = 'transparent'; x.strokeStyle = 'rgba(150,34,30,.7)'; x.lineWidth = fs * .05; x.strokeRect(-w * .38, fs * .3, w * .76, h - fs * .6);
      x.font = `700 ${fs}px "Noto Serif TC","Songti TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#2a1a12'; [...s].forEach((c, n) => { const q = at(t, a + .45 + n * .13, a + .7 + n * .13); x.globalAlpha = q; x.fillText(c, 0, fs * (1.15 + n * 1.18)); }); x.restore(); });
  }
  const shade = (x, W, H, b) => { if (b > 0) { x.fillStyle = `rgba(6,3,3,${Math.min(1, b)})`; x.fillRect(0, 0, W, H); } };
  /* 照片背影：我看到的（路、燈、地上的手機、我的手）→ 閃一下 → 別人看到的（我彎著腰的背影）→ 往後退，變成手機裡那張 23:51 的照片 */
  function found(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, m = Math.min(W * 1.25, H), px = m / 700; x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H);
    const scene = (z) => { cover(x, I.road, W, H, z, j(1, 1), j(2, 1)); x.fillStyle = 'rgba(8,3,3,.3)'; x.fillRect(0, 0, W, H);
      const on = t > .9 && !(t > 1 && t < 1.12) && !(t > 1.3 && t < 1.38), lh = H * .74, lw = lh * I.lamp.width / I.lamp.height, lx = cx + Math.min(W * .34, m * .46), ly = H * .8; piece(x, I.lamp, lx, ly, lw, j(3, .003), 6 * px);
      if (on) { const gx = lx - lw * .36, gy = ly - lh * .93; x.save(); x.globalCompositeOperation = 'lighter'; let g = x.createRadialGradient(gx, gy, 0, gx, gy, m * .5); g.addColorStop(0, 'rgba(255,196,110,.55)'); g.addColorStop(.25, 'rgba(255,170,80,.18)'); g.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); g = x.createLinearGradient(0, gy, 0, H); g.addColorStop(0, 'rgba(255,196,110,.2)'); g.addColorStop(1, 'rgba(255,180,90,.05)'); x.fillStyle = g; x.beginPath(); x.moveTo(gx - lw * .05, gy); x.lineTo(gx + lw * .05, gy); x.lineTo(gx + m * .34, H); x.lineTo(gx - m * .8, H); x.fill(); x.restore(); } };
    if (t < 7.3) { // 我看到的
      const wk = io(at(t, .2, 4.4)), bob = t < 4.4 ? Math.sin(t * 6) * 4 * px : 0, z = 1.05 + .3 * wk; x.save(); x.translate(0, bob); scene(z);
      const hp = m * (.05 + .33 * Math.pow(wk, 1.6)), wp = hp * I.phone.width / I.phone.height, gy = H * (.7 - .02 * wk), sh = t > 3 && t < 6.6 && (t % 1.1) < .4 ? j(9, .03) : 0;
      const lit = t > 3 && (t % 1.1) < .75; flat(x, cx + sh * m * .15, gy, hp, lit);
      const hd = out(at(t, 5.2, 6.7)); if (hd > 0) { const wh = Math.max(m * .24, H * .19), hh = wh * I.hand.height / I.hand.width; x.save(); x.translate(cx + m * .07 + (1 - hd) * m * .1, gy + hp * .02 + (1 - hd) * hh); x.rotate(Math.PI - .16 + j(8, .01)); piece(x, I.hand, 0, 0, wh, 0, 12 * px); x.restore(); } // 自己的手，從畫面下面伸出去
      x.restore(); dark(x, W, H, .8);
    } else { // 後面的人看到的：先是整個畫面，再縮成照片
      const k = io(at(t, 9, 10.6)), ph = Math.min(H * (H > W ? .74 : .64), W * 1.15), pw = ph * .72, y0 = H * (H > W ? .44 : .385); x.fillStyle = '#150a08'; x.fillRect(0, 0, W, H);
      const sw = W + (pw - W) * k, sh = H + (ph - H) * k, sx = cx - sw / 2, sy = H / 2 + (y0 - H / 2) * k - sh / 2;
      if (k > 0) { x.save(); x.translate(cx, sy + sh / 2); x.rotate(-.025 * k); x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = 24 * px; x.shadowOffsetY = 12 * px; const q = pw * .045 * k; x.fillStyle = '#e4d8bd'; x.fillRect(-sw / 2 - q, -sh / 2 - q, sw + q * 2, sh + q * 2 + ph * .1 * k); x.shadowColor = 'transparent'; x.globalAlpha = at(t, 10.4, 10.9); x.fillStyle = '#6b2420'; x.font = `700 ${ph * .05}px "Noto Serif TC","Songti TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('昨天 23:51', 0, sh / 2 + q + ph * .045); x.restore(); }
      x.save(); x.translate(cx, sy + sh / 2); x.rotate(-.025 * k); x.beginPath(); x.rect(-sw / 2, -sh / 2, sw, sh); x.clip(); const fit = sh / H; x.scale(fit, fit); x.translate(-cx, -H / 2); scene(1.12 + .02 * (t - 7.3));
      const h = m * .56, w = h * I.stoop.width / I.stoop.height, by = H * .84, hp = m * .1, dx = -m * .04; piece(x, I.phone, cx + w * .34 + dx, by + hp * .1, hp * I.phone.width / I.phone.height, .5, 4 * px); piece(x, I.stoop, cx + dx, by, w, t < 9 ? j(5, .006) : 0, 9 * px);
      grass(x, W, H, t < 9 ? t : 9, t < 9 ? j : () => 0, 1, px); x.restore(); dark(x, W, H, .55);
    }
    const fl = t >= 7.3 ? 1 - at(t, 7.35, 7.9) : 0; if (fl) { x.fillStyle = `rgba(240,232,214,${.85 * fl})`; x.fillRect(0, 0, W, H); } // 快門
    shade(x, W, H, 1 - at(t, 0, .6)); verse(x, W, H, t, f, VERSE.found); tell(x, W, H, t, TELL.found);
  }
  /* 結局：語晴把事情講完，畫面跟著她講的演，自動播不用點。陌生號碼不解釋（康寶：留白）
     0 橋下醒來 → 6 阿嬤說詛咒 → 9.2 橋上的陳家女生一個一個不見 → 13 她放手機，被我的手撿走 → 19.4 有人叫她，她回頭 → 24.2 天亮，道歉、告訴她沒事了、媽媽打來 */
  const CUTS = [6, 9.2, 12.9, 19.4, 24.2];
  function wake(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, m = Math.min(W * 1.25, H), px = m / 700; x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H);
    const ground = (c, y) => { x.save(); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 14 * px; const g = x.createLinearGradient(0, H * y, 0, H); g.addColorStop(0, c[0]); g.addColorStop(.35, c[1]); g.addColorStop(1, c[2]); x.fillStyle = g; x.beginPath(); x.moveTo(-9, H * y); x.quadraticCurveTo(cx, H * (y - .04), W + 9, H * (y + .06)); x.lineTo(W + 9, H * 1.2); x.lineTo(-9, H * 1.2); x.fill(); x.restore(); };
    const u = Math.max(W * 1.25, H * 1.5), flip = (a, b, k, y, w1, w2) => { const l = k < .5; piece(x, l ? a : b, cx, y, l ? w1 : w2, j(5, .005), 9 * px, Math.max(.03, l ? 1 - k * 2 : k * 2 - 1)); };
    const sit = im => m * .56 * im.width / im.height, night = z => { cover(x, I.night, W, H, z, j(1, 1), j(2, 1)); x.fillStyle = 'rgba(8,3,3,.3)'; x.fillRect(0, 0, W, H); };
    const bank = lt => { cover(x, I.dawn, W, H, 1.12, j(1, 1), j(2, 1)); x.fillStyle = `rgba(40,30,34,${.34 - .3 * lt})`; x.fillRect(0, 0, W, H); piece(x, I.bridge, cx + u * .2, H * .74, u, j(6, .002), 12 * px); ground(['#77704a', '#4f4b33', '#25231a'], .7); };
    if (t < 6) { // 橋下：躺著 → 坐起來，看到我手上的手機
      bank(0); const k = at(t, 1.9, 2.4), up = back(at(t, 2.6, 3.1)); flip(I.yulie, I.yutalk, k, H * .83, Math.min(W * .82, m * .86), sit(I.yutalk)); x.save(); x.translate(0, H * .06); grass(x, W, H, t, j, 1, px); x.restore();
      if (up > 0) { const hp = m * .4, wp = hp * I.phone.width / I.phone.height; piece(x, I.phone, cx + Math.min(W * .32, m * .56), H * .99 + (1 - up) * hp * 1.3, wp, .12 + j(9, .01), 12 * px); } dark(x, W, H, .5);
    } else if (t < 9.2) { // 阿嬤講詛咒，後面慢慢浮出蓋紅布的人
      const k = io(at(t, 6.6, 8.8)), g = x.createRadialGradient(cx, H * .45, 0, cx, H * .45, Math.max(W, H) * .6); g.addColorStop(0, '#5a2114'); g.addColorStop(1, '#100605'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const bh = H * 1.05; x.globalAlpha = k * .9; piece(x, dim(.42), cx + Math.min(W * .1, m * .16), H * 1.12, bh * I.bride.width / I.bride.height * 1.15, j(3, .003), 0); x.globalAlpha = 1;
      const h = m * .84 * (1 + .012 * (t - 6)); piece(x, I.granny, cx - Math.min(W * .12, m * .16), H * 1.02, h * I.granny.width / I.granny.height, j(4, .005), 13 * px); dark(x, W, H, .8);
    } else if (t < 12.9) { // 橋上站著的人，一個一個不見，剩紅花
      night(1.08); const by = H * .88, bh = u * .8 * I.bridge.height / I.bridge.width, deck = by - bh * .62;
      [-.2, 0, .2].forEach((d, i) => { const o = Math.pow(at(t, 10.5 + i * .6, 10.95 + i * .6), 2), h = m * .3; if (o >= 1) return; x.save(); x.beginPath(); x.rect(0, 0, W, deck + bh * .06); x.clip(); piece(x, sil('yuturn'), cx + d * Math.min(u * .8, W * 1.3), deck + bh * .14 + o * h * 1.15, h * I.yuturn.width / I.yuturn.height, j(20 + i, .008), 6 * px); x.restore(); });
      piece(x, I.bridge, cx, by, u * .8, j(6, .002), 12 * px); grass(x, W, H, t, j, 1, px); dark(x, W, H, .82);
    } else if (t < 19.4) { // 她把花和手機放下 → 她走了 → 一隻手把手機撿走（就是我）
      night(1.14); piece(x, I.bridge, cx + u * .16, H * .66, u * .95, j(6, .002), 10 * px); x.fillStyle = 'rgba(8,3,3,.35)'; x.fillRect(0, 0, W, H); ground(['#3b3226', '#292118', '#120d0a'], .64); const go = Math.pow(at(t, 15.6, 16.2), 2), hp = m * .24, wp = hp * I.phone.width / I.phone.height, gx = cx + Math.min(m * .16, W * .14), gy = H * .79, come = out(at(t, 16.4, 17.2)), off = Math.pow(at(t, 18.2, 18.9), 2);
      rose(x, gx + m * .09, gy + m * .012, m * .075, px); if (t > 13.9 && t < 17.9) flat(x, gx, gy, m * .125);
      if (go < 1) { const h = m * .52; piece(x, I.yuput, cx - m * .14 - go * W, H * .78, h * I.yuput.width / I.yuput.height, j(5, .006), 10 * px); }
      if (come > 0 && off < 1) { const h = m * .62; piece(x, I.stoop, gx - h * I.stoop.width / I.stoop.height * .36 + (1 - come + off) * W, H * .82, h * I.stoop.width / I.stoop.height, j(8, .006), 12 * px); } // 撿走的人就是我（跟撿手機那段同一個背影）
      grass(x, W, H, t, j, 1, px); dark(x, W, H, .8);
    } else if (t < 24.2) { // 有人叫她：後面遠遠站著一個人
      night(1.1 + .02 * (t - 19.4)); const k = io(at(t, 20, 21.2)), bh = m * .42; x.globalAlpha = k; piece(x, dim(.3), cx - Math.min(W * .26, m * .42), H * .8, bh * I.bride.width / I.bride.height, j(3, .004), 5 * px); x.globalAlpha = 1; ground(['#3b3226', '#292118', '#120d0a'], .8);
      const h = m * .8; piece(x, I.yuturn, cx + Math.min(W * .1, m * .16), H * 1.02, h * I.yuturn.width / I.yuturn.height, j(4, .005), 13 * px); grass(x, W, H, t, j, 1, px); dark(x, W, H, .8);
    } else { // 天亮
      const lt = io(at(t, 27.3, 30)), k = at(t, 32.2, 32.7), up = back(at(t, 30.8, 31.2)), give = io(at(t, 31.9, 32.5)); bank(lt); flip(I.yutalk, I.yusit, k, H * .83, sit(I.yutalk), sit(I.yusit)); x.save(); x.translate(0, H * .06); grass(x, W, H, t, j, 1, px); x.restore();
      if (up > 0 && give < 1) { const hp = m * .5 * (1 - .55 * give), wp = hp * I.phone.width / I.phone.height; x.save(); x.globalAlpha = 1 - at(give, .75, 1); x.translate(cx + Math.min(W * .26, m * .5) * (1 - give), H + (1 - up) * hp * 1.2 - give * H * .3); x.rotate(.1 + (t < 31.9 && (t % .6) < .32 ? j(9, .05) : 0));
        piece(x, I.phone, 0, 0, wp, 0, 12 * px); x.fillStyle = '#d3dcd8'; x.fillRect(-wp * .39, -hp * .865, wp * .78, hp * .73); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#2a1712'; x.font = `900 ${wp * .27}px "Noto Serif TC","Songti TC",serif`; x.fillText('媽媽', 0, -hp * .6); x.fillStyle = '#8c1a1d'; x.font = `700 ${wp * .12}px "Noto Serif TC","Songti TC",serif`; x.fillText('來電中', 0, -hp * .42); x.restore(); }
      dark(x, W, H, .5 - .2 * lt);
    }
    let b = Math.max(1 - at(t, 0, .7), at(t, 35.9, 36.4)); CUTS.forEach(c => { b = Math.max(b, t < c ? at(t, c - .3, c) : 1 - at(t, c, c + .35)); }); shade(x, W, H, b); tell(x, W, H, t, TELL.wake);
  }
  /* 怡安收回訊息：紙做的手機，一則一則翻面變成「已收回」掉下去 → 畫面暗掉 → 時鐘停在 4:44 */
  const SAID = ['正雄', '你被關在房間裡對不對', '我在外面 我幫你開門', '你只要回我一個「好」'];
  function recall(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, m = Math.min(W * 1.2, H), px = m / 700; x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H);
    if (t < 9.3) {
      let g = x.createRadialGradient(cx, H * .45, 0, cx, H * .45, Math.max(W, H) * .6); g.addColorStop(0, '#3c1411'); g.addColorStop(1, '#0d0505'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const hp = m * .98, wp = hp * I.phone.width / I.phone.height, by = H * .47 + hp * .5 + (1 - out(at(t, 0, .6))) * H, buzz = t > 3.4 && t < 7.4 && ((t - 3.4) % .95) < .4, off = at(t, 8.2, 8.5);
      x.save(); x.translate(cx, by); x.rotate(buzz ? j(9, .022) : j(9, .003)); piece(x, I.phone, 0, 0, wp, 0, 14 * px); const sw = wp * .78, sh = hp * .73, top = -hp * .865; x.fillStyle = '#c3cfcc'; x.fillRect(-sw / 2, top, sw, sh);
      x.fillStyle = '#4b1c1a'; x.fillRect(-sw / 2, top, sw, sh * .1); x.fillStyle = '#f1e6cf'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${sw * .085}px "Noto Serif TC","Songti TC",serif`; x.fillText('怡安', 0, top + sh * .052);
      SAID.forEach((s, i) => { const inn = back(at(t, .7 + i * .34, .95 + i * .34)); if (inn <= 0) return; const s0 = 3.6 + (SAID.length - 1 - i) * .95, p = at(t, s0, s0 + .34), fall = Math.pow(at(t, s0 + .7 + rnd(i) * .1, s0 + 1.5), 2), fs = sw * .074, w = sw * .1 + fs * [...(p < .5 ? s : '已收回訊息')].length, h = sh * .105, X = -sw * .44, Y = top + sh * (.24 + i * .185);
        x.save(); x.translate(X + w / 2, Y + fall * H * 1.1); x.rotate(rnd(i + 3) * .05 + fall * rnd(i + 9) * 2); x.scale(inn * Math.max(.03, Math.abs(1 - 2 * p)), inn); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 7 * px; x.shadowOffsetY = 4 * px; x.fillStyle = p < .5 ? '#f3ead6' : '#8d8379'; x.fillRect(-w / 2, -h / 2, w, h); x.shadowColor = 'transparent'; x.fillStyle = p < .5 ? '#2a1712' : '#e9e0d0'; x.font = `700 ${fs}px "Noto Serif TC","Songti TC",serif`; x.fillText(p < .5 ? s : '已收回訊息', 0, 0); x.restore(); });
      if (off) { x.fillStyle = `rgba(16,11,12,${off})`; x.fillRect(-sw / 2, top, sw, sh); } x.restore(); dark(x, W, H, .75); shade(x, W, H, at(t, 8.8, 9.25));
    } else { const stop = 11.2, q = Math.min(t, stop); // 秒針越走越慢，最後停住、只剩抖一下
      clock(x, W, H, m * .3 * (1 + (t - 9.3) * .01), 44, 52 + 8 * (1 - Math.pow(1 - at(q, 9.3, stop), 2)) + (t > stop && f % 9 < 2 ? .3 : 0)); dark(x, W, H, .75); shade(x, W, H, 1 - at(t, 9.3, 9.8)); }
    verse(x, W, H, t, f, VERSE.recall); tell(x, W, H, t, TELL.recall);
  }
  /* 時鐘走到 4:45 → 門縫底下亮起來 */
  function dawn(x, W, H, t, f) {
    const j = (n, a) => rnd(f * 3.1 + n * 17) * a, cx = W / 2, m = Math.min(W, H), px = m / 700; x.fillStyle = '#0b0606'; x.fillRect(0, 0, W, H);
    if (t < 4.4) {
      const tick = back(at(t, 1.6, 1.8)); clock(x, W, H, m * .33 * (1 + t * .012), 44 + tick, t < 1.6 ? 59 + (f % 6 < 3 ? .35 : 0) : 60 + Math.floor(t - 1.6));
      dark(x, W, H, .7);
    } else {
      const k = io(at(t, 4.8, 7)), tall = H > W; door(x, W, H, H * .66, Math.min(W * (tall ? 1.12 : .95), H * .95), 0, [255, 214, 150, .12 + .88 * k], j);
      x.save(); x.globalCompositeOperation = 'lighter'; const dw = Math.min(W * (tall ? 1.12 : .95), H * .95), y = H * .66 + dw * .05; for (let i = -3; i < 4; i++) { const X = cx + i * dw * .14, g = x.createLinearGradient(0, y, 0, H); g.addColorStop(0, `rgba(255,214,150,${.2 * k})`); g.addColorStop(1, 'rgba(255,200,130,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(X - dw * .05, y); x.lineTo(X + dw * .05, y); x.lineTo(X + dw * .1 + i * dw * .16, H); x.lineTo(X - dw * .1 + i * dw * .16, H); x.fill(); } x.restore(); dark(x, W, H, .75 - .35 * k);
    }
    const b = 1 - at(t, 0, .5) + at(t, 4.1, 4.38) * (t < 4.4 ? 1 : 0) + (t >= 4.4 ? 1 - at(t, 4.4, 4.7) : 0); if (b) { x.fillStyle = `rgba(6,3,3,${Math.min(1, b)})`; x.fillRect(0, 0, W, H); } tell(x, W, H, t, TELL.dawn);
  }
  /* 片尾＝橋上那段放慢一點 ＋ 最後手上拿著那張車票 */
  function ending(x, W, H, T, f) {
    if (T < 13.4) { outro(x, W, H, T * .8, f); const b = at(T, 12.8, 13.35); if (b) { x.fillStyle = `rgba(6,3,3,${b})`; x.fillRect(0, 0, W, H); } }
    else { const j = (n, a) => rnd(f * 3.1 + n * 17) * a, w = Math.min(W * 1.5, H * 1.45), hh = w * I.hold.height / I.hold.width, u = out(at(T, 13.5, 14.4)), px = Math.min(W, H) / 700;
      cover(x, I.dawn, W, H, 1.1 + (T - 13.4) * .006, j(1, 1), j(2, 1)); x.fillStyle = 'rgba(60,34,20,.22)'; x.fillRect(0, 0, W, H); held(x, W / 2, Math.max(H * .2, H - hh * 1.02) + (1 - u) * H * .7, w, j(4, .004), 14 * px, (c, X, Y, a, b) => ticket(c, X, Y, a, b)); dark(x, W, H, .35); const b = 1 - at(T, 13.4, 14); if (b) { x.fillStyle = `rgba(6,3,3,${b})`; x.fillRect(0, 0, W, H); } }
    tell(x, W, H, T, TELL.outro);
  }
  const CUE = {intro: [[0, 'wind'], [.7, 'step'], [1.2, 'step'], [1.7, 'step'], [2.2, 'step'], [2.6, 'step'], [3, 'breath'], [3.9, 'breath'], [4.3, 'step'], [4.8, 'step'], [5.4, 'wind'], [5.9, 'breath'], [6.3, 'paper'], [7, 'paper'], [10.2, 'wind'], [10.7, 'step'], [11.2, 'step'], [13.5, 'step'], [14, 'step'], [14.5, 'step'], [15, 'wind'], [16, 'buzz'], [16.7, 'buzz'], [17.4, 'buzz'], [18.5, 'stamp'], [18.9, 'stamp']], outro: [[.1, 'paper'], [3.7, 'bell'], [7, 'bus'], [8.4, 'horn'], [9.5, 'bus'], [13.5, 'paper']], slip: [[0, 'wind'], [1.9, 'paper'], [2.7, 'paper'], [4.1, 'pull'], [6.4, 'paper'], [8.4, 'low'], [10.4, 'wind'], [12.4, 'turn']], found: [[0, 'wind'], [.9, 'turn'], [1.2, 'paper'], [3.1, 'buzz'], [4.4, 'buzz'], [5.2, 'pull'], [6, 'paper'], [7.3, 'pull'], [7.3, 'low'], [9, 'paper'], [11.4, 'low']], wake: [[0, 'wind'], [1.9, 'turn'], [2.6, 'paper'], [6, 'low'], [9.2, 'wind'], [10.5, 'paper'], [11.1, 'paper'], [11.7, 'paper'], [13.7, 'paper'], [15.6, 'paper'], [16.4, 'pull'], [17.9, 'paper'], [18.2, 'pull'], [19.4, 'wind'], [20, 'low'], [24.2, 'paper'], [30.8, 'buzz'], [31.4, 'buzz'], [32.2, 'turn']], recall: [[0, 'paper'], [1.4, 'paper'], [2.7, 'buzz'], [3.4, 'buzz'], [4.2, 'paper'], [4.6, 'buzz'], [5.4, 'paper'], [5.9, 'buzz'], [6.7, 'paper'], [8.2, 'turn'], [9.4, 'tick'], [9.7, 'tick'], [10.1, 'tick'], [10.6, 'tick'], [11.2, 'turn'], [11.3, 'low']], dawn: [[.4, 'tick'], [1, 'tick'], [1.6, 'turn'], [2.6, 'tick'], [3.6, 'tick'], [4.9, 'horn'], [5.4, 'bus']], sister: [[.2, 'wind'], [2.6, 'bell'], [4, 'low'], [5.4, 'pull'], [5.5, 'low'], [8, 'paper'], [11.3, 'pull'], [11.4, 'wind'], [14.2, 'low'], [15.4, 'turn']]};
  const DRAW = {intro, outro: ending, sister, slip, dawn, found, recall, wake};
  function draw(kind, x, W, H, T, f) { x.setTransform(1, 0, 0, 1, 0, 0); f === undefined && (f = Math.floor(T * 12), T = f / 12); DRAW[kind](x, W, H, T, f); }
  /* 口白：每句幾秒（tools/voice/pick.py 會更新，音檔在 sound/vo/段-句.mp3）。話比字幕長，那一段畫面就放慢等它講完，不加速聲音 */
  const VO = {"sister": [2.97, 2.7, 2.54, 3.44, 2.08, 2.33], "intro": [2.11, 0.94], "slip": [2.9, 2.4, 1.92, 6.7, 1.28], "found": [1.92, 1.61, 2.17, 1.42], "recall": [2.4, 2.68, 2.24], "wake": [2.07, 2.94, 3.47, 2.7, 3.45, 3.02, 1.75, 2.88, 2.97, 3.01], "dawn": [2.19, 2.66], "outro": [2.92, 2.56, 2.99, 2.98, 2.47, 2.08]};
  function track(kind) { // 真實秒數 → 動畫秒數；at＝每句幾秒開始講
    const seg = [], at = []; let p = 0, r = 0; const push = (b, need) => { if (b > p) { seg.push([r, p, need || b - p, b - p]); r += need || b - p; p = b; } };
    (VO[kind] || []).forEach((d, i) => { const l = TELL[kind][i], b = Math.min(l[1], LEN[kind] - .5); push(l[0]); at.push(r + .15); push(b, Math.max(b - l[0], d + .5)); }); push(LEN[kind]);
    return {len: r, at, warp: t => { const q = seg.find(q => t < q[0] + q[2]); return q ? q[1] + (t - q[0]) / q[2] * q[3] : LEN[kind]; }};
  }
  function play(kind, done, cue) { // cue(名字)：到點時叫外面放音效
    const c = document.createElement('canvas'); c.id = 'paper'; c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:60;background:#0b0606;transition:opacity .6s,filter .5s;cursor:pointer'; document.body.append(c);
    const x = c.getContext('2d'), cues = CUE[kind].slice(), tr = track(kind), V = api.voice; let over = false, last = -1, t0, real = 0, line = 0;
    const end = () => { if (over) return; over = true; V && V.stop(); c.style.filter = 'brightness(0)'; setTimeout(() => { done && done(); c.style.opacity = 0; c.style.pointerEvents = 'none'; setTimeout(() => c.remove(), 650); }, 520); }; // 先暗下來，再換場
    c.onclick = end;
    const slow = setTimeout(end, 6000); // 圖太久沒載完就直接往下走
    Promise.all([load(kind), Promise.race([document.fonts.load('900 80px "Noto Serif TC"', '紅花').catch(() => {}), new Promise(r => setTimeout(r, 1500))]), V && Promise.race([V.load(kind, tr.at.length), new Promise(r => setTimeout(r, 2500))])]).then(() => { clearTimeout(slow); if (over) return;
      const step = n => { if (over) return; real += Math.min(.25, (n - (t0 || n)) / 1000); t0 = n; const t = tr.warp(real), f = Math.floor(real * 12); // 切走再回來不會一次跳過好幾句
        if (line < tr.at.length && real >= tr.at[line]) { V && V.say(kind, line, VO[kind][line]); line++; } while (cues.length && t >= cues[0][0]) { const q = cues.shift(); cue && cue(q[1]); }
        if (f !== last) { last = f; const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } draw(kind, x, w, h, Math.min(t, LEN[kind]), f); }
        real > tr.len + .4 ? end() : requestAnimationFrame(step); }; requestAnimationFrame(step); }, end);
  }
  const api = {play, load, draw, LEN, track, VO, voice: null}; return api;
})();
