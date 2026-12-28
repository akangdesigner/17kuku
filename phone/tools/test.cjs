const {chromium}=require(process.env.HOME+'/.npm/_npx/48b1ca104c3549f4/node_modules/playwright-core');
const U='http://127.0.0.1:8772/room.html', OUT=require('os').tmpdir()+'/picked-shots/'; require('fs').mkdirSync(OUT,{recursive:true});
const VP={mob:{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1},desk:{viewport:{width:1440,height:800}}};
const bad=[]; const ok=(c,m)=>{ if(!c) bad.push(m); console.log((c?'✓ ':'✗ ')+m); };
async function open(b,vp,j){const c=await b.newContext(VP[vp]);const p=await c.newPage();p.setDefaultTimeout(9000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errs.push(r.status()+' '+r.url())});await p.goto(U+(j?'?jump='+j:''));await p.waitForTimeout(900);return{c,p,errs}}
const F=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('picked-room-v1')).f);
const say=(p,t)=>p.waitForFunction(t=>{const s=document.getElementById('say');return s.classList.contains('on')&&s.textContent.includes(t)},t);
// 真的用座標點，會被蓋住就點不到
async function hs(p,wall,act){ // 等換牆滑完，必要時先把畫面拖到看得到
  await p.waitForFunction(w=>!document.querySelector('.w-'+w).getAnimations().some(a=>a.playState==='running'&&!a.animationName&&!a.transitionProperty),wall);
  const loc=p.locator(`.w-${wall}:not(.hide) .hs`); const n=await p.evaluate(([w,a])=>{const e=[...document.querySelectorAll('.w-'+w+' .hs')];return e.map(x=>+x.dataset.j)},[wall]);
  const idx={grass:{back:0,bike:1},cross:{sign:0,lamp:1,bike:2},bridge:{mid:0,water:1,bike:2},bed:{under:5},desk:{clock:0},mirror:{mirror:1},door:{door:0}}[wall][act];
  const el=p.locator(`.w-${wall} .hs[data-j="${idx}"]`); const W=p.viewportSize().width;
  for(let i=0;i<4;i++){const b=await el.boundingBox();if(!b)throw Error('看不到 '+wall+'/'+act);const x=b.x+b.width/2;if(x>45&&x<W-45)break;const d=x<=45?150:-150;if(W<500){p._cdp=p._cdp||await p.context().newCDPSession(p);const t=(type,x)=>p._cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y:250}]});await t('touchStart',W/2);for(let q=1;q<5;q++)await t('touchMove',W/2+d*q/4);await t('touchEnd')}else{await p.mouse.move(W/2,250);await p.mouse.down();await p.mouse.move(W/2+d,250,{steps:4});await p.mouse.up();}await p.waitForTimeout(80);}
  const b=await el.boundingBox();const x=b.x+b.width/2;
  for(const dy of [0,-.3,.3]){const y=b.y+b.height*(.5+dy);const hit=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.closest('.hs')?.dataset.j},[x,y]);if(hit===String(idx)){await (W<500?p.touchscreen.tap(x,y):p.mouse.click(x,y));await p.waitForTimeout(150);return}}
  const h=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.id||e.className)},[x,b.y+b.height/2]);throw Error(`${wall}/${act} 被 ${h} 蓋住`)}
const ch=async(p,t)=>{await p.locator('#say.on .ch button',{hasText:t}).first().click();await p.waitForTimeout(150)};
const turn=async(p,to)=>{for(let i=0;i<4;i++){if(await p.evaluate(t=>!document.querySelector('.w-'+t).classList.contains('hide'),to))return;await p.click('#tr');await p.waitForTimeout(80)}throw Error('轉不到 '+to)};
const shoot=async p=>{await p.click('#ph');const f=p.frameLocator('#phf');await f.locator('#home [data-o="cam"], #home .dock [data-o="cam"]').first().click({timeout:3000}).catch(()=>{});return f};
const cam=async p=>{ // 走控制中心的相機
  await p.evaluate(()=>document.getElementById('phf').contentWindow.document.getElementById('ccc').click());await p.waitForTimeout(500);await p.click('#shut');await p.waitForTimeout(1100)};
