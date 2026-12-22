export const MARKETS = ['UK','USA','Portugal','Brazil'];
export const STATUSES = ['Shortlisted','Applied','Interview','Offer','Closed'];
export const EMPTY = {saved:[],tracked:{},language:'en'};
export function filterJobs(jobs,{q='',country='',mode='',source=''}={}){
 const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return jobs.filter(j=>(!country||j.country===country)&&(!mode||j.mode===mode)&&(!source||j.sourceType===source)&&words.every(w=>[j.role,j.employer,j.detail,j.country,j.mode,j.pay].join(' ').toLowerCase().includes(w)));
}
export function restoreState(raw, validIds){
 try{
  const x=JSON.parse(raw||'{}')||{}, valid=new Set(validIds);
  return {saved:[...new Set(Array.isArray(x.saved)?x.saved.filter(v=>valid.has(v)):[])],tracked:Object.fromEntries(Object.entries(x.tracked&&typeof x.tracked==='object'?x.tracked:{}).filter(([id,status])=>valid.has(id)&&STATUSES.includes(status))),language:x.language==='pt'?'pt':'en'};
 }catch{return {...EMPTY,saved:[],tracked:{}}}
}
export function toggleSaved(state,id){return {...state,saved:state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id]}}
export function trackJob(state,id,status='Shortlisted'){if(!STATUSES.includes(status))return state;return {...state,tracked:{...state.tracked,[id]:status}}}
export function untrackJob(state,id){const tracked={...state.tracked};delete tracked[id];return {...state,tracked}}
export function sourceUrl(url){try{const u=new URL(url);return u.protocol==='https:'?u.href:null}catch{return null}}
export function countStatuses(state){return Object.fromEntries(STATUSES.map(s=>[s,Object.values(state.tracked).filter(v=>v===s).length]))}
export function exportPayload(state,jobs){return {version:1,exportedAt:new Date().toISOString(),saved:state.saved.map(id=>jobs.find(j=>j.id===id)).filter(Boolean).map(j=>({id:j.id,role:j.role,employer:j.employer,country:j.country,source:j.url})),applications:Object.entries(state.tracked).flatMap(([id,status])=>{const j=jobs.find(x=>x.id===id);return j?[{id,status,role:j.role,employer:j.employer,country:j.country,source:j.url}]:[]})}}
