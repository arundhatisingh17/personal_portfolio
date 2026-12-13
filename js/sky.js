const mkc=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},c01=v=>Math.max(0,Math.min(1,v));
/* ---------- animated dusk sky wallpaper (original pixel art, drawn in code) ---------- */
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const SKY={grad:["#8d86d8","#a898e2","#c8a8e2","#e8b6d8","#f7c2c6","#fcd6b8"].map(hex),far:["#a892dc","#c4a2e0","#e0aed8"].map(hex),near:["#9c88d2","#bb9cda","#e3abd0","#f8c8d4","#fff1e6"].map(hex),sea:["#8f8cd6","#817ecc","#7572c4"].map(hex),warm:hex("#fbd0c0"),land:hex("#4a3357"),land2:hex("#3b2a33"),moon:hex("#fff4e2"),light:"#f8dc86",star:"#fff6e6",glint:"#fff1e6"};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hsh=(x,y,s=0)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^s;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
function tileNoise(seed){const sm=t=>t*t*(3-2*t);return(x,y,per)=>{const x0=Math.floor(x),y0=Math.floor(y),fx=sm(x-x0),fy=sm(y-y0),xa=((x0%per)+per)%per,xb=(xa+1)%per,a=hsh(xa,y0,seed),b=hsh(xb,y0,seed),c=hsh(xa,y0+1,seed),d=hsh(xb,y0+1,seed);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}}
const putPx=(im,x,y,c)=>{if(x<0||y<0||x>=im.width||y>=im.height)return;const i=(y*im.width+x)*4,d=im.data;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255};
function cloudLayer(GW,hor,o){
 const TW=o.cs*Math.ceil(GW*1.5/o.cs),per=TW/o.cs,c=mkc(TW,hor),g=c.getContext("2d"),im=g.createImageData(TW,hor),n=tileNoise(o.seed),C=o.cols;
 const f=(x,y)=>{let s=0,a=.5,q=1;for(let k=0;k<4;k++){s+=a*n(x/o.cs*q,y/o.cs*q*1.9,per*q);a*=.5;q*=2}return s/.9375};
 for(let y=0;y<hor;y++){const yy=y/hor,env=Math.exp(-(((yy-o.yc)/o.spread)**2));for(let x=0;x<TW;x++){
  const v=f(x,y),d=c01((v*(.4+.6*env)-o.th)/.14);if(d<=BAYER[(y&3)*4+(x&3)])continue;
  const lit=c01(.52+(v-f(x+3,y-4))*4.5+(d-.5)*.2-(yy-o.yc)*1.1),t=lit*(C.length-1),i=Math.min(C.length-1,Math.floor(t));
  putPx(im,x,y,C[Math.min(C.length-1,i+((t-i)>BAYER[((y+2)&3)*4+((x+1)&3)]?1:0))])}}
 g.putImageData(im,0,0);return{c,TW,speed:o.speed}}
