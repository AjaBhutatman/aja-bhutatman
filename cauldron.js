/* Voices page: heart rating . The review form (qv.js) still does the sending. */
(function(){
function start(){
var f=document.getElementById('vf'),t=document.getElementById('vt'),done=document.getElementById('vd');
if(!f||!t||!done)return;
var W=720,H=638,I={},rate=0,began=0,last=-1,typing=false,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
[0,1,3,4,5,6,7,8].forEach(function(i){I[i]=new Image();I[i].src='rv'+i+'.webp?v=4'});
var st=document.createElement('style');st.textContent=
'.rv{position:fixed;inset:0;z-index:0;pointer-events:none}.rv>canvas{display:block;width:100%;height:100%}'+
'main>:not(.rv){position:relative;z-index:1}header{z-index:5}'+
'.rt{text-align:center;margin:0 0 16px}.rt .h{display:flex;justify-content:center;gap:4px}.rt .h button{width:56px;height:52px;background:none;border:0;padding:0;cursor:pointer;border-radius:14px;transition:transform .2s}.rt svg{fill:#fff;stroke:#E07BA6;stroke-width:1.6}'+
'.rt button:hover{transform:scale(1.15)}.rt button.on svg{fill:#FF78AA;stroke:#FF78AA}.rt button:focus-visible{outline:3px solid var(--ink)}.rt p{margin:8px 0 0;font:italic 500 21px "Cormorant Garamond",Georgia,serif}'+
'body{background:linear-gradient(180deg,#CFE4F6,#C2DBF2 55%,#B6D1EA) fixed!important}header{background:#CFE4F6!important}'+
'@media(min-width:900px){.vwrap{display:block!important;max-width:none;margin:0 0 0 6vw;width:44vw}}.vright{display:none!important}'+
'@media(max-width:899px){.rv{position:relative;inset:auto;width:100vw;margin-left:calc(50% - 50vw);height:100vw}}'+
'#vl .vc{background:linear-gradient(145deg,#fff,#FBF7F2 55%,#F1ECF4);border:1px solid #fff;border-radius:20px;color:#2F4468;box-shadow:0 10px 24px #2F446826}';
document.head.appendChild(st);
var box=document.createElement('div');box.className='rv';
box.innerHTML='<canvas role="img" aria-label="Animation reacting to your heart rating"></canvas>';
var rt=document.createElement('div');rt.className='rt';rt.innerHTML='<div class="h" role="group" aria-label="Your rating"></div><p aria-live="polite">Tap a heart to rate your session</p>';
var wrap=document.querySelector('.vwrap');f.parentNode.insertBefore(rt,f);
var mq=window.matchMedia('(min-width:900px)');function put(){if(mq.matches)wrap.parentNode.insertBefore(box,wrap);else rt.parentNode.insertBefore(box,rt)}put();if(mq.addEventListener)mq.addEventListener('change',put);
var hc=box.querySelector('canvas'),h=hc.getContext('2d'),c=document.createElement('canvas');c.width=W*2;c.height=H*2;
var g=c.getContext('2d');g.scale(2,2);var say=rt.querySelector('p'),row=rt.querySelector('.h');
var mask=document.createElement('canvas');mask.width=W;mask.height=H;(function(){var m=mask.getContext('2d');
function fade(x0,y0,x1,y1){var gr=m.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');return gr}
m.fillRect(0,0,W,H);m.globalCompositeOperation='destination-out';
[[0,0,230,0,0,0,230,H],[W,0,W-90,0,W-90,0,90,H],[0,0,0,170,0,0,W,170],[0,H,0,H-55,0,H-55,W,55]].forEach(function(a){m.fillStyle=fade(a[0],a[1],a[2],a[3]);m.fillRect(a[4],a[5],a[6],a[7])})})();
var words=['','','','','',''];
[1,2,3,4,5].forEach(function(n){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+(n>1?' hearts':' heart'));b.setAttribute('aria-pressed','false');b.innerHTML='<svg viewBox="0 0 24 22" width="44" height="40" aria-hidden="true"><path d="M12 20C5 15 2 11.5 2 7.5C2 4.5 4.3 2 7.2 2C9.2 2 11 3.2 12 5C13 3.2 14.8 2 16.8 2C19.7 2 22 4.5 22 7.5C22 11.5 19 15 12 20Z"/></svg>';
b.onclick=function(){rate=n;began=performance.now();say.textContent=words[n];[].forEach.call(row.children,function(x,i){x.setAttribute('aria-pressed',i===n-1?'true':'false');x.className=i<n?'on':''})};row.appendChild(b)});
function R(a){var x=Math.sin(a*91.7)*43758.5;return x-Math.floor(x)}
function ease(k){k=k<0?0:k>1?1:k;return k*k*(3-2*k)}
function heart(x,y,s,col,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.fillStyle=col;g.beginPath();
for(var i=0;i<=40;i++){var a=i/40*Math.PI*2,px=s*Math.pow(Math.sin(a),3),py=-s*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;i?g.lineTo(px,py):g.moveTo(px,py)}
g.fill();g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.arc(-s*.42,-s*.38,s*.17,0,7);g.fill();g.restore()}
function wide(j,T){
 var cw=hc.clientWidth,ch=hc.clientHeight,d=Math.min(2,window.devicePixelRatio||1);if(hc.width!==Math.round(cw*d)){hc.width=Math.round(cw*d)}if(hc.height!==Math.round(ch*d))hc.height=Math.round(ch*d);
 h.setTransform(d,0,0,d,0,0);h.clearRect(0,0,cw,ch);
 var small=window.innerWidth<900,dh,dw,x,y;
 if(small){dw=cw*1.08;dh=dw*H/W;x=(cw-dw)/2;y=ch-dh}else{dw=Math.min(cw*.5,(ch-93)*W/H);dh=dw*H/W;x=cw-dw-cw*.01;y=Math.max(93,ch-dh)}
 g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0,W,H);g.globalCompositeOperation='source-over';page(rate,j);h.drawImage(c,x,y,dw,dh);
 var n=rate<4?(rate?0:5):(rate===4?14:20),m=g;g=h;for(var k=0;k<n;k++){var u=(R(k+700)+T/110)%1;heart(R(k+800)*cw+18*Math.sin(T/12+k),ch-u*(ch+60),8+R(k+900)*14,cols[k%3],R(k)-.5)}g=m
}
function pic(i,T,alpha,shake){var im=I[i];if(!im.complete||!im.naturalWidth)return;var z=calm?1:1.012+.008*Math.sin(T/22),w=W*z,h=H*z;
g.globalAlpha=alpha;g.drawImage(im,(W-w)/2+(calm?0:3*Math.sin(T/31))+(shake||0),(H-h)/2+(calm?0:2*Math.sin(T/17)),w,h);g.globalAlpha=1}
function note(x,y,s,a,size){g.save();g.globalAlpha=a;g.fillStyle='#2F4468';g.textAlign='center';g.textBaseline='middle';g.font='italic 600 '+(size||40)+'px "Cormorant Garamond",Georgia,serif';g.fillText(s,x,y);g.restore()}
var cols=['#F078AA','#FFAACD','#FFD2E8'];
function floating(T,n,s){for(var i=0;i<n;i++){var u=(R(i+3)+T/75)%1;heart(R(i)*W+20*Math.sin(T/9+i),H-u*(H+60),(12+R(i+9)*18)*s,cols[i%3],R(i+5)-.5)}}
function pile(level,shift){for(var i=0;i<110;i++){var p=1-i/110,x=R(i+40)*(W+40)-20,target=H+10-p*H*.78,y=target+(1-ease((level-p*.6)/.4))*(H+80-target);
if(level>0&&y<H+50)heart(x+(x<W/2?-1:1)*shift*W*.55*(.5+p),y+shift*H*.55,26+R(i+70)*26,['#F07DAC','#FCA5C8','#FFBEDA'][i%3],R(i+90)*1.2-.6)}}
function dim(a){g.fillStyle='rgba(40,55,110,'+a*.3+')';g.fillRect(0,0,W,H)}
function scene(n,j,T){
 var k;
 if(n===0){pic(0,T,1);return}
 if(n===1){
  if(j<18){pic(4,T,1);heart(W*.4,-60+(H*.16+60)*Math.pow(j/18,2),46,'#F078AA');return}
  var sh=14*Math.sin(j*2.2)*Math.max(0,1-(j-18)/14);
  pic(4,T,1);pic(1,T,ease((j-18)/4),sh);dim(.26*ease((j-18)/14));
  k=(j-18)/30;if(k<2.5)heart(W*.4-170*k,H*.16-150*Math.sin(Math.min(1,k)*Math.PI*.6)+520*Math.pow(Math.max(0,k-.35),2),46,'#F078AA',k*3.5);
  if(j<32){g.strokeStyle='#fff';g.lineWidth=4;for(var q=0;q<8;q++){var a=q*Math.PI/4,r=55+(j-18)*4;g.beginPath();g.moveTo(W*.4+r*Math.cos(a),H*.16+r*Math.sin(a));g.lineTo(W*.4+(r+22)*Math.cos(a),H*.16+(r+22)*Math.sin(a));g.stroke()}}
 return}
 if(n===2){pic(4,T,1);pic(0,T,ease(j/10));dim(.24*ease(j/15));
  [W*.6,W*.72].forEach(function(x,q){heart(x+14*Math.sin(j/8+q*2),Math.min(H-110-q*40,60+j*(3.2+q*.6)),26,'#D787AF',.3*Math.sin(j/9+q))});
 return}
 if(n===3){pic(4,T,1);pic(3,T,ease(j/10));
  for(var h=0;h<3;h++)heart(W*.66+110*Math.cos(j/11+h*2.09),H*.2+45*Math.sin(j/11+h*2.09),24,'#F078AA');
 return}
 if(n===4){pic(4,T,1);pic(5,T,ease(j/12));floating(T,18,.75);return}
 if(j<62){pic(5,T,1);pic(6,T,ease(j/12));for(var i=0;i<46;i++)heart(R(i)*W,(j*17+R(i+1)*H*1.3)%(H+120)-60,12+R(i+2)*18,cols[i%3],j/8+i);pile(ease((j-12)/44),0);return}
 if(j<130){pic(6,T,1,j<112?0:6*Math.sin(j*1.7));pile(1,0);return}
 if(j<190){pic(6,T,1);pic(7,T,ease((j-130)/10));pile(1,ease((j-136)/44));return}
 pic(7,T,1);pic(8,T,ease((j-190)/16));floating(T,22,.7)
}
var NOTE=['','Sorry. We will do better.','Tell us what went wrong?','What can we do better?','Thank you, dear one!','So much love. We are grateful!'];
function write(text,x,y,rot,w,hh,a){
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=a;g.fillStyle='#2F4468';g.textAlign='center';g.textBaseline='middle';
 var size=34,lines,lh;
 for(;;){g.font='italic 600 '+size+'px "Cormorant Garamond",Georgia,serif';lines=[];var line='';
  text.split(' ').forEach(function(wd){while(g.measureText(wd).width>w){var m=wd.length;while(m>1&&g.measureText(wd.slice(0,m)).width>w)m--;if(line){lines.push(line);line=''}lines.push(wd.slice(0,m));wd=wd.slice(m)}
   var tr=line?line+' '+wd:wd;if(g.measureText(tr).width>w){lines.push(line);line=wd}else line=tr});
  if(line)lines.push(line);lh=size*1.05;if(lines.length*lh<=hh||size<=22)break;size-=3}
 lines=lines.slice(-Math.max(1,Math.floor(hh/lh)));lines.forEach(function(l,i){g.fillText(l,0,(i-(lines.length-1)/2)*lh)});g.restore()
}
function paper(x,y,a){g.save();g.globalAlpha=a;g.translate(x,y);g.shadowColor='rgba(47,68,104,.35)';g.shadowBlur=16;g.shadowOffsetY=6;
 var gr=g.createLinearGradient(0,-70,0,70);gr.addColorStop(0,'#FFFDF8');gr.addColorStop(1,'#F3E8D6');g.fillStyle=gr;g.fillRect(-128,-66,256,132);g.shadowColor='transparent';
 [-136,120].forEach(function(px){g.fillStyle='#E9D8BC';g.fillRect(px,-74,16,148);g.fillStyle='#C9B08A';g.fillRect(px,-74,16,6);g.fillRect(px,68,16,6)});g.restore()}
function page(n,j){
 var mine=typing?t.value.replace(/\s+/g,' ').trim():'',msg=mine||NOTE[n];if(!msg)return;
 var a=mine?1:ease((j-(n===1?22:n===5?20:10))/12);if(a<=0)return;
 if(n===1){write(msg,595,235,.03,165,92,a);write('♥',412,82,-.42,120,60,a)}
 else if(n===2||n===0){g.save();g.globalAlpha=.94*a;g.fillStyle='#F4ECDD';g.shadowColor='#F4ECDD';g.shadowBlur=14;g.fillRect(450,74,232,122);g.restore();write(msg,566,134,-.01,212,116,a)}
 else if(n===3)write(msg,564,330,-.2,140,110,a);
 else{var y=100+5*Math.sin(j/9);paper(550,y,a);write(msg,550,y,0,225,116,a)}
}
var seen=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(box);
function frame(now){
 requestAnimationFrame(frame);var T=now*.024;if(!seen||now-last<33)return;last=now;
 if(rate&&[0,1,3,4,5,6,7,8].some(function(k){return !I[k].complete}))began=now;
 var j=rate?(calm?400:(now-began)*.024):0;g.clearRect(0,0,W,H);scene(rate,j,T);
 for(var i=0;i<36;i++){var u=(R(i+200)+T/48)%1;g.fillStyle='rgba(255,255,255,'+Math.sin(Math.PI*u)+')';g.beginPath();g.arc(W*.765+(R(i+300)*180-90)*(.4+u),H*.77-u*230,1.5+R(i)*2,0,7);g.fill()}
 wide(j,T);
}
requestAnimationFrame(frame);
t.addEventListener('focus',function(){typing=true});t.addEventListener('input',function(){typing=true});t.addEventListener('blur',function(){typing=false});
/* add the chosen hearts to the words just before qv.js sends them */
f.addEventListener('submit',function(){
 var v=t.value.replace(/\s*[♥♡]{5}\s*$/,'').trim();
 if(rate&&v.length>=15)t.value=v.slice(0,1194)+' '+'♥♥♥♥♥'.slice(0,rate)+'♡♡♡♡♡'.slice(0,5-rate);
},true);
new MutationObserver(function(){if(!done.hidden)(done.parentNode.insertBefore(rt,done),put())}).observe(done,{attributes:true,attributeFilter:['hidden']});

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
