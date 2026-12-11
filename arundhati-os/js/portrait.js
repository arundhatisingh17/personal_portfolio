/* Draws the photo in assets/portrait-source.webp as coloured text symbols. */
const RAMP=" .:-+=?*%#@";
const PHOTO={src:"assets/portrait-source.webp",ref:[764,576],crop:[190,110,410,410]};
const INK={b:"rgba(120,142,232,.8)",c:"rgba(255,249,238,.92)",o:"rgba(72,146,196,.9)",v:"#72a487",V:"#4f8a6a",t:"rgba(150,118,128,.85)",T:"#7a5d6c",n:"rgba(216,126,54,.88)",s:"#7d8ce4",d:"#ab95b6",f:"#6e4f69",l:"#b56a92",w:"#fffaf0",h:"#5b4064",g:"#4bb08b",k:"#fffaf0"};
const BOLD={f:1,w:1,k:1},RANGE={b:[1,4],c:[1,4],o:[2,5],v:[4,9],V:[5,10],t:[3,8],T:[5,9],n:[1,5],s:[2,6],d:[5,7],h:[7,10],g:[4,8]};
let photoA=null;
const mkc=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},c01=v=>Math.max(0,Math.min(1,v));
function analyse(img){
 const AW=PHOTO.ref[0]>>1,AH=PHOTO.ref[1]>>1,g=mkc(AW,AH).getContext("2d",{willReadFrequently:true});g.filter="blur(.5px)";g.drawImage(img,0,0,AW,AH);
 const d=g.getImageData(0,0,AW,AH).data,N=AW*AH,L=new Float32Array(N),K=new Array(N),SK=new Uint8Array(N);
 for(let i=0;i<N;i++){const r=d[i*4],gr=d[i*4+1],b=d[i*4+2],l=(.299*r+.587*gr+.114*b)/255,cb=128-.168736*r-.331264*gr+.5*b,cr=128+.5*r-.418688*gr-.081312*b;
  const x=(i%AW+.5)*2,y=((i/AW|0)+.5)*2,head=((x-395)/152)**2+((y-312)/168)**2<1,torso=y>=398&&x>=232&&x<=742;let k;L[i]=l;
  if(cr<=100)k="g";
  else if(x>=370&&x<=432&&y>=326&&y<=354&&l>.68)k="w";
  else if(x>=362&&x<=438&&y>=320&&y<=364&&cr>=171)k="l";
  else if((head||torso)&&cr>=150&&cb<=114&&l>.36){k="s";SK[i]=1}
  else if(torso&&l>.74&&cb>=125&&x>=255&&x<=560&&y>=405)k="k";
  else if(l>=.6&&cr>=143&&cb<=112)k="n";
  else if(l>=.62&&cb>=131)k="b";
  else if(l>=.72)k="c";
  else if(gr>=r*.96&&gr>b*1.08)k=l<.3?"V":"v";
  else k=l<.34?"T":"t";
  if((k==="b"||k==="c")&&x>500&&y>298&&y<386)k="o";
  K[i]=k}
 const R=13,side=(ax,ay,dir)=>{for(let n=1;n<=R;n++){const xx=ax+dir*n;if(xx<0||xx>=AW)return 0;for(let yy=ay-1;yy<=ay+1;yy++)if(SK[yy*AW+xx])return 1}return 0};
 for(let ay=123;ay<198;ay++)for(let ax=150;ax<245;ax++){const i=ay*AW+ax;if("slwgk".includes(K[i])||!(side(ax,ay,-1)&&side(ax,ay,1)))continue;K[i]=L[i]>=.46?"s":L[i]<.32&&ay<150?"f":"d"}
 const inB=i=>(((i%AW+.5)*2-395)/152)**2+((((i/AW|0)+.5)*2-318)/172)**2<1,ok=i=>L[i]<.38&&!"slwfdgkh".includes(K[i])&&inB(i);
 const q=[[390,200],[300,350],[490,330],[330,250],[470,240]].map(([x,y])=>(y>>1)*AW+(x>>1)).filter(ok);q.forEach(i=>K[i]="h");
 while(q.length){const i=q.pop(),x=i%AW;for(const j of[i-1,i+1,i-AW,i+AW]){if(j<0||j>=N||Math.abs(j%AW-x)>1)continue;if(ok(j)){K[j]="h";q.push(j)}}}
 return{AW,AH,K}}
