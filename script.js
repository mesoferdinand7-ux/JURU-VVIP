// JURU-ESTAVAO - Frontend Logic
// Demo data + localStorage. For real multi-device accounts + live fixtures,
// connect a secure backend. API keys must stay on the server.

const WHATSAPP_NUMBER = "263771895671";
const ECOCASH_NUMBER = "+263 77 189 5671";
const WHATSAPP_GROUP = "https://chat.whatsapp.com/DsOmbAIstce0c55aobzB5F?s=cl&p=a&iam=2";

function openWhatsApp(message){
  const text = encodeURIComponent(message || "Hi JURU-ESTAVAO! I want to join VIP.");
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text, "_blank");
}
function openWhatsAppGroup(){
  window.open(WHATSAPP_GROUP, "_blank");
}
function revealVipGroup(){
  document.getElementById('vipGroupBox').classList.remove('hidden');
  alert('Thanks! Send your EcoCash screenshot on WhatsApp, then tap Join VIP WhatsApp Group below.');
}

let PREDICTIONS = [
  {home:"Chelsea",away:"Arsenal",time:"17:30 Today",market:"1X2",tip:"1",odds:"2.10",conf:"68%",cat:"1X2",vip:false},
  {home:"Man City",away:"Liverpool",time:"20:00 Today",market:"1X2",tip:"X",odds:"3.60",conf:"61%",cat:"1X2",vip:false},
  {home:"Real Madrid",away:"Barcelona",time:"22:00 Today",market:"1X2",tip:"2",odds:"2.85",conf:"64%",cat:"1X2",vip:true},
  {home:"PSG",away:"Marseille",time:"21:45 Today",market:"1X2",tip:"1",odds:"1.75",conf:"72%",cat:"1X2",vip:false},
  {home:"Besiktas",away:"Galatasaray",time:"20:00 Today",market:"GG/NG",tip:"GG - Yes",odds:"1.55",conf:"68%",cat:"GG",vip:false},
  {home:"Goztepe",away:"Trabzonspor",time:"18:00 Today",market:"Over 2.5",tip:"Over 2.5",odds:"1.65",conf:"59%",cat:"Over",vip:false},
  {home:"Al Taawoun U21",away:"Al Fayha U21",time:"14:50 Today",market:"GG/NG",tip:"GG - Yes",odds:"1.53",conf:"66%",cat:"GG",vip:true},
  {home:"Al Najma U21",away:"Damac U21",time:"14:50 Today",market:"GG/NG",tip:"GG - Yes",odds:"1.66",conf:"70%",cat:"GG",vip:false},
];

let RESULTS = [
  {match:"Chindia 3-1 Valcea",tip:"12 & GG",odds:"2.21",res:"WON"},
  {match:"Goztepe 0-1 Trabzonspor",tip:"12 & GG",odds:"2.22",res:"LOST"},
  {match:"Shakhtar 0-0 Bukovyna",tip:"12 & GG",odds:"2.65",res:"LOST"},
  {match:"Besiktas vs Galatasaray",tip:"GG - Yes",odds:"1.55",res:"PENDING"},
];

let currentFilter = 'all';

function scrollToId(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }
function toggleMenu(){
  let m = document.getElementById('mobileMenu');
  m.style.display = m.style.display === 'block' ? 'none' : 'block';
}
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

function filterPred(f, btn){
  currentFilter = f;
  document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderPreds();
}

function renderPreds(){
  let q = (document.getElementById('searchMatch')?.value || '').toLowerCase();
  let list = PREDICTIONS.filter(p=>{
    if(currentFilter === 'all') return true;
    if(currentFilter === 'VIP') return p.vip;
    return p.cat === currentFilter;
  }).filter(p => (p.home + ' ' + p.away).toLowerCase().includes(q));

  document.getElementById('predList').innerHTML = list.map(p=>`
    <div class="match">
      <div><b>${p.home} vs ${p.away}</b><br><small>${p.time} • ${p.market} • Conf: ${p.conf} ${p.vip ? '• 👑 VIP' : ''}</small></div>
      <div style="text-align:right"><div class="tip">${p.tip} @ ${p.odds}</div>${p.vip ? '<small>🔒 VIP</small>' : ''}</div>
    </div>`).join('') || '<p>No matches found.</p>';

  document.getElementById('todayMatches').innerHTML = PREDICTIONS.slice(0,4).map(p=>`
    <div class="match"><span>${p.home}</span><b>${p.time}</b><span>${p.away}</span><span class="tip">Tips ${p.tip}</span></div>`).join('');
}

function renderResults(){
  document.getElementById('resultsBody').innerHTML = RESULTS.map(r=>
    `<tr><td>${r.match}</td><td>${r.tip}</td><td>${r.odds}</td><td class="${r.res==='WON'?'won':r.res==='LOST'?'lost':'pending'}">${r.res}</td></tr>`
  ).join('');
  let won = RESULTS.filter(r=>r.res==='WON').length;
  let done = RESULTS.filter(r=>r.res!=='PENDING').length;
  document.getElementById('weekRate').textContent = done ? Math.round(won/done*100)+'% ('+won+'/'+done+')' : '—';
  document.getElementById('statAcc').textContent = done ? Math.round(won/done*100)+'%' : '87%';
}

function doRegister(){
  let n = document.getElementById('regName').value || 'Member';
  localStorage.setItem('juru_user', n);
  let label = document.getElementById('userLabel');
  label.textContent = '👋 ' + n; label.classList.remove('hidden');
  closeModal('registerModal');
  alert('Welcome to JURU-ESTAVAO, ' + n + '! Your account is pending approval.');
}
function doLogin(){
  let e = document.getElementById('loginEmail').value || 'Member';
  let label = document.getElementById('userLabel');
  label.textContent = '👋 ' + e; label.classList.remove('hidden');
  closeModal('loginModal');
  alert('Logged in! Welcome back.');
}
function adminAddTip(){
  let h = prompt('Home team?');
  let a = prompt('Away team?');
  let t = prompt('Tip? e.g. GG - Yes');
  if(h && a && t){
    PREDICTIONS.unshift({home:h,away:a,time:'Today',market:'Custom',tip:t,odds:'1.80',conf:'65%',cat:'1X2',vip:false});
    renderPreds(); alert('Prediction published!');
  }
}
function adminAddResult(){
  let m = prompt('Match + Score?');
  let r = prompt('WON / LOST / PENDING?','WON');
  if(m && r){
    RESULTS.unshift({match:m,tip:'Admin',odds:'-',res:r.toUpperCase()});
    renderResults(); alert('Result uploaded!');
  }
}

renderPreds();
renderResults();
let saved = localStorage.getItem('juru_user');
if(saved){
  let label = document.getElementById('userLabel');
  label.textContent = '👋 ' + saved; label.classList.remove('hidden');
}
document.querySelectorAll('.modal').forEach(m=>{
  m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('open'); });
});alert();