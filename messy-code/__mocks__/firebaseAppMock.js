let data = {};
const at = p => p.split("/").filter(Boolean).reduce((x,k)=>x?.[k],data);
const snapshot = (value,key)=>({key,val:()=>value,forEach:fn=>Object.entries(value||{}).forEach(([k,v])=>fn(snapshot(v,k)))});
function ref(p=""){const listeners=new Set();const target={get data(){return data},set(v){if(!p)data=v;else data[p]=v;for(const fn of listeners)fn(snapshot(at(p)));return Promise.resolve()},flush(){},on(e,fn){listeners.add(fn);fn(snapshot(at(p)))},off(e,fn){listeners.delete(fn)},orderByChild(){return target},update(v){return target.set({...at(p),...v})}};return target;}
Object.defineProperty(ref,"data",{get:()=>data,set:v=>{data=v}});
export default {ref};
