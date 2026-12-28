const G=require('path').join(__dirname,'../img');
const fs=require('fs');
let pw; for (const d of ['48b1ca104c3549f4','705bc6b22212b352']) { try { const p=require(process.env.HOME+'/.npm/_npx/'+d+'/node_modules/playwright-core'); if (fs.existsSync(p.chromium.executablePath())) { pw=p; break; } } catch(e){} }
const uri=(p,t='image/jpeg')=>`data:${t};base64,`+fs.readFileSync(`${G}/${p}`).toString('base64');
const h7=uri('h7.jpg'),door=uri('room/door.jpg'),bed=uri('room/bed.jpg'),crack=uri('room/mirror_crack.jpg'),bride=uri('room/bride.jpg');
// 從 h7 裁一塊：x,y,寬 → 填滿 W×H
const crop=(x,y,w,W,H,extra='')=>`<div style="position:absolute;inset:0;overflow:hidden"><img src="${h7}" style="position:absolute;width:${864*W/w}px;left:${-x*W/w}px;top:${-y*W/w}px;${extra}"></div>`;
// 腳踏車（老式武車），原點左上，寬 400 高 260
const bike=(bell=0)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="#17130f" stroke-width="9"><circle cx="85" cy="180" r="66"/><circle cx="315" cy="180" r="66"/></g>
 <g stroke="#4c4339" stroke-width="2.4"><circle cx="85" cy="180" r="60"/><circle cx="315" cy="180" r="60"/></g>
 <g stroke="#6d6253" stroke-width="1" opacity=".7">${[85,315].map(c=>Array.from({length:14},(_,i)=>{const a=i*Math.PI/14;return `<path d="M${c-59*Math.cos(a)} ${180-59*Math.sin(a)}L${c+59*Math.cos(a)} ${180+59*Math.sin(a)}"/>`}).join('')).join('')}</g>
 <g stroke="#2b2520" stroke-width="9"><path d="M85 180L150 84L285 74L192 182Z"/><path d="M142 66L192 182"/><path d="M276 44L315 180"/><path d="M85 180H192"/></g>
 <g stroke="#75674f" stroke-width="2" opacity=".8"><path d="M85 177L150 81L285 71"/><path d="M279 44L318 178"/></g>
 <path d="M276 44Q262 26 236 30" stroke="#5d564c" stroke-width="7"/><path d="M276 44Q288 30 300 34" stroke="#5d564c" stroke-width="7"/>
 <path d="M228 31H246" stroke="#1a1512" stroke-width="11"/>
 <circle cx="192" cy="182" r="17" stroke="#51473a" stroke-width="5"/><path d="M192 182L204 214M196 215H216" stroke="#38312a" stroke-width="6"/>
 <path d="M44 106H142M58 106L85 180M130 106L85 180" stroke="#3b332b" stroke-width="6"/>
 <path d="M18 190A68 68 0 0 1 120 121" stroke="#26201b" stroke-width="6"/><path d="M262 133A68 68 0 0 1 382 170" stroke="#26201b" stroke-width="6"/></g>
 <path d="M116 60Q142 48 172 62Q160 74 130 72Z" fill="#2c1c12"/>`;
const bundle=`<g><path d="M48 104Q40 66 72 58Q100 46 124 62Q146 74 138 104Z" fill="#5c5a68"/><path d="M60 98Q62 74 88 62M112 60Q130 78 128 100M88 62Q92 84 84 104" stroke="#3c3b47" stroke-width="3" fill="none"/><path d="M80 58Q92 40 98 57Q112 40 112 60Q98 68 80 58Z" fill="#6d6b7a"/><path d="M42 84Q90 92 142 82" stroke="#a08a5e" stroke-width="4" fill="none"/></g>`;
const rail=`<defs><linearGradient id="st" x2="0" y2="1"><stop stop-color="#4a463d"/><stop offset="1" stop-color="#1b1a17"/></linearGradient><filter id="tx"><feTurbulence type="fractalNoise" baseFrequency=".05 .09" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .05  0 0 0 0 .05  0 0 0 0 .04  0 0 0 1.5 -.55"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`;
const bridge=`${rail}${['url(#st)',0].map(f=>`<g ${f?`fill="${f}"`:'filter="url(#tx)"'}><path d="M0 560Q500 470 1000 560V610Q500 520 0 610Z"/><path d="M0 700Q500 610 1000 700V812Q500 720 0 812Z"/>${[30,190,350,510,670,830,960].map(x=>{const y=560-90*(1-((x+18-500)/500)**2)/1.9;return `<rect x="${x}" y="${y-34}" width="40" height="${190}" rx="5"/><path d="M${x-5} ${y-30}h50l-9 -26h-32z"/>`}).join('')}</g>`).join('')}`;
const svg=(W,H,b,st='')=>`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0;${st}">${b}</svg>`;
const doorCut=(l,t,w,op=1)=>`<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${w*2.02}px;overflow:hidden;filter:brightness(.62) saturate(.8);opacity:${op};box-shadow:0 0 50px 10px rgba(0,0,0,.75)"><img src="${door}" style="position:absolute;width:${w*498/170}px;left:${-w*164/170}px;top:${-w*96/170}px"></div>`;
const sign=`<g><rect x="164" y="300" width="15" height="470" fill="#35332f"/><rect x="167" y="300" width="4" height="470" fill="#6a655a"/><circle cx="171" cy="260" r="82" fill="#b8b19c"/><circle cx="171" cy="260" r="82" fill="none" stroke="#2c4a66" stroke-width="12"/><rect x="92" y="232" width="158" height="56" fill="#2c4a66"/><text x="171" y="273" font-size="38" font-family="PingFang TC" font-weight="700" text-anchor="middle" fill="#ddd6c0" letter-spacing="6">石橋</text><text x="171" y="218" font-size="21" font-family="PingFang TC" text-anchor="middle" fill="#2c4a66">溪洲客運</text><path d="M118 312q16 -9 30 4M205 196q14 8 18 24" stroke="#7a4a2a" stroke-width="6" fill="none" opacity=".6"/><rect x="122" y="372" width="98" height="130" fill="#a9a28c"/><g fill="#3a382f" font-family="PingFang TC" font-size="17"><text x="136" y="398">第一班</text></g><path d="M136 420h70M136 438h70M136 456h54M136 474h64" stroke="#5d594c" stroke-width="3" opacity=".55"/></g>`;
const mist='<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(150,165,175,.16) 62%,transparent 82%)"></div>';
const dawnO='<div style="position:absolute;inset:0;background:linear-gradient(180deg,#8fa3b8 0%,#c9b6a6 42%,#6d7a78 62%,#4a544f 100%);mix-blend-mode:screen;opacity:.72"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,214,170,.18),rgba(150,170,180,.12))"></div>';
const D='filter:brightness(1.5) saturate(.72) hue-rotate(6deg);', N='filter:brightness(.86) saturate(.75);';
const man=(s,x,y,c='#0d0c0d')=>`<g transform="translate(${x} ${y}) scale(${s})"><g fill="${c}"><circle cx="0" cy="0" r="20"/><path d="M-20 -6Q0 -30 21 -5Z"/><path d="M-30 32Q0 14 30 32L36 128H-34Z"/><path d="M-30 122H-2L-6 238H-30ZM4 122H33L32 238H8Z"/><path d="M26 40L76 92L68 102L18 66Z"/></g></g>`;
const S={
 'room/grass':[1000,1000,crop(0,60,420,1000,1000,N)+doorCut(200,300,190)+mist],
 'room/cross':[1000,1000,crop(330,0,470,1000,1000,N)+svg(1000,1000,sign,'filter:brightness(.62)')+mist],
 'room/bridge':[1000,1000,crop(560,330,304,1000,1000,N)+svg(1000,1000,bridge)+mist],
 'room/grass_d':[1000,1000,crop(0,60,420,1000,1000,D)+doorCut(200,300,190)+dawnO],
 'room/cross_d':[1000,1000,crop(330,0,470,1000,1000,D)+svg(1000,1000,sign)+dawnO],
 'room/bridge_d':[1000,1000,crop(560,330,304,1000,1000,D)+svg(1000,1000,bridge,'filter:brightness(1.5)')+dawnO],
 // 水面：喜房倒過來映在溪裡，床底下有一個圓圓的亮東西
 'shot_water':[864,1152,crop(590,480,240,864,1152,'filter:brightness(.55)')+`<div style="position:absolute;left:32px;top:150px;width:800px;height:800px;transform:scaleY(-1);opacity:.8;filter:url(#w) blur(1.2px) brightness(.8) saturate(.8) hue-rotate(-8deg);-webkit-mask-image:radial-gradient(ellipse 60% 64%,#000 70%,transparent 100%)"><img src="${bed}" style="width:100%"><div style="position:absolute;left:46%;top:87.6%;width:58px;height:50px;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 30%,#fffbe9,#cfc6a4 30%,#6d654d 72%);box-shadow:0 0 26px 8px rgba(255,240,190,.38)"></div></div><svg width="0" height="0"><filter id="w"><feTurbulence type="fractalNoise" baseFrequency=".006 .045" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="13"/></filter></svg><div style="position:absolute;inset:0;background:repeating-linear-gradient(178deg,rgba(190,205,215,.05) 0 2px,transparent 2px 17px)"></div>`],
 // 鏡子：裂掉的鏡子裡是溪邊路口，一個男人牽著腳踏車
 'shot_mirror':[864,1152,`<div style="position:absolute;inset:0;overflow:hidden"><img src="${crack}" style="position:absolute;width:2100px;left:-245px;top:-420px;filter:brightness(.8)"></div>
  <div style="position:absolute;left:196px;top:232px;width:414px;height:728px;border-radius:50%;transform:rotate(-9deg);overflow:hidden;opacity:.93;box-shadow:inset 0 0 60px #000"><div style="position:absolute;inset:-60px;transform:rotate(9deg)">${crop(380,60,330,534,848,'filter:brightness(1.05) saturate(.7)')}${svg(534,848,`<g transform="translate(20 470) scale(.36)">${sign.replace(/<g>/,'<g>')}</g>`,'filter:brightness(.6)')}<div style="position:absolute;left:110px;top:420px;width:420px;height:420px;background:radial-gradient(closest-side,rgba(214,176,120,.5),transparent)"></div>${svg(534,848,man(1.12,215,500)+`<g transform="translate(222 590) scale(.72)">${bike()}</g>`)}</div></div>
  <svg width="864" height="1152" style="position:absolute;inset:0"><g stroke="rgba(235,240,245,.62)" stroke-width="2.5" fill="none"><path d="M452 478L300 320M452 478L215 455M452 478L250 690M452 478L390 940M452 478L470 230M452 478L600 390M452 478L615 540"/><path d="M452 478L440 660L560 690L540 590Z" fill="#050505"/></g></svg>`],
 // 結局：天剛亮，石橋上兩個人並肩
 'end':[864,1152,crop(560,330,304,1152,1152,D+'margin-left:-140px;')+dawnO+svg(1152,1152,`<g transform="scale(1.152)">${man(1.1,452,350,'#3d4148')}<g transform="translate(530 366)"><path d="M-21 -14Q0 -36 22 -14L29 46H-29Z" fill="#8f2a30"/><path d="M-31 34Q0 16 31 34L42 250H-42Z" fill="#7c2329"/></g>${bridge.replace(/#4a463d/,'#a9a89f').replace(/#1b1a17/,'#6d6f69')}</g>`,'left:-140px')+'<div style="position:absolute;inset:0;background:rgba(200,195,190,.14)"></div>'],
};
const obj={ // 透明底的物件
 'bike.png':[420,270,`<g transform="translate(10 6)">${bike()}${bundle}</g>`],
 'bike2.png':[420,270,`<g transform="translate(10 6)">${bike()}</g>`],
 'bell.png':[300,300,`<defs><radialGradient id="b" cx=".36" cy=".28"><stop stop-color="#fbf6e2"/><stop offset=".35" stop-color="#b9b19a"/><stop offset=".8" stop-color="#59523f"/><stop offset="1" stop-color="#2e2a20"/></radialGradient></defs><path d="M118 214h64l10 44h-84z" fill="#3c372d"/><ellipse cx="150" cy="205" rx="112" ry="20" fill="#2f2b22"/><path d="M38 200Q42 74 150 70Q258 74 262 200Q150 232 38 200Z" fill="url(#b)"/><circle cx="150" cy="78" r="11" fill="#6a614b"/><path d="M236 206l44 14" stroke="#6d6552" stroke-width="13" stroke-linecap="round"/><g fill="#7a4524" opacity=".5"><circle cx="205" cy="158" r="13"/><circle cx="226" cy="180" r="8"/><circle cx="92" cy="182" r="9"/></g>`],
};
const tk=(p)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 230"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#dcd0a8"/><stop offset="1" stop-color="#bfae7e"/></linearGradient><mask id="m"><rect width="400" height="230" fill="#fff"/>${p?'<circle cx="352" cy="176" r="15" fill="#000"/>':''}</mask></defs>${(p?[0]:[1,0]).map(i=>`<g transform="translate(${i?14:0} ${i?10:0}) rotate(${i?3:-1.5} 200 115)" mask="url(#m)"><rect x="24" y="28" width="340" height="168" fill="url(#g)" stroke="#8a7a50"/><rect x="34" y="38" width="320" height="148" fill="none" stroke="#7c3b2c" stroke-width="2"/><g fill="#3a2c1c" font-family="Songti TC,PMingLiU,serif" text-anchor="middle"><text x="194" y="66" font-size="18" letter-spacing="6">溪洲客運　單程票</text><text x="194" y="108" font-size="32" font-weight="700" letter-spacing="5">石橋 → 臺北</text><text x="194" y="142" font-size="17">民國五十七年十二月十三日</text><text x="194" y="170" font-size="19" fill="#7c3b2c" font-weight="700">第一班　上午 4:45 開</text></g></g>`).join('')}</svg>`;
(async()=>{
 fs.writeFileSync(G+'/tickets.svg',tk(0)); fs.writeFileSync(G+'/ticket1.svg',tk(1));
 const b=await pw.chromium.launch(); 
 await Promise.all([...Object.entries(S).map(async([n,[W,H,h]])=>{const p=await b.newPage({viewport:{width:W,height:H}});await p.setContent(`<body style="margin:0;background:#000;position:relative;width:${W}px;height:${H}px;overflow:hidden">${h}`);await p.waitForTimeout(300);await p.screenshot({path:`${G}/${n}.jpg`,type:'jpeg',quality:82});}),
 ...Object.entries(obj).map(async([n,[W,H,h]])=>{const p=await b.newPage({viewport:{width:W,height:H}});await p.setContent(`<body style="margin:0">${svg(W,H,h)}`);await p.screenshot({path:`${G}/${n}`,omitBackground:true});})]);
 // 總覽
 const p=await b.newPage({viewport:{width:1500,height:1130}});
 const im=(n,t)=>`<img src="${uri(n,t)}" style="height:360px;margin:4px;background:#555">`;
 await p.setContent('<body style="margin:0;background:#222">'+Object.keys(S).map(n=>im(n+'.jpg')).join('')+Object.keys(obj).map(n=>im(n,'image/png').replace('360','150')).join('')+im('tickets.svg','image/svg+xml').replace('360','150')+im('ticket1.svg','image/svg+xml').replace('360','150'));
 await p.waitForTimeout(300); await p.screenshot({path:require('os').tmpdir()+'/picked-sheet.png'}); await b.close(); console.log('ok');
})().catch(e=>{console.error(e.message);process.exit(1)});
