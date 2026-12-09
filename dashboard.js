const API = "https://kacjeakftscxvtnvjhjd.supabase.co/functions/v1/l05-api";
const AUTH_URL = "https://kacjeakftscxvtnvjhjd.supabase.co/auth/v1/token?grant_type=password";
const PUBLIC_KEY = "sb_publishable_Fk6w7ufIPYf-JUWtAqso5g_TThFRL8v";
const $ = id => document.getElementById(id);
let accessToken = sessionStorage.getItem("l05_teacher_access") || "";
let latestCodes = [];

function esc(v){return String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function unitName(id){return ({u1:"Unità 1 · Evoluzione e classificazione dell’IA",u4:"Unità 4 · IA generativa e LLM",u5:"Unità 5 · IA multimodale",u6:"Unità 6 · Limiti, errori, bias ed etica"})[id] || id;}
async function api(action,payload={}){
 const res=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json","apikey":PUBLIC_KEY,"Authorization":"Bearer "+accessToken},body:JSON.stringify({action,...payload})});
 const data=await res.json().catch(()=>({}));
 if(!res.ok||data.success===false) throw new Error(data.error||"Errore nella comunicazione con il server.");
 return data;
}
function showDashboard(name=""){
 $("teacher-login-section").hidden=true;$("dashboard-section").hidden=false;
 $("teacher-welcome").textContent=name?"Accesso effettuato: "+name:"Sessione docente attiva.";
 loadDashboard();
}
async function loadDashboard(){
 $("dashboard-message").textContent="Caricamento dati…";
 try{
  const data=await api("teacher_dashboard");
  const people=data.participants||[], attempts=data.attempts||[];
  const completed=attempts.filter(a=>a.completed_at);
  const average=completed.length?Math.round(completed.reduce((s,a)=>s+(a.score/a.total_questions*100),0)/completed.length):0;
  $("teacher-stats").innerHTML=[
   ["Corsisti",people.length],["Quiz completati",completed.length],["Tentativi totali",attempts.length],["Media generale",completed.length?average+"%":"—"]
  ].map(([label,value])=>'<article><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></article>').join("");
  const byPerson=new Map(people.map(p=>[p.id,attempts.filter(a=>a.participant_id===p.id)]));
  $("participants-table").innerHTML=people.length?people.map(p=>{
   const list=byPerson.get(p.id)||[], done=list.filter(a=>a.completed_at);
   const avg=done.length?Math.round(done.reduce((s,a)=>s+a.score/a.total_questions*100,0)/done.length)+"%":"—";
   return '<tr><td>'+esc(p.full_name)+'</td><td>'+(p.active?'<span class="state-active">Attivo</span>':'Disattivato')+'</td><td>'+done.length+'</td><td>'+avg+'</td></tr>';
  }).join(""):'<tr><td colspan="4">Nessun corsista inserito.</td></tr>';
  const peopleById=new Map(people.map(p=>[p.id,p.full_name]));
  $("attempts-table").innerHTML=attempts.length?attempts.map(a=>{
   const date=new Date(a.started_at).toLocaleString("it-IT");
   const result=a.completed_at?(a.score+" / "+a.total_questions+" ("+Math.round(a.score/a.total_questions*100)+"%)"):"—";
   return '<tr><td>'+esc(date)+'</td><td>'+esc(peopleById.get(a.participant_id)||"Corsista")+'</td><td>'+esc(unitName(a.unit_id))+'</td><td>'+esc(result)+'</td><td>'+(a.completed_at?'<span class="state-active">Completato</span>':'<span class="state-pending">In corso</span>')+'</td></tr>';
  }).join(""):'<tr><td colspan="5">Non sono ancora presenti tentativi.</td></tr>';
  $("dashboard-message").textContent="";
 }catch(e){
  // Mantiene visibile il pannello per mostrare l'errore reale dell'API.
  // L'accesso Supabase può essere riuscito anche se il controllo docente fallisce.
  $("dashboard-message").textContent="Accesso effettuato, ma caricamento dati non riuscito: "+e.message;
  console.error("Errore teacher_dashboard:",e);
 }
}
$("teacher-login").addEventListener("submit",async e=>{
 e.preventDefault();const button=e.currentTarget.querySelector("button");button.disabled=true;button.textContent="Accesso…";$("login-message").textContent="";
 try{
  const res=await fetch(AUTH_URL,{method:"POST",headers:{"Content-Type":"application/json","apikey":PUBLIC_KEY},body:JSON.stringify({email:$("teacher-email").value.trim(),password:$("teacher-password").value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||!data.access_token)throw new Error(data.msg||data.message||data.error_description||"Email o password non corrette.");
  accessToken=data.access_token;sessionStorage.setItem("l05_teacher_access",accessToken);showDashboard(data.user?.email||"docente");
 }catch(err){$("login-message").textContent=err.message;}
 finally{button.disabled=false;button.textContent="Accedi";}
});
$("logout").onclick=()=>{sessionStorage.removeItem("l05_teacher_access");accessToken="";$("dashboard-section").hidden=true;$("teacher-login-section").hidden=false;$("teacher-password").value="";};
$("refresh").onclick=loadDashboard;
$("add-participants-form").addEventListener("submit",async e=>{
 e.preventDefault();const button=e.currentTarget.querySelector("button");const names=$("participant-names").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(!names.length)return;
 button.disabled=true;button.textContent="Creazione…";$("add-message").textContent="";latestCodes=[];
 try{
  for(const name of names){
   const data=await api("teacher_add_participant",{name});
   latestCodes.push({name:data.participant.full_name,code:data.code});
  }
  $("new-codes").innerHTML=latestCodes.map(x=>'<tr><td>'+esc(x.name)+'</td><td><strong class="code-value">'+esc(x.code)+'</strong></td></tr>').join("");
  $("new-codes-wrap").hidden=false;$("participant-names").value="";
  $("add-message").textContent="Creati "+latestCodes.length+" partecipanti. Scarica subito i codici.";
  await loadDashboard();
 }catch(err){$("add-message").textContent="Operazione interrotta: "+err.message+" I codici già creati sono mostrati qui sotto.";$("new-codes").innerHTML=latestCodes.map(x=>'<tr><td>'+esc(x.name)+'</td><td><strong>'+esc(x.code)+'</strong></td></tr>').join("");$("new-codes-wrap").hidden=!latestCodes.length;}
 finally{button.disabled=false;button.textContent="Crea partecipanti e codici";}
});
$("download-codes").onclick=()=>{
 const rows=[["Nome e cognome","Codice"],...latestCodes.map(x=>[x.name,x.code])];
 const csv="\uFEFF"+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(";")).join("\r\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="codici_corsisti_L05.csv";a.click();URL.revokeObjectURL(url);
};
if(accessToken)showDashboard();