const photo=async(p,id)=>{const f=p.frames().find(f=>f.url().includes('index.html'));await p.click('#ph');await p.waitForTimeout(400);
  if(await f.locator('#home:not(.hide)').count()===0)await f.locator('#bar').click();await p.waitForTimeout(300);
  await f.locator('#home [data-o="photos"]').first().click();await f.locator(`#pbody img[src*="${id}"]`).click();await p.waitForTimeout(500);return f};
const down=async p=>{await p.locator('#down').click();await p.waitForTimeout(600)};
const MID={bank:1,seen:1,water:1,flip:1,saidFlip:1,bell:1,glassp:1,at:'grass'};
async function full(b,vp,part){const {c,p,errs}=await open(b,vp,part===3?'clock':'river');
 if(part===2){await p.evaluate(m=>{const k='picked-room-v1',r=JSON.parse(localStorage.getItem(k));Object.assign(r.f,m);localStorage.setItem(k,JSON.stringify(r))},MID);await p.reload();await p.waitForTimeout(900)}const S=n=>p.screenshot({path:`${OUT}${vp}-${n}.png`});const T=m=>`[${vp} ${part}] ${m}`;
 try{
  if(part===1){
  await hs(p,'door','door');await ch(p,'打開門');await p.waitForFunction(()=>document.body.classList.contains('river'),null,{timeout:12000});await p.waitForTimeout(500);await S('0title');await say(p,'撿到手機');await S('1grass');
  await hs(p,'grass','bike');await say(p,'車鈴不見了');await S('2bike');await ch(p,'先不要');
  await hs(p,'grass','back');await ch(p,'回房間');await turn(p,'bed');await hs(p,'bed','under');ok(!(await F(p)).bell,T('沒翻照片前拿不到車鈴'));
  await turn(p,'desk');await hs(p,'desk','clock');await ch(p,'用小鑰匙');await p.locator('[data-v="1"]').click();await p.waitForTimeout(1200);ok((await p.locator('#dlh').textContent()).includes('自己退回'),T('給票前時鐘會退回'));await p.click('#ov .ovx');
  await turn(p,'door');await hs(p,'door','door');await ch(p,'走出去');
  await turn(p,'cross');await S('3cross');await hs(p,'cross','sign');await turn(p,'bridge');await hs(p,'bridge','water');await S('4bridge');
  await cam(p);await say(p,'水面也拍到了');ok((await F(p)).water,T('拍到水面'));
  let f=await photo(p,'shot_water');await S('5water');await f.locator('#vfl').click();await p.waitForTimeout(700);await S('6flip');await down(p);await say(p,'床底下');ok((await F(p)).flip,T('翻轉後看懂'));
  await turn(p,'grass');await hs(p,'grass','back');await ch(p,'回房間');await turn(p,'bed');await hs(p,'bed','under');await S('7bell');await p.click('#ov .ovx');await say(p,'梳妝台');
  await turn(p,'mirror');await hs(p,'mirror','mirror');await cam(p);await say(p,'照到的不是這個房間');f=await photo(p,'shot_mirror');await S('8mirror');await down(p);
  }
  if(part===2){await hs(p,'grass','bike');await ch(p,'裝上車鈴');await hs(p,'grass','bike');await S('9bikemenu');await ch(p,'按車鈴');ok(!(await F(p)).rung,T('草叢按鈴沒反應'));
  await hs(p,'grass','bike');await ch(p,'牽到石橋');await hs(p,'bridge','bike');await ch(p,'按車鈴');ok(!(await F(p)).rung,T('橋上按鈴沒反應'));await S('10bridgebike');
  await hs(p,'bridge','bike');await ch(p,'牽到路口');await hs(p,'cross','bike');await ch(p,'按車鈴');ok((await F(p)).rung,T('路口按鈴她回頭'));await S('11ring');
  await turn(p,'bridge');await p.waitForTimeout(2800);await hs(p,'bridge','mid');await S('12her');await ch(p,'我是');await p.waitForTimeout(700);ok(await p.locator('#bad.on').count()===1,T('答「我是」＝壞結局'));await S('13bad');
  await p.click('#badx');await p.waitForTimeout(1500);ok(await p.evaluate(()=>!document.querySelector('.w-bridge').classList.contains('hide')),T('再試一次回到橋上'));
  await hs(p,'bridge','mid');await ch(p,'孫子');await p.waitForTimeout(3900);ok(!(await F(p)).gave,T('沒有車票不能給'));
  await turn(p,'cross');await hs(p,'cross','bike');await ch(p,'布包');await ch(p,'割開');await S('14tix');await p.click('#ov .ovx');
  await turn(p,'bridge');await hs(p,'bridge','mid');await ch(p,'給她');ok((await F(p)).gave,T('給車票'));await say(p,'可是車還沒有來');
  await turn(p,'grass');await hs(p,'grass','back');await ch(p,'回房間');ok(true,T('回得了房間'));}
  if(part===3){await turn(p,'desk');await hs(p,'desk','clock');await ch(p,'用小鑰匙');await p.locator('[data-v="1"]').click();await p.waitForFunction(()=>document.body.classList.contains('dawn'),null,{timeout:16000});ok(true,T('撥到 4:45 天亮'));
  await turn(p,'door');await hs(p,'door','door');await ch(p,'走出去');await say(p,'腳踏車不見了');await p.waitForTimeout(1600);await S('15dawn');await turn(p,'bridge');await p.waitForTimeout(500);await S('16dawnbridge');await hs(p,'bridge','mid');await p.click('#ov .ovx');
  await p.waitForTimeout(2200);await S('17msg');await p.waitForTimeout(18500);f=await photo(p,'end');await S('18end');await p.waitForFunction(()=>document.querySelector('#nt .che h2')?.textContent.includes('完'),null,{timeout:20000});await p.waitForTimeout(1200);await S('19fin');ok(true,T('真結局'));}
 }catch(e){await S('FAIL'+part);ok(false,T(e.message.split('\n').slice(0,4).join(' ')+' '+(e.stack.match(/t\.cjs:\d+/g)||[]).slice(-1)))}
 ok(!errs.length,T('沒有程式錯誤 '+errs.join('|')));await c.close()}
