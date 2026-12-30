(function(){
var T=window.TAROT||[],IMG='https://commons.wikimedia.org/wiki/Special:FilePath/',topic='general',cloth=[],KEY='aja_draw_v1';
function $(i){return document.getElementById(i)}
function src(c){return IMG+c.f+'.jpg?width=500'}
var ready={},waiting={};
function preload(c,done){var u=src(c);if(ready[u]){done&&done();return}if(waiting[u]){done&&waiting[u].push(done);return}waiting[u]=done?[done]:[];var im=new Image(),t=setTimeout(end,8000);function end(){if(ready[u])return;clearTimeout(t);ready[u]=1;waiting[u].forEach(function(f){f()});delete waiting[u]}im.onload=function(){(im.decode?im.decode():Promise.resolve()).then(end,end)};im.onerror=end;im.src=u}
function txt(c,t){t=t||topic;return t==='love'?c.l:t==='career'?c.c:(c.g||(c.n+' speaks of '+c.k.split(',').slice(0,3).join(',').toLowerCase()+'.'))}
function first(c){var s=c.k.split(',')[0].trim();return s.charAt(0).toUpperCase()+s.slice(1)}
function tags(c){return c.k.split(',').slice(0,3).map(function(x){x=x.trim();return '<span>'+x.charAt(0).toUpperCase()+x.slice(1)+'</span>'}).join('')}
function face(c){return '<div class="face"><img alt="'+c.n+'" src="'+src(c)+'" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="fn">'+c.n+'</span></div>'}
function back(){return '<div class="back"><img src="logo-mark.png" alt=""><small>AJA BHŪTĀTMAN</small></div>'}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function store(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&s.d===today()?s:{d:today()}}catch(e){return {d:today()}}}
function saved(){var v=store().general;return typeof v==='number'?{i:v}:null}
function save(i){var s=store();s.general=i;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var NAMES={love:'Love',career:'Career',general:'General'};

/* topic chips */
function setTopic(t){topic=t;[].forEach.call(document.querySelectorAll('.chip[data-t]'),function(b){b.classList.toggle('on',b.dataset.t===t);b.setAttribute('aria-pressed',b.dataset.t===t)});renderCloth()}
[].forEach.call(document.querySelectorAll('.chip[data-t]'),function(b){b.addEventListener('click',function(){setTopic(b.dataset.t)})});

/* daily draw */
var fan=$('fan'),drawn=$('drawn'),drawnRes=$('drawnRes'),dNote=$('dNote'),stagebox=document.querySelector('.stagebox'),rcs=[],RN=24,state='idle',busy=false;
var calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
function mob(){return window.innerWidth<700}
function stackT(i){return 'translate3d('+(-i*.5)+'px,'+(-i*.7)+'px,'+(i*1.4)+'px)'}
function buildRitual(){fan.innerHTML='';fan.style.display='block';fan.className='sway';rcs=[];RN=mob()?22:24;state='idle';busy=false;
for(var i=0;i<RN;i++){var b=document.createElement('button');b.className='rc';b.type='button';b.setAttribute('aria-label','Card');b.innerHTML=back();b.style.transform=stackT(i);b.addEventListener('click',onCard);b.addEventListener('mouseenter',lift);b.addEventListener('mouseleave',drop);fan.appendChild(b);rcs.push(b)}
dNote.textContent='Take a breath and hold today in mind. Tap the deck.'}
function lift(e){if(state!=='fan')return;var c=e.currentTarget;c.style.transform=c.dataset.tf+' translateY(-26px) scale(1.07)';c.style.zIndex=5;c.style.filter='drop-shadow(0 0 18px #fff)'}
function drop(e){if(state!=='fan')return;var c=e.currentTarget;c.style.transform=c.dataset.tf;c.style.zIndex='';c.style.filter=''}
function onCard(e){if(busy||saved())return;if(state==='idle')shuffleDeck();else if(state==='fan')pickCard(e.currentTarget)}
function shuffleDeck(){busy=true;state='shuffle';fan.className='';dNote.textContent='Shuffling…';
if(calm){fanOut();return}
function round(){var w=mob()?100:150;rcs.forEach(function(c,i){var d=i%2?1:-1;c.animate([{transform:stackT(i)},{transform:'translate3d('+(d*w)+'px,'+(-30-i*2)+'px,'+(60+i*3)+'px) rotateZ('+(d*9)+'deg) rotateY('+(-d*25)+'deg)',offset:.5},{transform:stackT(i)}],{duration:900,delay:i*26,easing:'cubic-bezier(.4,0,.2,1)'})})}
round();setTimeout(round,1250);setTimeout(fanOut,2700)}
function fanOut(){state='opening';var step=mob()?1.9:2.6;
rcs.forEach(function(c,i){var a=(i-(RN-1)/2)*step,tf='translate3d(0,30px,'+(i*2)+'px) rotateZ('+a+'deg)';c.dataset.a=a;c.dataset.tf=tf;c.style.transformOrigin='50% 230%';c.style.transition='transform 1.1s cubic-bezier(.2,.9,.25,1) '+(calm?0:i*22)+'ms';c.style.transform=tf});
setTimeout(function(){rcs.forEach(function(c){c.style.transition='transform .25s ease-out,opacity .7s,filter .25s'});state='fan';busy=false;dNote.textContent='Tap the card that calls you.'},calm?200:1100+RN*22+100)}
function pickCard(c){busy=true;state='pick';var i=Math.floor(Math.random()*T.length);save(i);dNote.textContent='';
var sr=stagebox.getBoundingClientRect(),r0=c.getBoundingClientRect(),dx=r0.left+r0.width/2-(sr.left+sr.width/2),dy=r0.top+r0.height/2-(sr.top+sr.height/2),a=+c.dataset.a;
rcs.forEach(function(x){if(x!==c){x.style.opacity=0;x.style.transform=x.dataset.tf+' translateY(130px)'}});c.style.visibility='hidden';
buildDrawn(i,false);preload(T[i]);
if(calm){finishPick();return}
var an=drawn.animate([{transform:'translate3d('+dx+'px,'+dy+'px,0) rotateZ('+a+'deg) scale(.62)'},{transform:'translate3d(0,-60px,300px) rotateY(380deg) scale(1.15)',offset:.55},{transform:'translate3d(0,0,0) rotateY(720deg) scale(1)'}],{duration:1900,easing:'cubic-bezier(.3,.7,.25,1)'});
an.onfinish=finishPick}
function finishPick(){preload(T[+drawn.dataset.i],turnCard)}
function turnCard(){fan.style.display='none';drawn.firstChild.classList.add('on');if(!calm)setTimeout(burst,450);
setTimeout(function(){showDrawn();dNote.textContent='This is your card of the day. Come back tomorrow for a new one.';busy=false},calm?300:1300)}
function buildDrawn(i,on){var c=T[i];drawn.innerHTML='<div class="flip'+(on?' on':'')+'"><div class="fl-in">'+back().replace('class="back"','class="back fb"')+face(c).replace('class="face','class="face ff')+'</div></div>';drawn.style.display='block';drawn.dataset.i=i;tilt3(drawn)}
function burst(){var r=document.createElement('div');r.className='ring';stagebox.appendChild(r);r.animate([{opacity:1,transform:'scale(.4)'},{opacity:0,transform:'scale(6)'}],{duration:1300,easing:'ease-out'}).onfinish=function(){r.remove()};
for(var j=0;j<40;j++){var s=document.createElement('div');s.className='spk';stagebox.appendChild(s);var a=Math.random()*6.28,d=90+Math.random()*170;s.animate([{transform:'translate(0,0) scale(1.4)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(0)',opacity:0}],{duration:1300+Math.random()*600,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=(function(s){return function(){s.remove()}})(s)}}
function tilt3(el){if(el.__t)return;el.__t=1;el.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||!el.firstChild)return;var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.firstChild.style.setProperty('--rx',(-py*16)+'deg');el.firstChild.style.setProperty('--ry',(px*20)+'deg')});el.addEventListener('pointerleave',function(){if(el.firstChild){el.firstChild.style.setProperty('--rx','0deg');el.firstChild.style.setProperty('--ry','0deg')}})}
function showDrawn(){var i=drawn.dataset.i;if(i===undefined||i==='')return;var c=T[+i];drawnRes.innerHTML='<h3>'+c.n+'</h3><div class="tags">'+tags(c)+'</div><p>'+(c.m||txt(c,'general'))+'</p>'+(c.t?'<p class="today"><b>Today:</b> '+c.t+'</p>':'')+'<div class="acts"><button class="cta" id="shareBtn" type="button">Share my card</button><a class="cta ghost" href="book.html">Get a personalised reading</a></div>';drawnRes.style.display='block';var sb=$('shareBtn');if(sb)sb.addEventListener('click',function(){shareCard(c,sb)})}
function reveal(i){preload(T[i],function(){showSaved(i)})}
function showSaved(i){fan.style.display='none';buildDrawn(i,true);showDrawn();dNote.textContent='Your card of the day. Come back tomorrow for a new one.'}
function dailyView(){var s=saved();if(s){reveal(s.i)}else{drawn.dataset.i='';drawn.style.display='none';drawn.innerHTML='';drawnRes.style.display='none';buildRitual()}}
window.addEventListener('resize',function(){if(state==='idle'&&!saved())buildRitual()});

/* ask the cards */
var deckEl=$('deck'),N=3,order=[],picks=[],shown=0;
function hasQ(){return !!($('q').value||'').trim()}
function lockState(){var ok=hasQ();deckEl.classList.toggle('locked',!ok);$('lockNote').hidden=ok;if(ok){$('qmsg').textContent='';$('q').classList.remove('need')}}
function needQ(){if(hasQ())return false;$('qmsg').textContent='Please type your question first, then draw your cards.';$('q').classList.add('need');$('q').focus({preventScroll:true});$('q').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});return true}
function esc(x){return String(x).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function shuffle(){order=T.map(function(_,i){return i});for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}picks=[];shown=0}
function buildDeck(){deckEl.innerHTML='';var rows=window.innerWidth<700?6:3,per=Math.ceil(T.length/rows),k=0;for(var r=0;r<rows;r++){var row=document.createElement('div');row.className='drow';for(var c=0;c<per&&k<T.length;c++,k++){(function(pos){var b=document.createElement('button');b.type='button';b.className='dc';b.dataset.p=pos;b.setAttribute('aria-label','Choose a card');b.innerHTML=back();b.addEventListener('click',function(){choose(pos,b)});row.appendChild(b)})(k)}deckEl.appendChild(row)}}
var popFrom=-1;function choose(pos,el){if(needQ()||picks.length>=N||el.classList.contains('taken'))return;el.classList.add('taken');picks.push(order[pos]);preload(T[order[pos]],renderCloth)}
function stTxt(){$('stTxt').textContent=picks.length>=N?'Your cards':'Shuffle, then choose '+N+(N===1?' card':' cards')+' ('+picks.length+' of '+N+')'}

