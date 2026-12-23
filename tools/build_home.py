# 產生首頁：python3 tools/build_home.py
# 加新遊戲：games.json 多填一筆（沒有 art 就自動用模組店面，可指定 color、roof 0-4），圖放 img/，再跑一次
import json,os,html,sys
SRC=sys.argv[1] if len(sys.argv)>1 else 'games.json'; OUT=sys.argv[2] if len(sys.argv)>2 else 'index.html' # 可另給資料檔和輸出檔來試排
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
I='#2a2025'
def eye(x,y,r=17,dx=4,dy=4): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/><circle cx="{x+dx}" cy="{y+dy}" r="{r*.5}" fill="{I}" stroke="none"/>'
def sign(x,y,w,h,t,s,fill='#fff',col=I,rot=0): return f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}"/><text x="{x+w/2}" y="{y+h/2+s*.36}" font-size="{s}" fill="{col}">{t}</text></g>'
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

LOGO=open('tools/logo.svg').read()
D=json.load(open(SRC)); S=D['streets']; G=[g for s in S for g in D['games'] if g['street']==s['id']] # 照街排
COL=['#45aef0','#ff9f43','#5cd6b4','#ff6f5e','#8c6cf0','#ffd23f']
lamp=lambda x:f'<path d="M{x} 548V330" stroke-width="10"/><circle cx="{x}" cy="316" r="17" fill="#fff"/>'
cat='<g class="cat"><path d="M1612 548q-22-2-20-26" fill="none" stroke-width="9"/><path d="M1606 550q-4-44 22-44t24 44Z" fill="#fff"/><path d="M1608 510l-4-32 16 10h16l16-10-4 32q-20 14-40 0Z" fill="#fff"/><circle cx="1621" cy="501" r="3" fill="#2a2025" stroke="none"/><circle cx="1635" cy="501" r="3" fill="#2a2025" stroke="none"/></g>'
# 手繪店面：x 起點、寬、店面、站在前面的東西、頂端高度
ART={'mail1':(16,368,mail1,'',126),'mail2':(384,328,mail2,'',70),'shopping':(712,626,shopb,people,142),'nightshade':(1288,324,castle,'',72),'phone':(1612,242,house,cat,176)}
def roof(k,c): return [f'<path d="M12 500V270a108 108 0 0 1 216 0v230Z" fill="{c}"/>',f'<rect x="18" y="230" width="204" height="270" fill="{c}"/><rect x="6" y="206" width="228" height="27" rx="6" fill="#fff"/>',f'<path d="M18 240v-40h33v21h36v-21h66v21h36v-21h33v300H18Z" fill="{c}"/>',f'<rect x="21" y="270" width="198" height="230" fill="{c}"/><path d="M3 278L120 184 237 278Z" fill="#5b3a48"/>',f'<rect x="18" y="240" width="204" height="260" fill="{c}"/><path d="M18 242q26-52 51 0 26-52 51 0 26-52 51 0 26-52 51 0" fill="#fff"/>'][k]
def module(g,i):
    c=g.get('color') or COL[i%len(COL)]; f=min(38,190/len(g['name']))
    return (0,240,roof(g.get('roof',i%5),c)+sign(25,284,190,58,html.escape(g['name']),f)+f'<svg x="39" y="358" width="162" height="108" viewBox="0 0 162 108" preserveAspectRatio="none"><image href="/img/{g["imgs"][0]}" width="162" height="108" preserveAspectRatio="xMidYMid slice"/></svg><rect x="39" y="358" width="162" height="108" fill="none"/>'+('<g transform="rotate(-5 120 412)"><rect x="22" y="394" width="196" height="36" fill="#ffd23f"/><text x="120" y="420" font-size="24">製作中</text></g>' if g.get('soon') else ''),'',184)
