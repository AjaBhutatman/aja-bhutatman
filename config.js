/* Site settings. After the Google Sheet setup, paste the web app link between the quotes on the API line. */
window.AJA={
  API:'https://script.google.com/macros/s/AKfycbzpwLJAOBAe5wIKJ2sG_yDzU6DPzILploghJXET0hGPA7oRaS0_MAUBeEE6yXUDKIrU/exec',
  UPI_ID:'',
  PAYEE:'Aja Bhūtātman',
  QR:'payment-qr.png',
  WHATSAPP:'917984634553',
  EMAIL:'ajabhutatman@gmail.com',
  SERVICES:[
    {id:'tarot',name:'Tarot Reading',modes:['Online','Offline'],durations:[30,45,60]},
    {id:'reiki',name:'Reiki Healing',modes:['Offline'],durations:[45]},
    {id:'crystal-healing',name:'Crystal Healing',modes:['Offline'],durations:[45]},
    {id:'crystal-placement',name:'Crystal Placement',modes:['Offline'],durations:[45]},
    {id:'energy-check',name:'Energy Check',modes:['Offline'],durations:[45]}
  ]
};

(function(){
  try{var p=new URLSearchParams(location.search).get('src');
    if(p){p=p.toLowerCase().replace(/[^a-z0-9 _-]/g,'').slice(0,30);if(p)localStorage.setItem('aja_src',p)}}catch(e){}
  var A=window.AJA=window.AJA||{};A.site='Ice blue';
  A.src=function(){try{return localStorage.getItem('aja_src')||''}catch(e){return ''}};
  A.source=function(chosen){var t=A.src();chosen=(chosen||'').trim();
    if(!t)return chosen;
    if(!chosen||chosen.toLowerCase()===t)return t;
    return t+' / '+chosen;};
})();
