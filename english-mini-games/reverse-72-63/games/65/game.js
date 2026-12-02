import {mount,done,retry,waitFor,swap} from '../../play.js';
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const names=['周一','周二','周三','周四','周五','周六','周日'];
const routine=['Feed the goat','Water the herbs','Visit the mill','Practise the whistle','Clean the pond','Pack a picnic','Check the fence','Meet the baker'];
const alternate=['Feed the ducks','Pick the berries','Walk the dog','Play the drum','Read by the pond','Visit the library','Sweep the path','Meet the weaver'];
const clauses=[
  ['on Monday.',[0]],['from Tuesday to Thursday.',[1,2,3]],['every weekday.',[0,1,2,3,4]],['on both weekend days.',[5,6]],
  ['on every day except Monday and Friday.',[1,2,3,5,6]],['on the first three days of the week.',[0,1,2]],
  ['on the last two weekdays.',[3,4]],['on Wednesday, then again two days later.',[2,4]],
  ['once this week, on the day before Thursday.',[2]],['twice this week, on the days just before and after Friday.',[3,5]],
  ['on Thursday and the following two days.',[3,4,5]],['every other day, starting on Monday.',[0,2,4,6]],
  ['every other day, starting on Tuesday.',[1,3,5]],['every weekday except Wednesday.',[0,1,3,4]],
  ['twice this week, but only on the weekend.',[5,6]],['on the first weekday and the last weekend day.',[0,6]],
  ['exactly three times this week. Any weekdays are fine.',3,[0,1,2,3,4]],
  ['twice this week. Any days after Tuesday are fine.',2,[2,3,4,5,6]],
  ['once this week, but only before Friday. Any of those days is fine.',1,[0,1,2,3]],
  ['exactly four times this week. Do not choose a weekend day.',4,[0,1,2,3,4]],
  ['exactly twice this week. At least one day must be on the weekend.',2,[0,1,2,3,4,5,6],1],
  ['exactly three times this week. One day must be Monday, and none can be on the weekend.',3,[0,1,2,3,4],0,[0]],
  ['exactly three times this week. You must choose Saturday and Sunday, plus any one weekday.',3,[0,1,2,3,4,5,6],0,[5,6]],
  ['exactly twice this week. Keep Sunday and all days before Thursday free.',2,[3,4,5]]
];
const newClauses=[
  ['on Thursday.',[3]],['from Wednesday to Friday.',[2,3,4]],['each day from Monday to Friday.',[0,1,2,3,4]],['on Saturday and Sunday.',[5,6]],
  ['on every day except Tuesday and Sunday.',[0,2,3,4,5]],['on the last three days of the week.',[4,5,6]],
  ['on the first two weekdays.',[0,1]],['on Thursday, then again two days later.',[3,5]],
  ['once this week, on the day before Saturday.',[4]],['twice this week, on the days just before and after Tuesday.',[0,2]],
  ['on Wednesday and the following two days.',[2,3,4]],['every other day, starting on Wednesday.',[2,4,6]],
  ['every other day, starting on Thursday.',[3,5]],['every weekday except Friday.',[0,1,2,3]],
  ['once this week. Any weekend day is fine.',1,[5,6]],['on the last weekday and the first weekend day.',[4,5]],
  ['twice this week. Any weekdays are fine.',2,[0,1,2,3,4]],
  ['exactly three times this week. Any day before Saturday is fine.',3,[0,1,2,3,4]],
  ['once this week, but only after Wednesday. Any of those days is fine.',1,[3,4,5,6]],
  ['exactly three times this week. Keep all weekend days free.',3,[0,1,2,3,4]],
  ['exactly three times this week. At least one day must be on the weekend.',3,[0,1,2,3,4,5,6],1],
  ['exactly twice this week. One day must be Friday, and neither can be on the weekend.',2,[0,1,2,3,4],0,[4]],
  ['exactly three times this week. You must choose Monday and Tuesday, plus any one weekend day.',3,[0,1,5,6],0,[0,1]],
  ['exactly twice this week. Keep Monday and all days after Thursday free.',2,[1,2,3]]
];
function schedule([clause,map,available,minWeekend=0,required=[]],n,review){
 const exact=Array.isArray(map);
 const daysToUse=exact?map:available;
 const count=exact?map.length:map;
 const hint=exact?'把结系在'+map.map(i=>names[i]).join('、')+'。':
   '总共系 '+count+' 天。可选：'+daysToUse.map(i=>names[i]).join('、')+'。'+(required.length?'必选：'+required.map(i=>names[i]).join('、')+'。':'')+(minWeekend?'至少选 '+minWeekend+' 天周末。':'');
 return {count,daysToUse,minWeekend,required,hint, prompt:(review?alternate:routine)[n%8]+' '+clause,
   chapter:n<8?'找约定日':n<16?'隔天与例外':'自己安排'};
}
mount({
 id:'65',title:'绿结周历',style:'凯尔特平面装饰',skin:'weave',
 action:'按英文约定，把绿结系到这一周。',check:'合上周历',reset:true,
 help:'点击一天系上结，再点同一天可解开。周六和周日在下一行。条件允许时，不同排法都能通过。',
 finish:'Next week begins with a fresh page.',
 rounds:clauses.map((c,n)=>schedule(c,n,false)),review:newClauses.map((c,n)=>schedule(c,n,true)),
 start:()=>days.map(()=>false),
 render(_t,m,solved){
  return `<div class="weave-board${solved?' tied':''}"><div class="label">Weekdays</div>
    <div class="weekdays">${days.slice(0,5).map((day,i)=>dayCell(i,day,m)).join('')}</div>
    <div class="label">Weekend</div><div class="weekend">${days.slice(5).map((day,i)=>dayCell(i+5,day,m)).join('')}</div></div>
    <p class="play-caption">已系 ${m.filter(Boolean).length} 天</p>`;
 },
 move:(_t,m,i)=>swap(m,Number(i),!m[i]),
 judge(t,m){
  const selected=m.flatMap((set,i)=>set?[i]:[]);
  if(!selected.length) return waitFor('先按约定，在周历上系好日期。');
  if(selected.length!==t.count) return retry('先核对次数，这一周要安排几天？');
  if(selected.some(i=>!t.daysToUse.includes(i))||t.required.some(i=>!m[i])) return retry('次数对了。再看看有没有必须系上或需要空出来的某一天。');
  if(selected.filter(i=>i>=5).length<t.minWeekend) return retry('At least one day on the weekend 表示周末至少需要一天。');
  return done('这份安排符合所有的英文约定。');
 }
});
function dayCell(i,day,m){
 return `<button data-act="${i}" aria-label="${day}" aria-pressed="${m[i]}"><span>${day.slice(0,3)}</span><i class="knot" aria-hidden="true"></i></button>`;
}