tree=lambda x,c,k=1:f'<g transform="translate({x} 548) scale({k})"><path d="M0 0V-120" stroke-width="14"/><circle cx="0" cy="-170" r="74" fill="{c}"/><path d="M-34-186q10-30 38-32" fill="none" stroke="#fff"/></g>'
bush=lambda x,c:f'<path d="M{x} 548a34 34 0 0 1 20-60 46 46 0 0 1 84-4 34 34 0 0 1 26 64Z" fill="{c}"/>'
dead=lambda x,k=1:f'<g transform="translate({x} 548) scale({k} {abs(k)})"><path d="M-16 0q14-90 2-180l-52-66 10-6 52 46 8-86 12 0 2 92 58-58 8 8-60 84q-4 90 14 166Z" fill="#4b3a5c"/></g>'
grave=lambda x,t:f'<path d="M{x} 548v-70a36 36 0 0 1 72 0v70Z" fill="#c9c2d6"/><text x="{x+36}" y="506" font-size="24">{t}</text>'
flag=lambda x,c:f'<path d="M{x} 548V290" stroke-width="10"/><path d="M{x} 296h92l-24 30 24 30h-92Z" fill="{c}"/>'
mount=lambda x,w,h,c:f'<path d="M{x} 510l{w/2}-{h} {w/2} {h}Z" fill="{c}"/><path d="M{x+w*.36} {510-h*.72}l{w*.14}-{h*.28} {w*.14} {h*.28}-{w*.08}-{h*.07}-{w*.06} {h*.07}-{w*.07}-{h*.07}Z" fill="#fff"/>'
ask=lambda x,y,s,rot:f'<g transform="rotate({rot} {x} {y})"><circle cx="{x}" cy="{y}" r="{s}" fill="#ffd23f"/><text x="{x}" y="{y+s*.42}" font-size="{s*1.25}">?</text></g>'
ball=lambda x,y,c:f'<path d="M{x} {y+44}q-14 60 4 {500-y}" fill="none" stroke-width="4"/><ellipse cx="{x}" cy="{y}" rx="36" ry="44" fill="{c}"/>'
DECO={'laugh':(cloud(20,250,1)+ball(250,330,'#ffd23f')+ball(320,280,'#5cd6b4')+tree(110,'#5cd6b4')+bush(330,'#7be3c4'),bush(20,'#7be3c4')+tree(250,'#5cd6b4',1.1)+cloud(340,230,.9)+lamp(420)),
'think':(cloud(190,215,.9)+lamp(90)+ask(90,250,46,-8)+bush(180,'#4fb7a0')+tree(400,'#3fa58f',.9),tree(90,'#3fa58f',1.1)+ask(270,330,38,10)+bush(220,'#4fb7a0')+cloud(330,220,1)),
'scare':(f'<circle cx="110" cy="270" r="52" fill="#ffe9a8"/>'+dead(230,1.05)+grave(330,'RIP')+grave(430,'嗚'),grave(20,'哭')+dead(230,-1.1)+grave(340,'RIP')+dead(470,.8)),
'fight':(mount(0,300,230,'#c9664a')+mount(190,240,150,'#e08a5b')+flag(20,'#8c6cf0')+flag(400,'#ff4b4b'),flag(60,'#ff4b4b')+mount(170,320,250,'#c9664a')+mount(110,200,130,'#e08a5b')+flag(420,'#8c6cf0'))}
deco=lambda s,k:f'<div class="deco" style="--w:520"><svg viewBox="0 0 520 600" aria-hidden="true">{DECO[s][k]}</svg></div>' if s in DECO else ''
total=0
def shop(g,i):
    global total
    x,w,b,front,top=ART[g['art']] if g.get('art') else module(g,i); total+=w
    m=x+w/2
    return f'<a class="shop{" soon" if g.get("soon") else ""}" data-i="{i}" data-s="{g["street"]}" href="/{g["id"]}/" style="--w:{w}" aria-label="{html.escape(g["name"])}"><svg viewBox="{x} 0 {w} 600" aria-hidden="true"><g class="b">{b}</g>{front}<path class="arr" d="M{m-20} {top-46}h40l-20 26Z" fill="#fff"/></svg></a>'
def post(s):
    global total
    total+=132
    return f'<div class="post" id="{s["id"]}" style="--w:132"><svg viewBox="0 0 132 600" aria-hidden="true"><path d="M66 548V300" stroke-width="13"/><path d="M8 236h104l20 38-20 38H8Z" fill="#1b57b5"/><text x="62" y="270" font-size="32" fill="#fff">{s["name"]}</text><text x="62" y="299" font-size="21" fill="#fff">{s["sub"]}</text></svg></div>'
jump=''.join(f'<button data-s="{s["id"]}">{s["name"]}<small>{s["sub"]}</small></button>' for s in S)
lot=lambda s:f'<a class="shop" data-i="{len(G)}" data-s="{s}" href="https://aiqkangber.com/contact" style="--w:170" aria-label="投稿你的遊戲"><svg viewBox="0 0 170 600" aria-hidden="true"><path d="M14 500q6-22 14 0 6-32 16 0 6-18 12 0M112 500q6-26 14 0 6-20 14 0" fill="#5cd6b4"/><path d="M80 508V400" stroke-width="14"/><g class="b"><g transform="rotate(3 80 370)"><rect x="14" y="316" width="134" height="98" rx="8" fill="#e8b878"/><text x="81" y="356" font-size="28">這塊地</text><text x="81" y="392" font-size="28">留給你</text></g></g><path class="arr" d="M60 262h40l-20 26Z" fill="#fff"/></svg></a>'
streets='';widest=2586 # 一條街一個畫面，2586 是電腦版一個畫面的寬度
for s in S:
    total=170; body=post(s)+''.join(shop(g,i) for i,g in enumerate(G) if g['street']==s['id'])+lot(s['id']); widest=max(widest,total)
    streets+=f'<section class="st" data-s="{s["id"]}" aria-label="{s["name"]}">{deco(s["id"],0)}{body}{deco(s["id"],1)}</section>'
