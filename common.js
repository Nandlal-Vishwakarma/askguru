const API_BASE="https://askguru-api-production.up.railway.app";
const TOKEN_KEY="askguru-token";
const USER_KEY="askguru-user";
const getToken=()=>{try{return localStorage.getItem(TOKEN_KEY)||""}catch(e){return ""}};
const getUser=()=>{try{return JSON.parse(localStorage.getItem(USER_KEY)||"null")}catch(e){return null}};
function setAuth(token,user){try{localStorage.setItem(TOKEN_KEY,token);localStorage.setItem(USER_KEY,JSON.stringify(user))}catch(e){}}
function clearAuth(){try{localStorage.removeItem(TOKEN_KEY);localStorage.removeItem(USER_KEY)}catch(e){}}
async function api(path,opts={}){
 const headers={"Content-Type":"application/json",...(opts.headers||{})};
 const t=getToken();
 if(t)headers.Authorization="Bearer "+t;
 const res=await fetch(API_BASE+path,{...opts,headers});
 const data=await res.json().catch(()=>({}));
 if(!res.ok){
  if(res.status===401)clearAuth();
  throw new Error(data.error||"Request failed ("+res.status+")");
 }
 return data;
}
const esc=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const pct=v=>v==null?"–":v+"%";
const byTime=a=>a.slice().sort((x,y)=>String(x.when).localeCompare(String(y.when)));
const kpi=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`;
const empty=t=>`<p class="mute">${t}</p>`;
const btn=(a,id,t)=>`<button type="button" class="btn" data-act="${a}" data-id="${id}">${t}</button>`;
const classRow=(k,extra)=>`<div class="item"><b>${esc(k.title)}</b> <span class="chip">${esc(k.status)}</span><br><span class="mute">${esc(k.cls)} · ${esc(k.sub)} · ${esc(k.teacher)} · ${new Date(k.when).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}</span><br>${extra}</div>`;
function showMsg(el,msg,isErr=false){if(!el)return;el.textContent=msg||"";el.className=isErr?"err":"live"}