function shareCard(c,btn){var old=btn.textContent;btn.textContent='Preparing…';
var W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
function ld(u,cors){return new Promise(function(res){var i=new Image();if(cors)i.crossOrigin='anonymous';i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=u})}
var up='https://upload.wikimedia.org/wikipedia/commons/thumb/'+c.h+'/'+c.f+'.jpg/960px-'+c.f+'.jpg';
Promise.all([ld('hero-bg-ice2.jpg'),ld('logo-mark.png'),ld(up,true).then(function(i){return i||ld(IMG+c.f+'.jpg?width=960',true)})]).then(function(r){
var bg=r[0],lg=r[1],ci=r[2];
x.fillStyle='#dbe7f4';x.fillRect(0,0,W,H);
if(bg){var s=Math.max(W/bg.width,H/bg.height),w=bg.width*s,h=bg.height*s;x.drawImage(bg,(W-w)/2,(H-h)/2,w,h)}
var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(170,200,238,.45)');x.fillStyle=g;x.fillRect(0,0,W,H);
x.textAlign='center';x.fillStyle='#1f3354';
if(lg){var lh=170,lw=lg.width*lh/lg.height;x.drawImage(lg,(W-lw)/2,110,lw,lh)}
x.font='600 54px Georgia,serif';x.fillText('A J A   B H Ū T Ā T M A N',W/2,360);
x.font='500 34px Arial,sans-serif';x.fillStyle='#34507f';x.fillText('M Y   C A R D   O F   T H E   D A Y',W/2,450);
var cw=560,ch=ci?Math.round(cw*ci.height/ci.width):Math.round(cw*1.72),cx=(W-cw)/2,cy=520;
x.save();x.shadowColor='rgba(255,255,255,.95)';x.shadowBlur=70;x.fillStyle='#f6ecd6';x.fillRect(cx,cy,cw,ch);x.restore();
if(ci){x.save();x.shadowColor='rgba(30,50,90,.45)';x.shadowBlur=40;x.shadowOffsetY=20;x.drawImage(ci,cx,cy,cw,ch);x.restore()}
else{x.fillStyle='#6b5a2a';x.font='italic 52px Georgia,serif';x.fillText(c.n,W/2,cy+ch/2)}
x.strokeStyle='#c9a95c';x.lineWidth=6;x.strokeRect(cx,cy,cw,ch);
x.fillStyle='#1f3354';x.font='600 72px Georgia,serif';x.fillText(c.n,W/2,cy+ch+110);
x.font='40px Arial,sans-serif';x.fillStyle='#2b3f63';x.fillText(c.k.split(',').slice(0,3).map(function(a){a=a.trim();return a.charAt(0).toUpperCase()+a.slice(1)}).join('  ·  '),W/2,cy+ch+185);
x.font='italic 46px Georgia,serif';x.fillText('Draw yours — link in my bio ✦',W/2,H-150);
cv.toBlob(function(b){btn.textContent=old;if(!b)return;var f;try{f=new File([b],'my-card-of-the-day.png',{type:'image/png'})}catch(e){f=null}
if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'My card of the day'}).catch(function(){})}
else{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-card-of-the-day.png';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}},'image/png')})}
var TL={love:['These cards ask you to protect your heart. Something unspoken or unhealed needs honesty before love can flow.','Love is possible here, but it asks for patience, clear words and no rushing.','The picture in love is mixed. What you say and do next will tip the balance.','Love leans warm and hopeful, with a few things to be mindful of.','These cards are warm towards love. Connection, trust and affection are moving in your favour.'],
career:['These cards advise a pause in your work life. Fix what is shaky and avoid big moves for now.','Progress in your career is possible, but slower than you hope. Prepare, learn and be patient.','Your career picture is mixed. Your choices and preparation now will decide the direction.','Your career leans supportive. Effort is being noticed, with a few details to watch.','These cards strongly support your career goals. Growth, recognition and opportunity are close.'],
general:['These cards advise patience. Something needs to be faced or released before things improve.','These cards ask for care. Progress is possible, but it may be slower or need honesty first.','These cards show a mixed picture. The answer depends on the choices you make from here.','These cards lean gently towards yes, with a few things to be mindful of.','These cards lean towards yes. The energy around your question is warm and moving in your favour.']};
var TH={love:{C:'Feelings and emotional bonds are at the centre.',W:'Attraction and action matter more than words right now.',S:'Honest conversation is the key.',P:'Stability and commitment are in focus.',M:'Several major cards appear: this is a meaningful chapter in your love life.'},
career:{C:'How you feel about your work matters as much as the work itself.',W:'Drive, ambition and bold action are in focus.',S:'Decisions, planning and communication at work are in focus.',P:'Money, skill and steady building are in focus.',M:'Several major cards appear: this is a turning point on your path.'},
general:{C:'Emotions and relationships are in focus.',W:'Energy, passion and action are in focus.',S:'Thoughts, truth and communication are in focus.',P:'Work, money and practical matters are in focus.',M:'Several major cards appear, so this is a meaningful moment.'}};
var FK=[['money',/\b(money|salary|pay|income|debt|loan|finance|financial|invest\w*|earn\w*|rich|business|profit|savings?)\b/i],['health',/\b(health|healing|tired|stress\w*|anxi\w*|sleep|wellbeing|well-being|energy)\b/i],['study',/\b(exam\w*|study|studies|college|course|degree|result\w*|test|school|admission)\b/i],['move',/\b(travel|abroad|relocat\w*|move|moving|visa|house|home|flat|city)\b/i],['love',/\b(love|partner|marriage|marry|husband|wife|boyfriend|girlfriend|ex|relationship|crush|dating|breakup|romance)\b/i],['job',/\b(job|work|career|promotion|interview|boss|office|hire|hired|resign\w*|quit|offer|appraisal|colleague)\b/i]];
var FS={money:['Money: spend carefully and avoid risky bets for now.','Money: it looks steady, but track every expense and be patient.','Money: the flow looks healthy; plan and save wisely.'],job:['Work: do not resign or confront anyone in haste; strengthen your base first.','Work: keep learning and keep a record of your results; the timing is not yet clear.','Work: put yourself forward; this is a good time to ask or apply.'],love:['Love: go slowly and speak honestly about your needs.','Love: keep talking; the answer grows with openness.','Love: be open and let warmth lead.'],study:['Study: revise the basics and rest well; avoid last-minute pressure.','Study: steady daily practice will make the difference.','Study: your effort is supported; keep your routine.'],move:['Change or travel: wait and check the details before moving.','Change or travel: possible, but plan it carefully.','Change or travel: the path looks open.'],health:['Wellbeing: slow down, rest and be gentle with yourself. For health concerns, please see a doctor.','Wellbeing: small daily care will help. For health concerns, please see a doctor.','Wellbeing: your energy is lifting; keep your routines. For health concerns, please see a doctor.']};
function focusOf(q){for(var i=0;i<FK.length;i++){if(FK[i][1].test(q))return FK[i][0]}return ''}
function yesno(q,lv){if(!q||!/^\s*(will|should|can|could|is|are|do|does|did|shall|would|am)\b/i.test(q))return '';return lv>=3?'Leaning yes.':lv===2?'Not clear yet; it depends on your choices.':'Leaning not yet.'}
function renderCloth(){var sl=$('slots'),h='',n=0;while(n<picks.length&&ready[src(T[picks[n]])])n++;popFrom=n>shown?shown:-1;shown=n;for(var k=0;k<N;k++){var has=k<n;h+='<div class="slot"><div class="sc'+(has?'':' empty')+(has&&popFrom>=0&&k>=popFrom?' pop':'')+'" '+(has&&popFrom>=0&&k>=popFrom?'style="animation-delay:'+((k-popFrom)*180)+'ms"':'')+'>'+(has?face(T[picks[k]]):'<span>'+(k+1)+'</span>')+'</div><div class="pos">Card '+(k+1)+'</div></div>'}sl.innerHTML=h;popFrom=-1;stTxt();
 var out=$('clothRes');if(n<N){out.style.display='none';return}
 var cs=picks.map(function(i){return T[i]}),sum=0;cs.forEach(function(c){sum+=c.e||0});var avg=sum/N,lv=avg>=1.1?4:avg>=.4?3:avg>-.4?2:avg>-1.1?1:0;
 var LAB=['Challenging: go slowly','Leaning cautious','Mixed','Leaning supportive','Supportive'],
 LEAD=['These cards advise patience. Something needs to be faced or released before things improve.','These cards ask for care. Progress is possible, but it may be slower or need honesty first.','These cards show a mixed picture. The answer depends on the choices you make from here.','These cards lean gently towards yes, with a few things to be mindful of.','These cards lean towards yes. The energy around your question is warm and moving in your favour.'],
 ADV={love:['Protect your heart, go slowly and be honest with yourself.','Be patient and honest; clarity will come through open conversation.','Be open and let warmth lead; say what you feel.'],career:['Pause big decisions, rest, and fix what is shaky first.','Gather facts, keep learning and avoid rushing.','Take the next practical step with confidence.'],general:['Slow down, reflect, and release what no longer serves you.','Stay flexible and listen to your intuition.','Trust the direction you are moving in.']};
 var ai=lv<=1?0:lv===2?1:2;
 var q=($('q').value||'').trim(),qh=q?'<div class="qq">ABOUT YOUR QUESTION</div><div class="qt">&ldquo;'+esc(q.length>140?q.slice(0,140)+'…':q)+'&rdquo;</div>':'<div class="qq">YOUR READING</div>';
 var cnt={},maj=0;cs.forEach(function(c){if(c.s==='M')maj++;else cnt[c.s]=(cnt[c.s]||0)+1});var dom=null;Object.keys(cnt).forEach(function(k){if(cnt[k]>=2)dom=k});
 var TT=TH[topic],theme=maj>=2?TT.M:dom?TT[dom]:'';var theme_old=maj>=2?'Several major cards appear, so this is a meaningful moment.':dom==='C'?'Emotions and relationships are in focus.':dom==='W'?'Energy, passion and action are in focus.':dom==='S'?'Thoughts, truth and communication are in focus.':dom==='P'?'Work, money and practical matters are in focus.':'';
 var li=cs.map(function(c,k){return '<li><b>Card '+(k+1)+' · '+c.n+'</b>'+txt(c)+'</li>'}).join('');
 var m='';for(var s=0;s<5;s++)m+='<span'+(s<=lv?' class="a"':'')+'></span>';
 var fo=focusOf(q),tier=lv<=1?0:lv===2?1:2,yn=yesno(q,lv);out.innerHTML=qh+(yn?'<div class="yn">Answer: '+yn+'</div>':'')+'<div class="en">'+NAMES[topic]+' energy: '+LAB[lv]+'</div><div class="meter">'+m+'</div><div class="scale"><span>Go slowly</span><span>Mixed</span><span>Supportive</span></div><p>'+TL[topic][lv]+(theme?' '+theme:'')+'</p>'+(fo?'<p class="fo">'+FS[fo][tier]+'</p>':'')+'<ul>'+li+'</ul><p class="sum"><b>Advice for your '+NAMES[topic].toLowerCase()+'.</b> '+ADV[topic][ai]+'</p><a class="cta" href="book.html">Get a personalised reading</a>';out.style.display='block'}
$('shuf').addEventListener('click',function(){shuffle();deckEl.classList.remove('shuf');void deckEl.offsetWidth;deckEl.classList.add('shuf');buildDeck();renderCloth()});
$('rand').addEventListener('click',function(){if(needQ())return;shuffle();buildDeck();while(picks.length<N){var p=Math.floor(Math.random()*T.length);var el=deckEl.querySelector('.dc[data-p="'+p+'"]');if(el&&!el.classList.contains('taken')){el.classList.add('taken');picks.push(order[p])}}picks.forEach(function(i){preload(T[i],renderCloth)})});
$('clr').addEventListener('click',function(){shuffle();buildDeck();renderCloth()});
[].forEach.call(document.querySelectorAll('.sz'),function(b){b.addEventListener('click',function(){N=+b.dataset.n;[].forEach.call(document.querySelectorAll('.sz'),function(x){x.classList.toggle('on',x===b)});shuffle();buildDeck();renderCloth()})});
var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var t=picks.slice();buildDeck();[].forEach.call(deckEl.querySelectorAll('.dc'),function(e){if(t.indexOf(order[+e.dataset.p])>-1)e.classList.add('taken')})},200)});
shuffle();buildDeck();renderCloth();
var qt;$('q').addEventListener('input',function(){lockState();clearTimeout(qt);qt=setTimeout(renderCloth,350)});
lockState();setTopic('general');dailyView();window.__ajaRead=1;
})();