async function ch1(b,j){const {c,p,errs}=await open(b,'mob',j);const T=m=>`[第一章 ${j||'標題'}] ${m}`;try{
 if(j==='letter'){await p.waitForTimeout(600);await p.locator('.w-desk .hs[data-j="3"]').click();await ch(p,'打開');await p.click('#ov .ovx');await p.click('#ov .ovx');await cam(p);const f=await photo(p,'letter_wet');await f.locator('#vbr').fill('100');await down(p);await turn(p,'door');await hs(p,'door','door');await ch(p,'泡過水');await p.waitForFunction(()=>JSON.parse(localStorage.getItem('picked-room-v1')).f.open);await p.waitForFunction(()=>document.getElementById('say').textContent.includes('門沒有鎖了')&&!document.querySelector('#nt.on'),null,{timeout:22000});await hs(p,'door','door');await ch(p,'打開門');await p.waitForFunction(()=>document.body.classList.contains('river'),null,{timeout:12000});ok(true,T('抽屜→真信→走到溪邊'))}
 else if(j==='mirror'){await p.waitForTimeout(800);await cam(p);await p.waitForFunction(()=>document.body.classList.contains('shardon'));await p.waitForTimeout(8000);ok((await F(p)).broke,T('拍鏡子會裂'))}
 else if(j==='hb'){await p.waitForTimeout(5200);ok((await F(p)).hb,T('紅包推進來'))}
 else if(j==='door'){await turn(p,'door');await hs(p,'door','door');await p.waitForTimeout(3800);await ch(p,'不出聲');ok(true,T('敲門'))}
 else {await p.locator('[data-t=new]').click();await p.waitForTimeout(3200);ok(await p.locator('#title.on').count()===0,T('新遊戲可開始'))}
 }catch(e){await p.screenshot({path:`${OUT}ch1-${j}-FAIL.png`});ok(false,T(e.message.split('\n').slice(0,4).join(' ')))}
 ok(!errs.length,T('沒有程式錯誤 '+errs.join('|')));await c.close()}
(async()=>{const b=await chromium.launch();const only=process.argv[2];
 await Promise.all([...(only==='mob'?[full(b,'mob',1),full(b,'mob',2)]:[1,2,3].flatMap(k=>[full(b,'mob',k),full(b,'desk',k)])),...(only?[]:['letter','mirror','hb','door',''].map(j=>ch1(b,j)))]);await b.close();console.log(bad.length?`失敗 ${bad.length}`:'全部通過')})();