function stopArt(cv){clearInterval(cv._rev);clearInterval(cv._shim)}
// Picks the part of the photo to draw for a canvas of the given width/height ratio, centred on the face.
function cropFor(aspect){const[RW,RH]=PHOTO.ref;let h=340,w=h*aspect;if(w>RW){w=RW;h=w/aspect}return[Math.max(0,Math.min(RW-w,400-w/2)),Math.max(0,Math.min(RH-h,318-h/2)),w,h]}
async function symbolPortrait(cv,W,H,animate=true,o={}){
 const tok=cv._tok=(cv._tok||0)+1;
 if(!photoA){const img=new Image();img.src=PHOTO.src;try{await img.decode()}catch(e){return}photoA={img,...analyse(img)}}
 try{await document.fonts.load("8px VT323")}catch(e){}
 if(tok!==cv._tok||!cv.isConnected)return;stopArt(cv);
 const{img,AW,AH,K}=photoA,fs=W>=380?7:6,dpr=Math.min(2,devicePixelRatio||1),[RW,RH]=PHOTO.ref,[cx0,cy0,cwid,chei]=o.crop||PHOTO.crop;
 cv.style.width=W+"px";cv.style.height=H+"px";cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const ctx=cv.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font=fs+"px VT323, monospace";ctx.textBaseline="middle";
 const cw=ctx.measureText("@").width||fs*.4,lh=fs*.68,COLS=Math.floor(W/cw),ROWS=Math.floor(H/lh),N=COLS*ROWS,SS=3,kx=img.width/RW,ky=img.height/RH,padX=(W-COLS*cw)/2,padY=(H-ROWS*lh)/2;
 const big=mkc(COLS*SS,ROWS*SS);big.getContext("2d").drawImage(img,cx0*kx,cy0*ky,cwid*kx,chei*ky,0,0,COLS*SS,ROWS*SS);
 const gt=mkc(COLS,ROWS).getContext("2d",{willReadFrequently:true});gt.drawImage(big,0,0,COLS,ROWS);
 const d=gt.getImageData(0,0,COLS,ROWS).data,L=new Float32Array(N);for(let i=0;i<N;i++)L[i]=(.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2])/255;
 const at=(x,y)=>L[Math.max(0,Math.min(ROWS-1,y))*COLS+Math.max(0,Math.min(COLS-1,x))],cells=new Array(N);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const i=y*COLS+x,l=L[i],u=(cx0+(x+.5)/COLS*cwid)/RW,v=(cy0+(y+.5)/ROWS*chei)/RH;
  const gx=at(x+1,y-1)+2*at(x+1,y)+at(x+1,y+1)-at(x-1,y-1)-2*at(x-1,y)-at(x-1,y+1),gy=at(x-1,y+1)+2*at(x,y+1)+at(x+1,y+1)-at(x-1,y-1)-2*at(x,y-1)-at(x+1,y-1),e=Math.min(1,Math.hypot(gx,gy));
  const k=K[Math.min(AH-1,v*AH|0)*AW+Math.min(AW-1,u*AW|0)];let idx;
  switch(k){
   case"b":idx=1+Math.round(c01((.95-l)/.35)*2+e*2.5);break;
   case"c":idx=1+Math.round(c01((l-.7)/.3)*2+e*2);break;
   case"o":idx=(x+y*3)%4===0?5:(x+y)%7===0?2:3;break;
   case"v":case"V":idx=4+Math.round(c01((.6-l)/.5)*5+e);break;
   case"t":case"T":idx=3+Math.round(c01((.72-l)/.55)*5+e);break;
   case"n":idx=1+Math.round(c01((.95-l)/.4)*3+e*2);break;
   case"s":idx=2+Math.round((1-c01(c01((l-.3)/.52)-.4*e))*4);break;
   case"d":idx=5+Math.round((1-c01((l-.32)/.14))*2);break;
   case"f":idx=8+Math.round((1-c01(l/.32))*2);break;
   case"l":idx=5+Math.round((1-c01((l-.4)/.3))*2);break;
   case"w":idx=5;break;
   case"h":idx=7+Math.round(c01((.34-l)/.3)*3);break;
   case"g":idx=4+Math.round(c01((.6-l)/.45)*4);break;
   case"k":idx=3+Math.round(c01((l-.7)/.3)*2);break;
   default:idx=0}
  idx=Math.max(0,Math.min(10,idx));if(o.fadeTop)idx=Math.round(idx*c01((y+.5)/ROWS/o.fadeTop));
  cells[i]={k,idx}}
 cv._stats={W,H,COLS,ROWS,fs,counts:cells.reduce((m,c)=>{if(c.idx)m[c.k]=(m[c.k]||0)+1;return m},{})};
 const draw=(x,y)=>{const c=cells[y*COLS+x];if(!c.idx)return;ctx.fillStyle=INK[c.k];const ch=RAMP[c.idx],px=padX+x*cw,py=padY+(y+.5)*lh;ctx.fillText(ch,px,py);if(BOLD[c.k])ctx.fillText(ch,px+.4,py)};
 const shimmer=()=>{cv._shim=setInterval(()=>{if(!cv.isConnected)return stopArt(cv);for(let n=0;n<30;n++){const y=Math.random()*ROWS|0,x=Math.random()*COLS|0,c=cells[y*COLS+x],rg=RANGE[c.k];if(!rg||!c.idx)continue;
   const ni=c.idx+(Math.random()<.5?-1:1);if(ni<rg[0]||ni>rg[1])continue;c.idx=ni;ctx.clearRect(padX+x*cw,padY+y*lh,cw,lh);draw(x,y)}},500)};
 ctx.clearRect(0,0,W,H);const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!animate||reduce){for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)draw(x,y);if(!reduce)shimmer();return}
 let shown=0;const t0=performance.now();cv._rev=setInterval(()=>{const r=Math.min(ROWS,Math.floor((performance.now()-t0)/1400*ROWS));for(;shown<r;shown++)for(let x=0;x<COLS;x++)draw(x,shown);if(r>=ROWS){clearInterval(cv._rev);shimmer()}},30)}
