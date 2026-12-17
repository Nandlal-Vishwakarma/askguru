const KEY="askguru-demo";
const SEED={teachers:["Demo Teacher A","Demo Teacher B"],
students:[{id:1,name:"Sample Student 1",cls:"JEE",scores:[62,71,78]},{id:2,name:"Sample Student 2",cls:"NEET",scores:[48,41]},{id:3,name:"Sample Student 3",cls:"Class 10",scores:[80,86]}],
classes:[{id:11,title:"Rotational motion",cls:"JEE",sub:"Physics",teacher:"Demo Teacher A",when:"2026-12-18T17:00",link:"",status:"Scheduled",present:[]}],
doubts:[{id:21,student:2,sub:"Biology",q:"How is mitosis different from meiosis?",answer:""}]};
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d)return d}catch(e){}return structuredClone(SEED)}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){alert("This browser is blocking storage, so changes cannot be saved.")}}
const esc=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
const pct=v=>v==null?"–":v+"%";
function attendance(d,s){const c=d.classes.filter(k=>k.cls==s.cls&&k.status=="Done");return c.length?Math.round(100*c.filter(k=>k.present.includes(s.id)).length/c.length):null}
const nameOf=(d,id)=>(d.students.find(x=>x.id==id)||{name:"Student"}).name;
const byTime=a=>a.slice().sort((x,y)=>x.when.localeCompare(y.when));
const kpi=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`;
const empty=t=>`<p class="mute">${t}</p>`;
const btn=(a,id,t)=>`<button type="button" class="btn" data-act="${a}" data-id="${id}">${t}</button>`;
const classRow=(k,extra)=>`<div class="item"><b>${esc(k.title)}</b> <span class="chip">${k.status}</span><br><span class="mute">${esc(k.cls)} · ${esc(k.sub)} · ${esc(k.teacher)} · ${new Date(k.when).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}</span><br>${extra}</div>`;