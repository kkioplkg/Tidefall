// Common clock for the tables, their owners and the washing lines.
// event.start/end and t are both absolute local minutes. Using m here
// would make the second afternoon inherit the first day's shower.
import {ease} from './weather.js';

export function ahead(q,minutes=10,after=0){
 const e=q.event;
 return !!e&&q.t>=e.start-minutes&&q.t<e.end+after
}
export function justCleared(q,span=16){
 const e=q.event;
 return !!e&&q.t>=e.end&&q.t<e.end+span
}
export const putAway=q=>q.rain>.019||ahead(q,10,6);
export function canvasOut(q){
 if(!q.event)return 0;
 const {start,end}=q.event;
 return ease(start-10,start-6,q.t)*(1-ease(end+5,end+13,q.t))
}
export function member(p,root,role){
 if(!root||!role)return;
 const {name,area,act,rest=false,group='',cover=false}=role;
 const info={root,name,area,act,rest,group,cover};
 (p.company??=[]).push(info);
 return info
}
