export type Stage='ready'|'focus'|'restReady'|'rest';
export type Clock={stage:Stage,focus:number,rest:number,end:number,left:number,id:string};
export type Round={id:string,finished:number,seconds:number,complete:boolean};
export const initial=(focus=25,rest=5):Clock=>({stage:'ready',focus,rest,end:0,left:focus*60000,id:''});
export const remaining=(s:Clock,now:number)=>s.end?Math.max(0,s.end-now):s.left;
export function toggle(s:Clock,now:number):Clock {
 if(s.end)return {...s,left:remaining(s,now),end:0};
 return {...s,stage:s.stage==='restReady'?'rest':s.stage==='ready'?'focus':s.stage,end:now+s.left,id:s.stage==='ready'?crypto.randomUUID():s.id};
}
export function finish(s:Clock,now:number):{next:Clock,round?:Round}{
 if(s.stage!=='focus')return {next:initial(s.focus,s.rest)};
 const left=remaining(s,now);return {next:{...s,stage:'restReady',end:0,left:s.rest*60000},round:{id:s.id,finished:s.end&&left===0?s.end:now,seconds:Math.floor((s.focus*60000-left)/1000),complete:left===0}};
}
export function display(ms:number){const sec=Math.ceil(ms/1000);return [Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':')}