e=html.escape
def card(g,i,on):
    imgs=''.join(f'<img src="/img/{f}" width="960" height="600" alt="{e(g["name"])+"遊戲畫面" if k==0 else ""}"{"" if on and k==0 else " loading=lazy"}{" class=on" if k==0 else ""}>' for k,f in enumerate(g['imgs']))
    tag=f'<span class="tag">{"新遊戲" if g.get("new") else e(g["tag"])}</span>'
    return f'<article data-i="{i}"{"" if on else " hidden"}><div class="pic">{imgs}</div><div class="tx"><h2>{e(g["name"])}{tag}</h2><p>{e(g["intro"])}</p><h3>怎麼玩</h3><ol>{"".join(f"<li>{e(h)}</li>" for h in g["how"])}</ol><a class="go" href="/{g["id"]}/">{"製作中，先去門口看看" if g.get("soon") else "進店開始玩"}</a></div></article>'
first=next((i for i,g in enumerate(G) if g.get('new')),0)
cards=''.join(card(g,i,i==first) for i,g in enumerate(G))
cards+=f'<article data-i="{len(G)}" hidden><div class="pic ad"><b>這裡放<br>你的遊戲</b></div><div class="tx"><h2>這塊地留給你</h2><p>之後會開放投稿，大家做的遊戲放同一條街，一起經營。</p><h3>怎麼開店</h3><ol><li>網頁打得開、可以免費玩</li><li>規則還在想，有作品先跟我說</li></ol><a class="go" href="https://aiqkangber.com/contact">我有遊戲想放</a></div></article>'
names='、'.join(g['name'] for g in G)
live=[g for g in G if not g.get('soon')] # 製作中的不算進款數、不進 sitemap
desc=f'{len(live)} 款原創免費網頁小遊戲：陪女友逛街的陪逛模擬器、上班偷玩也像在回信的信箱解謎、戰棋卡牌。不用下載、不用註冊，打開瀏覽器就能玩。'
ld=json.dumps({'@context':'https://schema.org','@type':'WebSite','name':'17kuku','alternateName':'17kuku 一起哭哭','url':'https://17kuku.aiqkangber.com/','inLanguage':'zh-Hant','description':desc,'publisher':{'@type':'Organization','@id':'https://aiqkangber.com/#organization','name':'Q kangber','url':'https://aiqkangber.com'}},ensure_ascii=False)
open(OUT,'w').write(f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>免費網頁小遊戲，不用下載點開就玩｜17kuku 一起哭哭</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://17kuku.aiqkangber.com/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="17kuku">
<meta property="og:locale" content="zh_TW">
<meta property="og:url" content="https://17kuku.aiqkangber.com/">
<meta property="og:title" content="免費網頁小遊戲，不用下載點開就玩｜17kuku 一起哭哭">
<meta property="og:description" content="陪女友逛街、信箱解謎、戰棋卡牌。不用下載，點開就能玩。">
<meta property="og:image" content="https://17kuku.aiqkangber.com/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ff8fab">
<link rel="icon" type="image/png" href="/icon.png">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="stylesheet" href="/site.css">
<script type="application/ld+json">{ld}</script>
<script src="/stats.js" defer></script>
</head>
<body>
<div id="top" style="--total:{widest}">
  <header>
    <h1><button id="logo" aria-label="17kuku，按一下會哭更大聲">{LOGO}</button></h1>
    <p>一起哭哭。免費網頁小遊戲，點開就能玩。</p>
    <button id="lucky">隨便玩一款</button>
  </header>
  <main id="board" aria-live="polite">{cards}</main>
  <nav id="walk" aria-label="哭哭街，每間店是一款遊戲"><div id="street">{streets}</div></nav>
  <canvas id="sea" aria-hidden="true"></canvas>
  <div id="jump" aria-label="跳到哪條街">{jump}</div>
  <footer><a href="https://aiqkangber.com/"><img src="/img/qkangber.png" width="34" height="34" alt="">Q kangber AI 工作室的姊妹站</a></footer>
</div>
<script src="/site.js"></script>
</body>
</html>
""")
if OUT=='index.html':
    U='https://17kuku.aiqkangber.com/'
    open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc></url>\n' for u in [U]+[U+g['id']+'/' for g in live])+'</urlset>\n')
    open('robots.txt','w').write(f'User-agent: *\nAllow: /\n\nSitemap: {U}sitemap.xml\n')
print(len(G),'款，最寬的街',widest)
