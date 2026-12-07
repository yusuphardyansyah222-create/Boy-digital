const KEY = "boyDigitalDemoV1";
const defaults = {balance:0,xp:0,level:1,power:1,history:[],lastBonus:"",owned:[]};
let state = loadState();
function loadState(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return {...defaults}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function fmt(n){return Math.floor(n).toLocaleString("id-ID")}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(window._toastTimer);window._toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
function addHistory(label,amount){state.history.unshift({label,amount,date:new Date().toLocaleString("id-ID")});state.history=state.history.slice(0,30)}
function addXp(amount){state.xp+=amount;while(state.xp>=state.level*100){state.xp-=state.level*100;state.level++;toast("Naik level! Sekarang Level "+state.level)}}
function earn(amount,label){state.balance+=amount;addXp(Math.max(1,Math.ceil(amount/2)));addHistory(label,amount);save()}
function render(){
 const ids=["homeBalance","mineBalance","walletBalance","shopBalance","leaderYou"];
 ids.forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=fmt(state.balance)+(id==="walletBalance"?" ":" ")+"BYG"});
 ["homeLevel","mineLevel","topLevel"].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=id==="homeLevel"?"Level "+state.level:id==="mineLevel"?"LEVEL "+state.level:state.level});
 document.getElementById("homeXp").textContent=fmt(state.xp)+" / "+fmt(state.level*100)+" XP";
 document.getElementById("xpText").textContent=fmt(state.xp)+" XP";
 document.getElementById("xpNeed").textContent=fmt(state.level*100)+" XP";
 document.getElementById("xpBar").style.width=Math.min(100,state.xp/(state.level*100)*100)+"%";
 document.getElementById("homePower").textContent="+"+fmt(state.power)+" BYG";
 document.getElementById("tapPower").textContent="+"+fmt(state.power)+" BYG";
 const history=document.getElementById("historyList");
 history.innerHTML=state.history.length?state.history.map(x=>`<div class="history-item"><span>${escapeHtml(x.label)}<small>${escapeHtml(x.date)}</small></span><b>+${fmt(x.amount)} BYG</b></div>`).join(""):'<div class="empty-state">Belum ada aktivitas. Mulai tap mining untuk mendapatkan BYG!</div>';
 document.getElementById("bonusStatus").textContent=state.lastBonus===new Date().toDateString()?"Bonus hari ini sudah diklaim. Kembali besok!":"Bonus demo dapat diklaim satu kali per hari pada perangkat ini.";
 document.getElementById("claimBonus").disabled=state.lastBonus===new Date().toDateString();
 document.getElementById("claimBonus").style.opacity=state.lastBonus===new Date().toDateString()?".5":"1";
 const leaders=[["🥇","GoldHunter","85.240 BYG"],["🥈","CryptoBoy","72.810 BYG"],["🥉","MinerKing","64.500 BYG"],["4","StarMiner","52.300 BYG"],["5","CrystalFox","41.900 BYG"],["—","Kamu",fmt(state.balance)+" BYG"]];
 document.getElementById("fullLeaderboard").innerHTML=leaders.map(x=>`<div class="leader-full"><span>${x[0]}</span><b>${x[1]}</b><span>${x[2]}</span></div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 document.getElementById("sidebar").classList.remove("open");
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();showPage(el.dataset.page)}));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("tapButton").addEventListener("click",()=>{earn(state.power,"Tap Mining");const hint=document.getElementById("tapHint");hint.textContent="+"+state.power+" BYG TERKUMPUL!";setTimeout(()=>hint.textContent="KETUK UNTUK MULAI",650)});
document.querySelectorAll(".buy-btn").forEach(btn=>btn.addEventListener("click",()=>{const cost=Number(btn.dataset.cost),power=Number(btn.dataset.power),name=btn.dataset.name;if(state.balance<cost){toast("Koin virtual belum cukup. Lakukan tap mining!");return}if(state.owned.includes(name)){toast("Item ini sudah dimiliki.");return}state.balance-=cost;state.power+=power;state.owned.push(name);addHistory("Upgrade: "+name,-cost);save();toast(name+" berhasil dibeli!")}));
document.getElementById("claimBonus").addEventListener("click",()=>{if(state.lastBonus===new Date().toDateString())return;state.lastBonus=new Date().toDateString();state.balance+=25;addXp(10);addHistory("Bonus harian",25);save();toast("Bonus +25 BYG berhasil diklaim!")});
document.getElementById("resetBtn").addEventListener("click",()=>{if(confirm("Reset semua progres demo BOY DIGITAL di perangkat ini?")){state={...defaults};save();toast("Data demo berhasil direset.")}});
document.getElementById("profileBtn").addEventListener("click",()=>toast("Profil pemain demo — fitur akun online belum diaktifkan."));
render();
