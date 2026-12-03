/* Gemeinsame Zeichen- und Rechenhilfen für die App (index.html) und das Arbeitsblatt (arbeitsblatt-app.html).
   Änderungen hier wirken auf beide Seiten. */
(function(){
const de=(v,d=3)=>{const t=v.toLocaleString('de-DE',{minimumFractionDigits:0,maximumFractionDigits:d});return t==='-0'?'0':t.replace(/^-/,'−');};
const ex=(v,d)=>Math.abs(v-Math.round(v*10**d)/10**d)<1e-9*Math.max(1,Math.abs(v));
const eq=(v,d)=>ex(v,d)?' = ':' ≈ ';
const ap=(v,d)=>(ex(v,d)?'':'≈ ')+de(v,d);
const num=s=>{const t=String(s).trim().replace(/\s/g,'').replace(/−/g,'-').replace(',','.');return t===''||isNaN(+t)?NaN:+t;};
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const FONT='"Source Sans 3",system-ui,sans-serif';
function niceStep(r){const p=Math.pow(10,Math.floor(Math.log10(r))),m=r/p;return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p;}
function setup(cv){const r=cv.getBoundingClientRect();const k=Math.max(1,window.devicePixelRatio||1);const w=Math.round(r.width||800);
  const ratio=cv.dataset.ratio||(cv.height/cv.width);cv.dataset.ratio=ratio;const H=Math.round(w*ratio);cv.width=w*k;cv.height=H*k;cv.style.height=H+'px';const g=cv.getContext('2d');g.setTransform(k,0,0,k,0,0);return{g,w,h:H};}
function frame(g,box,xr,yr,o={}){
  const sx=x=>box.l+(x-xr[0])/(xr[1]-xr[0])*(box.w), sy=y=>box.t+box.h-(y-yr[0])/(yr[1]-yr[0])*box.h;
  g.save();g.font='12px '+FONT;g.fillStyle=css('--muted');g.strokeStyle=css('--grid');g.lineWidth=1;
  const tx=o.tx||1,ty=o.ty||1,dc=o.dec||2;
  g.beginPath();for(let x=Math.ceil(xr[0]/tx)*tx;x<=xr[1]+1e-9;x+=tx){g.moveTo(sx(x),box.t);g.lineTo(sx(x),box.t+box.h);}
  for(let y=Math.ceil(yr[0]/ty)*ty;y<=yr[1]+1e-9;y+=ty){g.moveTo(box.l,sy(y));g.lineTo(box.l+box.w,sy(y));}g.stroke();
  g.strokeStyle=css('--muted');g.lineWidth=1.3;g.beginPath();
  if(yr[0]<=0&&yr[1]>=0){g.moveTo(box.l,sy(0));g.lineTo(box.l+box.w,sy(0));}
  if(xr[0]<=0&&xr[1]>=0){g.moveTo(sx(0),box.t);g.lineTo(sx(0),box.t+box.h);}g.stroke();
  g.textAlign='center';g.textBaseline='top';const ay=Math.min(Math.max(sy(0),box.t),box.t+box.h);
  for(let x=Math.ceil(xr[0]/tx)*tx;x<=xr[1]+1e-9;x+=tx){if(Math.abs(x)<1e-9&&xr[0]<0)continue;g.fillText(de(Math.round(x*10**dc)/10**dc,dc),sx(x),Math.min(ay+4,box.t+box.h+4));}
  g.textAlign='right';g.textBaseline='middle';
  for(let y=Math.ceil(yr[0]/ty)*ty;y<=yr[1]+1e-9;y+=ty){if(Math.abs(y)<1e-9&&yr[0]<0)continue;g.fillText(de(Math.round(y*10**dc)/10**dc,dc),box.l-6,sy(y));}
  g.restore();return{sx,sy};}
function curve(g,sx,sy,f,a,b,col,lw,xr,yr){g.save();g.beginPath();g.rect(sx(xr[0]),sy(yr[1]),sx(xr[1])-sx(xr[0]),sy(yr[0])-sy(yr[1]));g.clip();
  g.strokeStyle=col;g.lineWidth=lw;g.beginPath();let first=true;const N=400;
  for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=f(x);if(!isFinite(y)){first=true;continue;}if(first){g.moveTo(sx(x),sy(y));first=false}else g.lineTo(sx(x),sy(y));}g.stroke();g.restore();}
function shade(g,sx,sy,f,u,v,col,al){const N=160;g.beginPath();g.moveTo(sx(u),sy(0));for(let i=0;i<=N;i++){const x=u+(v-u)*i/N;g.lineTo(sx(x),sy(f(x)));}g.lineTo(sx(v),sy(0));g.closePath();g.fillStyle=col;g.globalAlpha=al;g.fill();g.globalAlpha=1;}
function sshade(g,sx,sy,f,u,v,col,al){shade(g,sx,sy,x=>Math.max(0,f(x)),u,v,col,al);shade(g,sx,sy,x=>Math.min(0,f(x)),u,v,css('--over'),al);}
function tag(g,txt,x,y,col,al,bl,font){g.save();g.font=font||('600 13px '+FONT);g.textAlign=al||'left';g.textBaseline=bl||'alphabetic';g.lineJoin='round';g.lineWidth=4;g.strokeStyle=css('--card');g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y);g.restore();}
function vline(g,x,y0,y1,col,dash,lw){g.save();g.strokeStyle=col;g.lineWidth=lw||1.2;g.setLineDash(dash||[]);g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke();g.restore();}
function hline(g,y,x0,x1,col,dash,lw){g.save();g.strokeStyle=col;g.lineWidth=lw||1.2;g.setLineDash(dash||[]);g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.restore();}
function dot(g,x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
function rangeOf(fn,a,b){let lo=1e99,hi=-1e99;for(let i=0;i<=200;i++){const v=fn(a+(b-a)*i/200);lo=Math.min(lo,v);hi=Math.max(hi,v);}return[lo,hi];}
function simp(f,u,v){if(v<=u)return 0;const n=200,w=(v-u)/n;let s=f(u)+f(v);for(let i=1;i<n;i++)s+=f(u+i*w)*(i%2?4:2);return s*w/3;}
window.IZ={de,ex,eq,ap,num,css,FONT,niceStep,setup,frame,curve,shade,sshade,tag,vline,hline,dot,rangeOf,simp};
})();