function buildSky(){
 const cv=$("#wall"),desk=$("#desk"),W=desk.clientWidth,H=desk.clientHeight;if(!W||!H)return null;
 const P=W<=640?3:4,GW=Math.ceil(W/P),GH=Math.ceil(H/P),hor=Math.round(GH*.76),seaH=GH-hor,rnd=mulberry(20261210),B=(x,y)=>BAYER[(y&3)*4+(x&3)],sunX=GW*.7;
 cv.width=GW;cv.height=GH;
 const sky=mkc(GW,GH),sg=sky.getContext("2d"),si=sg.createImageData(GW,GH),G=SKY.grad;
 for(let y=0;y<hor;y++)for(let x=0;x<GW;x++){const yy=y/hor,glow=Math.exp(-(((x-sunX)/(GW*.34))**2))*yy*yy,t=Math.min(G.length-1.001,(yy**1.15)*(G.length-1.7)+glow*1.5),i=Math.floor(t);putPx(si,x,y,G[i+((t-i)>B(x,y)?1:0)])}
 const mr=Math.max(5,Math.round(GW/52)),mx=Math.round(GW*.83),my=Math.round(hor*(W<=640?.45:.17));
 for(let dy=-mr;dy<=mr;dy++)for(let dx=-mr;dx<=mr;dx++)if(dx*dx+dy*dy<=mr*mr&&(dx-mr*.5)**2+(dy+mr*.28)**2>(mr*.95)**2)putPx(si,mx+dx,my+dy,SKY.moon);
 sg.putImageData(si,0,0);
 const stars=[];for(let n=0,c=Math.round(GW*hor/650);n<c;n++)stars.push({x:Math.floor(rnd()*GW),y:Math.floor(rnd()*hor*.62),p:rnd()*6.28,r:.5+rnd()*1.6,big:rnd()<.07});
 const layers=[cloudLayer(GW,hor,{cs:32,seed:11,yc:.36,spread:.3,th:.5,cols:SKY.far,speed:.3}),cloudLayer(GW,hor,{cs:64,seed:29,yc:.64,spread:.36,th:.46,cols:SKY.near,speed:.7})];
 const fg=mkc(GW,GH),fgc=fg.getContext("2d"),fi=fgc.createImageData(GW,GH),S=SKY.sea,n1=tileNoise(77);
 for(let y=hor;y<GH;y++)for(let x=0;x<GW;x++){const t=(y-hor)/seaH,tt=t*(S.length-1),i=Math.min(S.length-2,Math.floor(tt));let c=S[i+((tt-i)>B(x,y)?1:0)];
  if(hsh(x>>1,y,5)<.8*Math.exp(-(((x-sunX)/(GW*.2))**2))*(1-t)**1.5)c=SKY.warm;putPx(fi,x,y,c)}
 const ridge=x=>GH-Math.round(GH*.045+GH*.07*n1(x/38,3.3,1e6)+GH*.125*Math.exp(-(((x-GW*.1)/(GW*.2))**2))+GH*.05*Math.exp(-(((x-GW*.96)/(GW*.12))**2)));
 const front=x=>GH-Math.round(GH*.018+GH*.045*n1(x/21+40,9.1,1e6));
 for(let x=0;x<GW;x++){for(let y=ridge(x);y<GH;y++)putPx(fi,x,y,SKY.land)}
 const minX=W>640?Math.ceil(118/P):3,spot=m=>minX+Math.floor(rnd()*Math.max(1,GW-minX-m));
 const lights=[];for(let n=0,c=Math.max(3,Math.round(GW/40));n<c;n++){const w=5+Math.floor(rnd()*4),x=spot(w+2),h=3+Math.floor(rnd()*2),top=Math.min(ridge(x),ridge(x+w))-h+1;
  for(let yy=top;yy<top+h+3;yy++)for(let xx=x;xx<x+w;xx++)putPx(fi,xx,yy,SKY.land2);
  for(let xx=x+1;xx<x+w-1;xx++)putPx(fi,xx,top-1,SKY.land2);if(w>=6)for(let xx=x+2;xx<x+w-2;xx++)putPx(fi,xx,top-2,SKY.land2);
  const wx=x+1+Math.floor(rnd()*(w-2));lights.push({x:wx,y:top+1,p:rnd()*6.28,r:.15+rnd()*.4});
  if(w>=7&&rnd()<.6)lights.push({x:wx<x+w/2?x+w-2:x+1,y:top+2,p:rnd()*6.28,r:.15+rnd()*.4})}
 for(let n=0,c=Math.max(2,Math.round(GW/50));n<c;n++){const bx=spot(14)+6,hgt=Math.round(GH*(.08+rnd()*.07)),by=ridge(bx)+1,lean=(rnd()-.5)*.6;let tx=bx,ty=by;
  for(let k=0;k<=hgt;k++){tx=Math.round(bx+lean*k*k/hgt);ty=by-k;putPx(fi,tx,ty,SKY.land2)}
  const L=Math.max(5,Math.round(hgt*.5));putPx(fi,tx,ty-1,SKY.land2);
  for(const dir of[-1,1])for(const[a,lf,kk]of[[.17,1,1.25],[.66,.95,1.5],[1.19,.75,2.4]]){const ll=L*lf;for(let q=0;q<=ll;q+=.5)putPx(fi,Math.round(tx+dir*Math.cos(a)*q),Math.round(ty-Math.sin(a)*q+q*q/(ll*kk)),SKY.land2)}}
 for(let x=0;x<GW;x++){for(let y=front(x);y<GH;y++)putPx(fi,x,y,SKY.land2)}
 fgc.putImageData(fi,0,0);
 const glints=[];for(let n=0,c=Math.round(GW/5);n<c;n++){const x=Math.round(sunX+(rnd()+rnd()+rnd()-1.5)*GW*.5),y=hor+1+Math.floor(rnd()*rnd()*seaH*.7);if(x<0||x>=GW||y>=ridge(x)-1)continue;glints.push({x,y,w:2+Math.floor(rnd()*3),p:rnd()*6.28,r:.6+rnd()*1.4})}
 const ctx=cv.getContext("2d");
 return{GW,GH,P,stars:stars.length,lights:lights.length,glints:glints.length,draw(t){
  ctx.drawImage(sky,0,0);ctx.fillStyle=SKY.star;
  for(const s of stars){const tw=Math.sin(t*s.r+s.p);if(tw<-.3)continue;ctx.fillRect(s.x,s.y,1,1);if(s.big&&tw>.45){ctx.fillRect(s.x-1,s.y,3,1);ctx.fillRect(s.x,s.y-1,1,3)}}
  for(const l of layers){const off=Math.floor(t*l.speed)%l.TW;ctx.drawImage(l.c,-off,0);ctx.drawImage(l.c,l.TW-off,0)}
  ctx.drawImage(fg,0,0);ctx.fillStyle=SKY.glint;for(const g of glints)if(Math.sin(t*g.r+g.p)>.5)ctx.fillRect(g.x,g.y,g.w,1);
  ctx.fillStyle=SKY.light;for(const l of lights)if(Math.sin(t*l.r+l.p)>-.88)ctx.fillRect(l.x,l.y,1,1)}}}
let skyS=null,skyRaf=0,skyLast=0,skyRz=0;
function startSky(){cancelAnimationFrame(skyRaf);skyS=buildSky();if(!skyS)return;skyS.draw(performance.now()/1000);
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const loop=now=>{skyRaf=requestAnimationFrame(loop);if(now-skyLast<110)return;skyLast=now;skyS.draw(now/1000)};skyRaf=requestAnimationFrame(loop)}
addEventListener("resize",()=>{clearTimeout(skyRz);skyRz=setTimeout(()=>{if(!$("#boot"))startSky()},220)});
