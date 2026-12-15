// 2026-12-15: independently authored percentage problems; no number-only variant generation.
const ARCHIVED_PERCENT=T.filter(q=>q.unit==="u7");
const PERCENT_V6=[...PERCENT_V6_BASIC,...PERCENT_V6_ADVANCED,...PERCENT_V6_CHALLENGE];
for(const arr of [T,Q]){for(let i=arr.length-1;i>=0;i--)if(arr[i].unit==="u7")arr.splice(i,1);arr.push(...PERCENT_V6);}
topics.u7=new Set(PERCENT_V6.map(q=>q.topic));
PERCENT_V6.forEach(q=>q.method=rByData(q.region).method);
