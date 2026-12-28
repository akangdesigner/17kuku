// 產生寬幅牆面的動態遮罩：紅＝遠近、綠＝會飄的布、藍＝水。node tools/mask.cjs（要先開 8772）
const {chromium}=require(process.env.HOME+'/Desktop/qkangber/.xlab-w12/node_modules/playwright-core'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}),p=await b.newPage();await p.goto('http://127.0.0.1:8772/tools/');
for(const id of ['bed','bridge']){const u=await p.evaluate(async id=>{const W=950,H=534,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},im=new Image();im.src='/img/room/'+id+'_w.jpg';await im.decode();
 const poly=(g,col,pts)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},v=x=>`rgb(${x*255|0},0,0)`;
 const dc=mk(),d=dc.getContext('2d'),gr=(y0,y1,a,b)=>{const g=d.createLinearGradient(0,y0,0,y1);g.addColorStop(0,v(a));g.addColorStop(1,v(b));d.fillStyle=g;d.fillRect(0,y0,W,y1-y0)};
 const S=mk(),sg=S.getContext('2d');sg.drawImage(im,0,0,W,H);const px=sg.getImageData(0,0,W,H).data;
 if(id=='bed'){gr(0,66,.85,.25);gr(66,450,.25,.25);gr(450,H,.3,1);d.fillStyle=v(.62);d.fillRect(238,60,472,412);d.fillStyle=v(.3);poly(d,v(.3),[[455,130],[325,240],[325,325],[620,325],[620,240]]);d.fillStyle=v(.62);d.fillRect(712,320,66,150);d.fillStyle=v(.8);d.fillRect(440,0,48,112)}
 else{gr(0,H,.02,.02);poly(d,v(.18),[[0,60],[330,60],[420,20],[W,0],[W,H],[0,H]]);gr(330,H,.4,.8);poly(d,v(.45),[[0,265],[60,205],[460,185],[910,215],[W,265],[W,390],[880,350],[640,275],[440,285],[230,372],[0,390]]);poly(d,v(.9),[[0,330],[200,372],[330,400],[480,455],[620,H],[0,H]])}
 const cc=mk(),c=cc.getContext('2d'),o=c.createImageData(W,H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,r=px[i],g=px[i+1];let G=0,B=0;
  if(id=='bed'){const red=r>55&&r>g*2.1;const cl=x>238&&x<716&&y>72&&y<455;if(red&&cl&&!(x>284&&x<674&&y>320))G=255*Math.min(1,(y-72)/90)*Math.min(1,Math.max(0,(x-258)/25))*Math.min(1,Math.max(0,(692-x)/25))}
  else{const under=x>232&&y>(x<440?372-(x-232)*.42:x<640?285:275+(x-640)*.36)&&y>300,grass=y>372+Math.max(0,(x-200))*.38;if(under&&!grass)B=255;if(y<165&&y>20&&x>340)G=70}
  o.data[i]=0;o.data[i+1]=G;o.data[i+2]=B;o.data[i+3]=255}
 c.putImageData(o,0,0);const out=mk(),q=out.getContext('2d');q.globalCompositeOperation='lighter';q.filter='blur(5px)';q.drawImage(dc,0,0);q.filter='blur('+(id=='bed'?2:5)+'px)';q.drawImage(cc,0,0);return out.toDataURL('image/jpeg',.9)},id);fs.writeFileSync(`img/room/${id}_m.jpg`,Buffer.from(u.split(',')[1],'base64'))}
await b.close()})();
