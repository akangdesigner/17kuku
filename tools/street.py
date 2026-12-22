import re
src=open('index.html').read()
logo=src[src.index('<h1>'):src.index('</h1>')+5]
I='#2a2025'
def eye(x,y,r=17,dx=4,dy=4): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/><circle cx="{x+dx}" cy="{y+dy}" r="{r*.5}" fill="{I}" stroke="none"/>'
def sign(x,y,w,h,t,s,fill='#fff',col=I,rot=0): return f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}"/><text x="{x+w/2}" y="{y+h/2+s*.36}" font-size="{s}" fill="{col}">{t}</text></g>'
def shop(cls,href,label,tip,tx,ty,body):
    w=len(tip)*21+44
    return f'<a class="game {cls}" href="{href}" aria-label="{label}"><g class="b">{body}</g><g class="tip"><path d="M{tx-14} {ty+48}l14 20 14-20" fill="#fff"/><rect x="{tx-w/2}" y="{ty}" width="{w}" height="50" rx="16" fill="#fff"/><path d="M{tx-11} {ty+47}h22" stroke="#fff"/><text x="{tx}" y="{ty+32}" font-size="20">{tip}</text></g></a>'
def cloud(x,y,s,c=''): return f'<g class="{c}"><path transform="translate({x} {y}) scale({s})" d="M0 60a30 30 0 0 1 8-58 44 44 0 0 1 82-8 34 34 0 0 1 52 26 21 21 0 0 1-4 40Z" fill="#fff"/></g>'
# 冒牌信箱：戴面罩的大郵筒
mail1='<path d="M40 500V290a160 160 0 0 1 320 0V500Z" fill="#ff6f5e"/><path d="M58 292a142 142 0 0 1 70-122" fill="none" stroke="#ffb3a6" stroke-width="12"/><path d="M62 236q138-34 276 0l-6 62q-62 26-104-14-28-20-56 0-42 40-104 14Z" fill="#2a2025"/>'+eye(134,266,23,8,2)+eye(266,266,23,8,2)+'<g class="letter"><path d="M118 336h164v-22l-26-26" fill="none" stroke="none"/><rect x="128" y="322" width="144" height="58" rx="5" fill="#fff"/><path d="M130 326l70 34 70-34" fill="none"/></g><rect x="104" y="312" width="192" height="22" rx="11" fill="#2a2025"/>'+sign(76,398,248,66,'冒牌信箱',44)+'<path d="M40 484h320" />'
# 內鬼信箱：只有一扇窗亮著
w=''
for r in range(3):
    for c in range(3):
        x,y=428+c*84,150+r*70
        if (r,c)==(1,1): w+=f'<rect class="lit" x="{x}" y="{y}" width="64" height="50" rx="5" fill="#ffd23f"/><path d="M{x+12} {y+48}q0-18 14-18a12 12 0 1 1 14 0q12 0 12 18Z" fill="{I}" stroke="none"/><g fill="#ff4b4b" stroke="none"><circle cx="{x+28}" cy="{y+20}" r="3"/><circle cx="{x+38}" cy="{y+20}" r="3"/></g>'
        else: w+=f'<rect x="{x}" y="{y}" width="64" height="50" rx="5" fill="#1f7f72"/>'+(f'<g class="peek" fill="#fff" stroke="none"><circle cx="{x+22}" cy="{y+32}" r="6"/><circle cx="{x+42}" cy="{y+32}" r="6"/></g>' if (r,c) in((0,2),(2,0)) else f'<path d="M{x+12} {y+36}l22-24" stroke="#6fe0c6" stroke-width="5"/>')
mail2='<path d="M470 118v-44M470 74h52l-12 14 12 14h-52" fill="#ff6f5e"/><rect x="404" y="118" width="280" height="382" rx="10" fill="#5cd6b4"/><rect x="392" y="106" width="304" height="26" rx="8" fill="#fff"/>'+w+sign(420,360,248,64,'內鬼信箱',44)+'<path d="M500 500v-62h88v62M544 438v62" fill="#bdf3e4"/>'
# 陪逛模擬器：百貨公司
aw=''.join(f'<path d="M{722+i*46.5} 336h46.5v40a23.2 23.2 0 0 1-46.5 0Z" fill="{"#ff5f8a" if i%2 else "#fff"}"/>' for i in range(12))
lips=''.join(f'<rect x="{x}" y="456" width="22" height="30" fill="#2a2025"/><path d="M{x+3} 456v-24l16-10v34Z" fill="{c}"/>' for x,c in((776,'#e0324f'),(808,'#ff7fa0'),(840,'#b3304e'),(872,'#ff9b7a')))
bags=''
y=402
for i,(wd,c) in enumerate(((60,'#ff5f8a'),(50,'#45aef0'),(56,'#fff'),(44,'#5cd6b4'),(50,'#ff6f5e'),(40,'#8c6cf0'))):
    hh=[38,32,36,30,34,30][i]; y-=hh; bags+=f'<g transform="rotate({[2,-4,3,-5,4,-7][i]} 1000 {y})"><path d="M990 {y}q0-11 10-11t10 11" fill="none"/><rect x="{1000-wd/2}" y="{y}" width="{wd}" height="{hh}" rx="4" fill="{c}"/></g>'
