/* Voices page: share your words through a cauldron. The form itself (qv.js) is unchanged. */
(function(){
function start(){
var f=document.getElementById('vf'),t=document.getElementById('vt'),b=document.getElementById('vb'),done=document.getElementById('vd');
if(!f||!t||!b||!done)return;
var css='.ca{background:radial-gradient(circle at 50% 35%,#fff,#CFE4F6 45%,#8FB7D6);color:#2F4468;border:2px solid #fff;border-radius:22px;padding:10px 12px;margin-bottom:14px;text-align:center;box-shadow:0 18px 30px #2F446840}'+
'.ca .st{position:relative;height:270px;overflow:hidden;perspective:700px}.ca svg{position:absolute;left:50%;bottom:0;width:240px;margin-left:-120px}'+
'.ca .bb{animation:cbb 2.4s ease-in infinite}@keyframes cbb{0%{transform:translateY(8px);opacity:0}30%{opacity:1}100%{transform:translateY(-60px);opacity:0}}'+
'.ca .mist{animation:cmi 4s ease-in-out infinite}@keyframes cmi{50%{transform:translateX(12px);opacity:.3}}'+
'.ca .x{position:absolute;left:10px;right:10px;font:italic 500 19px "Cormorant Garamond",Georgia,serif;overflow-wrap:anywhere;pointer-events:none}'+
'.ca .in{top:10px;animation:cin 1.6s ease-in forwards}@keyframes cin{to{transform:translateY(160px) rotate(720deg) scale(.05);opacity:0}}'+
'.ca .up{top:20px;text-shadow:0 0 12px #fff,0 0 22px #fff;animation:cup 1.6s cubic-bezier(.2,.9,.3,1.2) both}@keyframes cup{from{transform:translateY(140px) rotateX(70deg) scale(.2);opacity:0}}'+
'.ca .s{position:absolute;left:50%;top:170px;color:#fff;text-shadow:0 0 8px #2F4468;animation:csp 1.6s ease-out both;pointer-events:none}@keyframes csp{20%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(180deg)}}'+
'.ca .ch button{background:#ffffffcc;color:#2F4468;border:1.5px solid #fff;border-radius:30px;padding:8px 13px;margin:3px;cursor:pointer;font:500 14px Jost,sans-serif}'+
'@media(prefers-reduced-motion:reduce){.ca .bb,.ca .mist,.ca .in,.ca .s,.ca .up{animation:none}.ca .in,.ca .s{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var box=document.createElement('div');box.className='ca';
box.innerHTML='<div class="st" aria-hidden="true"><svg viewBox="0 0 240 170"><g class="mist" fill="#fff" opacity=".7"><circle cx="80" cy="34" r="16"/><circle cx="116" cy="22" r="20"/><circle cx="156" cy="36" r="15"/></g><path d="M45 62C10 90 22 148 80 158H160C218 148 230 90 195 62Z" fill="#2F4468" stroke="#fff" stroke-width="2"/><ellipse cx="120" cy="60" rx="86" ry="16" fill="#2F4468" stroke="#fff" stroke-width="3"/><ellipse cx="120" cy="61" rx="73" ry="10" fill="#CFE4F6"/><g fill="#fff"><circle class="bb" cx="90" cy="60" r="6"/><circle class="bb" cx="128" cy="62" r="4" style="animation-delay:.8s"/><circle class="bb" cx="156" cy="59" r="5" style="animation-delay:1.5s"/></g><path d="M120 88l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="none" stroke="#CFE4F6" stroke-width="1.5"/><path d="M70 156l-8 12M170 156l8 12" stroke="#2F4468" stroke-width="9" stroke-linecap="round"/></svg></div><div class="ch"></div>';
f.parentNode.insertBefore(box,f);
var stage=box.querySelector('.st'),ch=box.querySelector('.ch'),last='';
['I feel ','I am grateful for ','I release ','I found '].forEach(function(s){var x=document.createElement('button');x.type='button';x.textContent=s.trim()+'…';x.onclick=function(){if(t.value.indexOf(s)<0)t.value=(t.value?t.value.replace(/\s*$/,' '):'')+s;t.focus()};ch.appendChild(x)});
b.textContent='✦ Cast my words';
function clear(){[].slice.call(stage.querySelectorAll('.x,.s')).forEach(function(n){n.remove()})}
function add(c,x){var d=document.createElement('div');d.className=c;d.textContent=x;stage.appendChild(d);return d}
function short(s){return s.length>110?s.slice(0,110)+'…':s}
new MutationObserver(function(){if(/^Sending/.test(b.textContent)){last=short(t.value.trim());clear();add('x in',last)}}).observe(b,{childList:true,characterData:true,subtree:true});
new MutationObserver(function(){if(done.hidden)return;done.parentNode.insertBefore(box,done);ch.hidden=true;clear();add('x up',last+' ✦');for(var i=0;i<16;i++){var s=add('s','✦');s.style.setProperty('--x',(Math.random()*280-140)+'px');s.style.setProperty('--y',(-40-Math.random()*140)+'px')}}).observe(done,{attributes:true,attributeFilter:['hidden']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
