(function(){
var T=window.TAROT||[],IMG='https://commons.wikimedia.org/wiki/Special:FilePath/',topic='general',cloth=[],KEY='aja_draw_v1';
function $(i){return document.getElementById(i)}
function src(c){return IMG+c.f+'.jpg?width=360'}
function txt(c,t){t=t||topic;return t==='love'?c.l:t==='career'?c.c:(c.g||(c.n+' speaks of '+c.k.split(',').slice(0,3).join(',').toLowerCase()+'.'))}
function first(c){var s=c.k.split(',')[0].trim();return s.charAt(0).toUpperCase()+s.slice(1)}
function tags(c){return c.k.split(',').slice(0,3).map(function(x){x=x.trim();return '<span>'+x.charAt(0).toUpperCase()+x.slice(1)+'</span>'}).join('')}
function face(c){return '<div class="face"><img alt="'+c.n+'" src="'+src(c)+'" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="fn">'+c.n+'</span></div>'}
function back(){return '<div class="back"><img src="logo-mark.png" alt=""><small>AJA BHŪTĀTMAN</small></div>'}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function store(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&s.d===today()?s:{d:today()}}catch(e){return {d:today()}}}
function saved(){var v=store()[topic];return typeof v==='number'?{i:v}:null}
function save(i){var s=store();s[topic]=i;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var NAMES={love:'Love',career:'Career',general:'General'};

/* topic chips */
function setTopic(t){topic=t;[].forEach.call(document.querySelectorAll('.chip[data-t]'),function(b){b.classList.toggle('on',b.dataset.t===t);b.setAttribute('aria-pressed',b.dataset.t===t)});dailyView();renderCloth()}
[].forEach.call(document.querySelectorAll('.chip[data-t]'),function(b){b.addEventListener('click',function(){setTopic(b.dataset.t)})});

/* daily draw */
var fan=$('fan'),drawn=$('drawn'),drawnRes=$('drawnRes'),dNote=$('dNote');
function buildFan(){fan.innerHTML='';for(var i=0;i<7;i++){var b=document.createElement('button');b.className='fc';b.type='button';b.setAttribute('aria-label','Draw a card');b.style.setProperty('--a',((i-3)*9)+'deg');b.style.setProperty('--y',(Math.abs(i-3)*7)+'px');b.innerHTML=back();b.addEventListener('click',pick);fan.appendChild(b)}}
function pick(){if(saved())return;var i=Math.floor(Math.random()*T.length);save(i);reveal(i,true)}
function reveal(i,anim){var c=T[i];fan.style.display='none';drawn.innerHTML='<div class="flip'+(anim?'':' on')+'"><div class="fl-in">'+back().replace('class="back"','class="back fb"')+face(c).replace('class="face','class="face ff')+'</div></div>';drawn.style.display='block';if(anim)setTimeout(function(){drawn.firstChild.classList.add('on')},60);drawn.dataset.i=i;showDrawn();var others=['love','career','general'].filter(function(t){return typeof store()[t]!=='number'}).map(function(t){return NAMES[t]});dNote.textContent=(anim?'This is your '+NAMES[topic]+' card for today.':'Your '+NAMES[topic]+' card for today.')+(others.length?' You can still draw for '+others.join(' or ')+'.':' Come back tomorrow to draw again.')}
function showDrawn(){var i=drawn.dataset.i;if(i===undefined||i==='')return;var c=T[+i];drawnRes.innerHTML='<h3>'+c.n+'</h3><div class="tags">'+tags(c)+'</div><p>'+txt(c)+'</p><a class="cta" href="book.html">Get a personalised reading</a>';drawnRes.style.display='block'}
function dailyView(){var s=saved();if(s){reveal(s.i,false)}else{drawn.dataset.i='';drawn.style.display='none';drawn.innerHTML='';drawnRes.style.display='none';fan.style.display='flex';dNote.textContent='Tap any card from the deck for '+NAMES[topic]+'.'}}
buildFan();

/* ask the cards */
var deckEl=$('deck'),N=3,order=[],picks=[];
function esc(x){return String(x).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function shuffle(){order=T.map(function(_,i){return i});for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}picks=[]}
function buildDeck(){deckEl.innerHTML='';var rows=window.innerWidth<700?6:3,per=Math.ceil(T.length/rows),k=0;for(var r=0;r<rows;r++){var row=document.createElement('div');row.className='drow';for(var c=0;c<per&&k<T.length;c++,k++){(function(pos){var b=document.createElement('button');b.type='button';b.className='dc';b.dataset.p=pos;b.setAttribute('aria-label','Choose a card');b.innerHTML=back();b.addEventListener('click',function(){choose(pos,b)});row.appendChild(b)})(k)}deckEl.appendChild(row)}}
function choose(pos,el){if(picks.length>=N||el.classList.contains('taken'))return;el.classList.add('taken');picks.push(order[pos]);renderCloth()}
function stTxt(){$('stTxt').textContent=picks.length>=N?'Your cards':'Shuffle, then choose '+N+(N===1?' card':' cards')+' ('+picks.length+' of '+N+')'}
function renderCloth(){var sl=$('slots'),h='';for(var k=0;k<N;k++){var has=k<picks.length;h+='<div class="slot"><div class="sc'+(has?'':' empty')+'">'+(has?face(T[picks[k]]):'<span>'+(k+1)+'</span>')+'</div><div class="pos">Card '+(k+1)+'</div></div>'}sl.innerHTML=h;stTxt();
 var out=$('clothRes');if(picks.length<N){out.style.display='none';return}
 var cs=picks.map(function(i){return T[i]}),sum=0;cs.forEach(function(c){sum+=c.e||0});var avg=sum/N,lv=avg>=1.1?4:avg>=.4?3:avg>-.4?2:avg>-1.1?1:0;
 var LAB=['Challenging: go slowly','Leaning cautious','Mixed','Leaning supportive','Supportive'],
 LEAD=['These cards advise patience. Something needs to be faced or released before things improve.','These cards ask for care. Progress is possible, but it may be slower or need honesty first.','These cards show a mixed picture. The answer depends on the choices you make from here.','These cards lean gently towards yes, with a few things to be mindful of.','These cards lean towards yes. The energy around your question is warm and moving in your favour.'],
 ADV={love:['Protect your heart, go slowly and be honest with yourself.','Be patient and honest; clarity will come through open conversation.','Be open and let warmth lead; say what you feel.'],career:['Pause big decisions, rest, and fix what is shaky first.','Gather facts, keep learning and avoid rushing.','Take the next practical step with confidence.'],general:['Slow down, reflect, and release what no longer serves you.','Stay flexible and listen to your intuition.','Trust the direction you are moving in.']};
 var ai=lv<=1?0:lv===2?1:2;
 var q=($('q').value||'').trim(),qh=q?'<div class="qq">ABOUT YOUR QUESTION</div><div class="qt">&ldquo;'+esc(q.length>140?q.slice(0,140)+'…':q)+'&rdquo;</div>':'<div class="qq">YOUR READING</div>';
 var cnt={},maj=0;cs.forEach(function(c){if(c.s==='M')maj++;else cnt[c.s]=(cnt[c.s]||0)+1});var dom=null;Object.keys(cnt).forEach(function(k){if(cnt[k]>=2)dom=k});
 var theme=maj>=2?'Several major cards appear, so this is a meaningful moment.':dom==='C'?'Emotions and relationships are in focus.':dom==='W'?'Energy, passion and action are in focus.':dom==='S'?'Thoughts, truth and communication are in focus.':dom==='P'?'Work, money and practical matters are in focus.':'';
 var li=cs.map(function(c,k){return '<li><b>Card '+(k+1)+' · '+c.n+'</b>'+txt(c)+'</li>'}).join('');
 var m='';for(var s=0;s<5;s++)m+='<span'+(s<=lv?' class="a"':'')+'></span>';
 out.innerHTML=qh+'<div class="en">Overall energy: '+LAB[lv]+'</div><div class="meter">'+m+'</div><p>'+LEAD[lv]+(theme?' '+theme:'')+'</p><ul>'+li+'</ul><p class="sum"><b>Advice.</b> '+ADV[topic][ai]+'</p><a class="cta" href="book.html">Get a personalised reading</a>';out.style.display='block'}
$('shuf').addEventListener('click',function(){shuffle();deckEl.classList.remove('shuf');void deckEl.offsetWidth;deckEl.classList.add('shuf');buildDeck();renderCloth()});
$('rand').addEventListener('click',function(){shuffle();buildDeck();while(picks.length<N){var p=Math.floor(Math.random()*T.length);var el=deckEl.querySelector('.dc[data-p="'+p+'"]');if(el&&!el.classList.contains('taken')){el.classList.add('taken');picks.push(order[p])}}renderCloth()});
$('clr').addEventListener('click',function(){shuffle();buildDeck();renderCloth()});
[].forEach.call(document.querySelectorAll('.sz'),function(b){b.addEventListener('click',function(){N=+b.dataset.n;[].forEach.call(document.querySelectorAll('.sz'),function(x){x.classList.toggle('on',x===b)});shuffle();buildDeck();renderCloth()})});
var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var t=picks.slice();buildDeck();[].forEach.call(deckEl.querySelectorAll('.dc'),function(e){if(t.indexOf(order[+e.dataset.p])>-1)e.classList.add('taken')})},200)});
shuffle();buildDeck();renderCloth();
setTopic('general');
})();