shopb='<rect x="735" y="160" width="530" height="340" rx="10" fill="#ffd23f"/><rect x="716" y="146" width="568" height="30" rx="8" fill="#fff"/><rect x="760" y="396" width="150" height="92" rx="6" fill="#bfe9ff"/><rect x="1090" y="396" width="150" height="92" rx="6" fill="#bfe9ff"/><path d="M1108 486l14-44-12-32h34l-12 32 14 44Z" fill="#ff5f8a"/>'+lips+'<path d="M925 500V392h150v108M1000 392v108" fill="#fff"/>'+aw+sign(778,206,444,104,'陪逛模擬器',76,'#ff5f8a','#fff')
shopb+=''.join(f'<circle class="bulb" style="animation-delay:{(i%2)*.5}s" cx="{790+i*46.6}" cy="190" r="6" fill="#fff" stroke-width="4"/>' for i in range(10))
people='<g transform="translate(326 0)"><g><path d="M860 548v-34M884 548v-34" /><path d="M838 516l14-54h40l14 54Z" fill="#fff"/><path d="M850 466q22-14 44 0l4 26h-52Z" fill="#ff5f8a"/><path d="M848 474l-22 18 18 8M896 474l22 18-18 8" fill="none"/><path d="M836 472q-10-74 36-74t36 74q-14 6-18-6h-36q-6 12-18 6Z" fill="#6b3a2c"/><circle cx="872" cy="436" r="27" fill="#ffd9bd"/><path d="M845 430q8-24 27-24t27 24q-20-2-30-12-6 10-24 12Z" fill="#6b3a2c"/><path d="M856 430l12 6M888 430l-12 6M864 452q8-7 16 0" stroke-width="4" fill="none"/><circle cx="863" cy="441" r="3" fill="#2a2025" stroke="none"/><circle cx="881" cy="441" r="3" fill="#2a2025" stroke="none"/></g><path class="huff" d="M912 408l14-10M914 422h18M906 394l6-16" stroke="#ff4b4b" fill="none"/>'
people+='<g transform="translate(-38 0)"><path d="M990 548v-40M1012 548v-40" stroke-width="12"/><path d="M976 516v-52q24-16 50 0v52Z" fill="#4a7fe0"/><circle cx="1001" cy="430" r="26" fill="#ffd9bd"/><path d="M976 424q4-22 25-22t25 22Z" fill="#2a2025"/><circle cx="992" cy="434" r="3" fill="#2a2025" stroke="none"/><circle cx="1010" cy="434" r="3" fill="#2a2025" stroke="none"/><path d="M994 446q7-6 14 0" stroke-width="4" fill="none"/><path d="M978 470q-26-20-12-66M1024 470q26-20 12-66" fill="none" stroke-width="9"/><g class="bags">'+bags+'</g></g></g>'
# 夜影傭兵團：城堡
bat='M1342 262v-34h32v18h28v-18h32v18h32v-18h32v18h28v-18h32v34Z'
def tower(x): return f'<rect x="{x}" y="212" width="76" height="288" fill="#8c6cf0"/><path d="M{x-12} 214L{x+38} 104 {x+88} 214Z" fill="#37277d"/><path d="M{x+38} 104V76h34l-9 10 9 10h-34" fill="#ffd23f"/><path d="M{x+26} 288v-26a12 12 0 0 1 24 0v26Z" fill="#ffd23f"/>'
castle=f'<path d="{bat}" fill="#7455dd"/><rect x="1342" y="258" width="216" height="242" fill="#7455dd"/><path d="M1396 500v-66a54 54 0 0 1 108 0v66Z" fill="#1d1440"/><g class="peek" fill="#ffd23f" stroke="none"><path d="M1420 446l24 10-20 8ZM1480 446l-24 10 20 8Z"/></g>'+tower(1296)+tower(1528)+sign(1316,300,268,66,'夜影傭兵團',42,'#37277d','#ffd23f')+'<path d="M1384 270h22M1470 278h24M1376 400h-22M1540 420h-24" stroke="#4b34a5"/>'
# 撿到的手機：封起來的老屋
house='<g transform="rotate(-2 1730 500)"><path d="M1780 230v-50h26v72" fill="#5b1a24"/><rect x="1644" y="280" width="184" height="222" fill="#b23344"/><path d="M1624 290L1736 186 1848 290Z" fill="#4a2a3a"/><rect x="1710" y="236" width="50" height="38" fill="#ff4b4b" class="lit"/><rect x="1728" y="242" width="15" height="27" rx="3" fill="#2a2025" stroke-width="2"/><path d="M1700 500v-84h72v84" fill="#5b1a24"/><g fill="#d9a066"><rect x="1660" y="376" width="152" height="0"/><path d="M1688 432l96 14-2 16-96-14ZM1686 474l98-20 3 16-98 20Z"/></g></g>'+sign(1640,322,196,56,'撿到的手機',34,'#fff',I,-5)+'<g transform="rotate(4 1736 404)"><rect x="1634" y="390" width="204" height="32" fill="#ffd23f"/><text x="1736" y="414" font-size="22" letter-spacing="8">製作中製作中</text></g>'
lot='<path d="M1864 500q6-22 14 0 6-32 16 0 6-18 12 0M1950 500q6-26 14 0 6-20 14 0" fill="#5cd6b4"/><path d="M1920 508V400" stroke-width="14"/>'+'<g transform="rotate(3 1922 370)"><rect x="1860" y="322" width="126" height="92" rx="8" fill="#e8b878"/><text x="1923" y="360" font-size="26">這塊地</text><text x="1923" y="394" font-size="26">留給你</text></g>'
sky=''.join(f'<path d="{d}" fill="#ff7599" stroke="none"/>' for d in('M0 500V330h70v-60h90v80h110V210h100v90h90V170h80v120h90V260h110v90h200v-60h120v-90h90v110h110V180h90v90h120V230h90v80h110v-90h110v80h80v200Z',))
scene=f'''<svg id="scene" viewBox="0 0 2000 600" role="group" aria-label="哭哭街，每間店是一款遊戲">
{sky}{cloud(90,30,.8,'c1')}{cloud(1590,20,.7,'c2')}
<g class="pole" stroke-width="16"><path d="M800 150v-74M1000 150v-74M1200 150v-74" /></g>
<path d="M-10 500H2010V610H-10Z" fill="#fff0d4"/><path d="M-10 556H2010" stroke-width="5"/><path d="M130 500l-16 56M420 500l-10 56M710 500l-6 56M1290 500l6 56M1610 500l12 56M1850 500l16 56" stroke="#e5c99b" stroke-width="4"/>
{shop('','/mail1/','冒牌信箱','有人盜用你的帳號栽贓你',215,62,mail1)}
{shop('','/mail2/','內鬼信箱','離職同事的信箱不太對勁',548,30,mail2)}
{shop('','/shopping/','陪逛模擬器','陪她逛到打烊就算贏',1000,86,shopb)}
{shop('','/nightshade/','夜影傭兵團','帶一隊傭兵，一格一格打過去',1446,24,castle)}
{shop('soon','/phone/','撿到的手機，製作中','枕頭旁有一支不是你的手機',1736,110,house)}
{shop('soon','https://aiqkangber.com/contact','投稿你的遊戲','有做遊戲就來開店',1880,240,lot)}
<g><path d="M712 548V330" stroke-width="10"/><circle cx="712" cy="316" r="17" fill="#fff"/></g>
<a href="/shopping/" class="who" tabindex="-1" aria-hidden="true">{people}</a>
<g class="cat"><path d="M1612 548q-22-2-20-26" fill="none" stroke-width="9"/><path d="M1606 550q-4-44 22-44t24 44Z" fill="#fff"/><path d="M1608 510l-4-32 16 10h16l16-10-4 32q-20 14-40 0Z" fill="#fff"/><circle cx="1621" cy="501" r="3" fill="#2a2025" stroke="none"/><circle cx="1635" cy="501" r="3" fill="#2a2025" stroke="none"/></g>
</svg>'''
head=src[:src.index('<body>')].replace('<link rel="stylesheet" href="/site.css">','<meta name="robots" content="noindex">\n<link rel="stylesheet" href="/street.css">')
open('street.html','w').write(head+f'''<body>
<header id="top">
  <p class="tagline">一起哭哭。免費小遊戲，點開就能玩。</p>
  <p class="hint">← 左右滑，逛逛這條街 →</p>
  <div id="walk">{scene}</div>
  {logo}
  <canvas id="sea" aria-hidden="true"></canvas>
  <button id="lucky">隨便玩一款</button>
</header>
<script src="/street.js"></script>
</body>
</html>
''')
js=open('site.js').read()
js=js[:js.index('// 遊戲畫面輪播')].replace('level = H - Math.min(74, H * .13)','level = H - 98').replace('.href; };',".getAttribute('href'); };")
js+='''// 手機版：街道左右滑，一開始停在正中間那間
const walk = $('#walk'); walk.scrollLeft = (walk.scrollWidth - walk.clientWidth) / 2 + 60;
'''
open('street.js','w').write(js)
open('street.css','w').write('''*{box-sizing:border-box;margin:0}
:root{--ink:#2a2025;--pink:#ff8fab;--yellow:#ffd23f}
html{background:#45aef0}
body{color:var(--ink);font:800 16px/1.6 "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;overflow-x:hidden}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}
:focus-visible{outline:4px solid var(--yellow);outline-offset:4px;border-radius:14px}
#top{position:relative;overflow:hidden;background:linear-gradient(#ff8fab,#ffb8a8 85%);height:100svh;min-height:calc(41vw + 80px)}
#sea{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
#walk{position:absolute;z-index:1;pointer-events:none;left:0;right:0;bottom:70px}
#scene{display:block;width:100%;overflow:visible;stroke:var(--ink);stroke-width:6;stroke-linejoin:round;stroke-linecap:round}
#scene text{stroke:none;text-anchor:middle;font-weight:900}
#scene [fill="none"]{fill:none}
h1{position:absolute;left:0;right:0;bottom:calc(70px + 25.1vw);pointer-events:none}
#logo{display:block;width:46vw;margin:auto;padding:0;pointer-events:auto;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#logo svg{display:block;width:100%;overflow:visible}
#logo:active svg{transform:scale(.97,.94);transform-origin:50% 100%}
.sob svg{animation:sob .16s linear 7}
@keyframes sob{25%{transform:translate(-5px,2px) rotate(-.6deg)}75%{transform:translate(5px,-2px) rotate(.6deg)}}
.tagline{position:absolute;bottom:calc(70px + 39.2vw);left:16px;right:16px;text-align:center;font-size:clamp(16px,1.35vw,22px)}
#lucky{position:absolute;z-index:3;left:50%;bottom:20px;margin-left:-105px;width:210px;height:62px;background:var(--yellow);border:5px solid var(--ink);border-radius:12px 12px 44px 44px;font-weight:900;font-size:21px;animation:boat 3.4s ease-in-out infinite}
#lucky:hover{background:#ffe27a}
@keyframes boat{0%,100%{transform:rotate(-2.5deg)}50%{transform:translateY(-6px) rotate(2.5deg)}}
.hint{display:none}
.b,.bags,.letter,.cat{transform-box:fill-box;transform-origin:50% 100%}
.game,.who{pointer-events:auto}
.b{transition:transform .28s cubic-bezier(.3,1.9,.5,1)}
.tip{opacity:0;transform:translateY(10px);transition:.18s;pointer-events:none}
.game:focus-visible{outline:none}
.game:hover .b,.game:focus-visible .b{transform:scale(1.03,1.055)}
.game:hover .tip,.game:focus-visible .tip{opacity:1;transform:none}
.bags{animation:sway 2.6s ease-in-out infinite}
@keyframes sway{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}
.letter{animation:post 4s ease-in-out infinite}
@keyframes post{0%,60%,100%{transform:none}75%{transform:translateY(10px)}}
.lit{animation:lit 5s steps(1) infinite}
@keyframes lit{0%,86%,92%,100%{opacity:1}84%,90%{opacity:.35}}
.peek{animation:peek 4.5s steps(1) infinite}
@keyframes peek{0%,92%{opacity:1}94%{opacity:0}98%{opacity:1}}
.bulb{animation:bulb 1s steps(1) infinite}
@keyframes bulb{50%{fill:#ff9f1c}}
.c1,.c2{animation:drift 14s ease-in-out infinite alternate}.c2{animation-direction:alternate-reverse}
@keyframes drift{to{transform:translateX(50px)}}
@media(max-width:900px){
 #top{min-height:600px}
 #walk{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding-top:70px;pointer-events:auto}#walk::-webkit-scrollbar{display:none}
 #scene{width:1500px}.pole,.c1{display:none}.tagline{bottom:auto;top:16px}
 .hint{display:block;position:absolute;left:0;right:0;top:calc(min(26.6vw,150px) + 72px);text-align:center;font-size:15px}
 h1{bottom:auto;top:54px;z-index:1}#logo{width:min(92vw,520px)}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
''')
