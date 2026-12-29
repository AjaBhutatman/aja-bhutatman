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
function setTopic(t){topic=t;[].forEach.call(document.querySelectorAll('.chip'),function(b){b.classList.toggle('on',b.dataset.t===t);b.setAttribute('aria-pressed',b.dataset.t===t)});dailyView();renderCloth()}
[].forEach.call(document.querySelectorAll('.chip'),function(b){b.addEventListener('click',function(){setTopic(b.dataset.t)})});

/* daily draw */
var fan=$('fan'),drawn=$('drawn'),drawnRes=$('drawnRes'),dNote=$('dNote');
function buildFan(){fan.innerHTML='';for(var i=0;i<7;i++){var b=document.createElement('button');b.className='fc';b.type='button';b.setAttribute('aria-label','Draw a card');b.style.setProperty('--a',((i-3)*9)+'deg');b.style.setProperty('--y',(Math.abs(i-3)*7)+'px');b.innerHTML=back();b.addEventListener('click',pick);fan.appendChild(b)}}
function pick(){if(saved())return;var i=Math.floor(Math.random()*T.length);save(i);reveal(i,true)}
function reveal(i,anim){var c=T[i];fan.style.display='none';drawn.innerHTML='<div class="flip'+(anim?'':' on')+'"><div class="fl-in">'+back().replace('class="back"','class="back fb"')+face(c).replace('class="face','class="face ff')+'</div></div>';drawn.style.display='block';if(anim)setTimeout(function(){drawn.firstChild.classList.add('on')},60);drawn.dataset.i=i;showDrawn();var others=['love','career','general'].filter(function(t){return typeof store()[t]!=='number'}).map(function(t){return NAMES[t]});dNote.textContent=(anim?'This is your '+NAMES[topic]+' card for today.':'Your '+NAMES[topic]+' card for today.')+(others.length?' You can still draw for '+others.join(' or ')+'.':' Come back tomorrow to draw again.')}
function showDrawn(){var i=drawn.dataset.i;if(i===undefined||i==='')return;var c=T[+i];drawnRes.innerHTML='<h3>'+c.n+'</h3><div class="tags">'+tags(c)+'</div><p>'+txt(c)+'</p><a class="cta" href="book.html">Get a personalised reading</a>';drawnRes.style.display='block'}
function dailyView(){var s=saved();if(s){reveal(s.i,false)}else{drawn.dataset.i='';drawn.style.display='none';drawn.innerHTML='';drawnRes.style.display='none';fan.style.display='flex';dNote.textContent='Tap any card from the deck for '+NAMES[topic]+'.'}}
buildFan();

/* cloth */
var pickSel=$('pick');
(function(){var h='<option value="">+ Add a card</option>',groups=[['M','Major Arcana'],['C','Cups'],['W','Wands'],['S','Swords'],['P','Pentacles']];groups.forEach(function(g){h+='<optgroup label="'+g[1]+'">';T.forEach(function(c,i){if(c.s===g[0])h+='<option value="'+i+'">'+c.n+'</option>'});h+='</optgroup>'});pickSel.innerHTML=h})();
function labels(n){return n<=1?['Your card']:n===2?['The situation','Guidance']:['Past','Present','Future']}
var tilt=[-9,2,10],lift=[22,0,26];
function renderCloth(){var n=cloth.length,lab=labels(Math.max(n,3)),sl=$('slots'),h='';
 for(var k=0;k<3;k++){var has=k<n,lb=(n>=1?labels(n):['Past','Present','Future'])[k]||'';
  h+='<div class="slot" style="--r:'+tilt[k]+'deg;--y:'+lift[k]+'px"><div class="sc'+(has?'':' empty')+'" data-k="'+k+'">'+(has?face(T[cloth[k]]):'<span>+ Add</span>')+'</div><div class="pos">'+(has?lb:['Past','Present','Future'][k])+'</div></div>'}
 sl.innerHTML=h;
 [].forEach.call(sl.querySelectorAll('.sc:not(.empty)'),function(e){e.title='Tap to remove';e.addEventListener('click',function(){cloth.splice(+e.dataset.k,1);renderCloth()})});
 [].forEach.call(sl.querySelectorAll('.sc.empty'),function(e){e.addEventListener('click',function(){pickSel.focus();try{pickSel.showPicker&&pickSel.showPicker()}catch(x){}})});
 var out=$('clothRes');if(!n){out.style.display='none';return}
 var L=labels(n),cs=cloth.map(function(i){return T[i]}),title=cs.map(first).join(' + ');
 var li=cs.map(function(c,k){return '<li><b>'+L[k]+' · '+c.n+'</b>'+txt(c)+'</li>'}).join('');
 var cnt={},maj=0;cs.forEach(function(c){if(c.s==='M')maj++;else cnt[c.s]=(cnt[c.s]||0)+1});
 var dom=null;Object.keys(cnt).forEach(function(k){if(cnt[k]>=2)dom=k});
 var sum=maj>=2?'Several major cards appear. This is a meaningful moment, so take your time with it.':dom==='C'?'Emotions and relationships are in focus.':dom==='W'?'Energy, passion and action are in focus.':dom==='S'?'Thoughts, truth and communication are in focus.':dom==='P'?'Work, money and practical matters are in focus.':(n>1?'Different energies meet here. Look for what connects them.':'');
 var tail=topic==='love'?'In love, move gently and speak honestly.':topic==='career'?'In work, choose one practical step this week.':'Take what resonates and leave the rest.';
 out.innerHTML='<h3>'+title+'</h3><div class="tags">'+cs.map(function(c){return '<span>'+c.n+'</span>'}).join('')+'</div><ul>'+li+'</ul><p class="sum">'+(sum?sum+' ':'')+tail+'</p><a class="cta" href="book.html">Get a personalised reading</a>';out.style.display='block'}
pickSel.addEventListener('change',function(){var v=pickSel.value;pickSel.value='';if(v===''||cloth.length>=3||cloth.indexOf(+v)>-1)return;cloth.push(+v);renderCloth()});
$('rand').addEventListener('click',function(){var a=[];while(a.length<3){var i=Math.floor(Math.random()*T.length);if(a.indexOf(i)<0)a.push(i)}cloth=a;renderCloth()});
$('clr').addEventListener('click',function(){cloth=[];renderCloth()});
setTopic('general');
})();
