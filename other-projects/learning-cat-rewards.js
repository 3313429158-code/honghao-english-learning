/* Shared, browser-local learning rewards for weekly practice and Clover Cat. */
(function () {
  'use strict';
  const WEEK_KEY='grade5-week-20261130-v1', GAME_KEY='clover-cat-v1', KEY='learning-cat-orders-v1';
  const base=new URL('.',document.currentScript.src);
  const catalog=[
    {id:'treat',name:'奶香小饼干',icon:'🍪',type:'food',cost:2,desc:'一份小零食 · 饱腹 +20，心情 +25'},
    {id:'tuna',name:'金枪鱼罐头',icon:'🥫',type:'food',cost:3,desc:'一份香香的罐头 · 饱腹 +40，心情 +12'},
    {id:'bow',name:'蝴蝶结',icon:'🎀',type:'wear',cost:8,desc:'领到猫猫衣橱，可给喜欢的小猫戴上'},
    {id:'flower',name:'小花发夹',icon:'🌼',type:'wear',cost:8,desc:'一朵戴在头顶的小花 · 永久收藏'},
    {id:'scarf',name:'暖暖围巾',icon:'🧣',type:'wear',cost:12,desc:'领到猫猫衣橱 · 永久收藏'},
    {id:'plant',name:'绿意小盆栽',icon:'🪴',type:'deco',cost:10,desc:'摆进猫猫的小屋，添一点小森林'},
    {id:'star',name:'星星挂饰',icon:'✦',type:'deco',cost:12,desc:'送到小屋布置 · 永久收藏'},
    {id:'rug',name:'草莓奶油地毯',icon:'◉',type:'deco',cost:15,desc:'软软的地毯 · 适合猫猫打滚'}
  ];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read=(key,fallback)=>{let raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback};
  function validOrder(o){let item=catalog.find(i=>i.id===o?.itemId);return !!item&&typeof o.id==='string'&&/^cat-[a-z0-9-]{8,100}$/.test(o.id)&&o.cost===item.cost&&Number.isFinite(o.at)&&o.at>0&&(!o.deliveredAt||Number.isFinite(o.deliveredAt))}
  function ledger(){let l=read(KEY,{version:1,orders:[]});if(l?.version!==1||!Array.isArray(l.orders)||!l.orders.every(validOrder)||new Set(l.orders.map(o=>o.id)).size!==l.orders.length)throw Error('兑换记录暂时读不出来，请先保留存档，刷新后再试。');return l}
  function orders(){return ledger().orders}
  function spent(){return orders().reduce((n,o)=>n+o.cost,0)}
  function wallet(){let g=read(WEEK_KEY,{})?.gemData||{},earned=Object.values(g.awards||{}).reduce((n,a)=>n+(a?.amount===1?1:0),0),otherSpent=(g.redemptions||[]).reduce((n,r)=>n+(Number.isInteger(r.cost)&&r.cost>0?r.cost:0),0),catSpent=spent();return {earned,spent:otherSpent+catSpent,balance:earned-otherSpent-catSpent,catSpent}}
  function game(){let g=read(GAME_KEY,null);return g&&g.version===1&&Array.isArray(g.cats)?g:null}
  function owned(id){const i=catalog.find(i=>i.id===id);return i?.type!=='food'&&(game()?.owned?.includes(id)||orders().some(o=>o.itemId===id))}
  function announce(){window.dispatchEvent(new Event('learning-cat-change'))}
  // All reservation/delivery writes use one lock. The lease is for browsers without Web Locks.
  async function transaction(fn){
    if(navigator.locks?.request)return navigator.locks.request('learning-cat-rewards-v1',fn);
    const lockKey=KEY+'-lock',token='lock-'+Math.random().toString(36).slice(2),until=Date.now()+4500;
    while(Date.now()<until){let lock=read(lockKey,null);if(!lock||lock.expires<Date.now()){localStorage.setItem(lockKey,JSON.stringify({token,expires:Date.now()+5000}));await new Promise(r=>setTimeout(r,35+Math.random()*30));if(read(lockKey,null)?.token===token){try{return await fn()}finally{if(read(lockKey,null)?.token===token)localStorage.removeItem(lockKey)}}}await new Promise(r=>setTimeout(r,45))}
    throw Error('另一页正在保存兑换，请稍后再点一次。');
  }
  async function purchase(id){return transaction(()=>{let item=catalog.find(i=>i.id===id);if(!item)throw Error('没有找到这件用品。');if(owned(id))throw Error('已经有这件用品，去猫猫屋里使用吧。');let w=wallet();if(w.balance<item.cost)throw Error('钻石还不够，再完成几题吧。');let l=ledger(),order={id:'cat-'+Date.now().toString(36)+'-'+(crypto.randomUUID?.()||Math.random().toString(36).slice(2)),itemId:id,cost:item.cost,at:Date.now()};l.orders.push(order);localStorage.setItem(KEY,JSON.stringify(l));announce();return order})}
  function receiptIds(g){return Array.isArray(g.learningReceipts)?g.learningReceipts.filter(x=>typeof x==='string'):[]}
  function applyItem(g,o){let item=catalog.find(i=>i.id===o.itemId);g.learningReceipts=receiptIds(g);if(g.learningReceipts.includes(o.id))return false;
    if(item.type==='food'){g.food??={tuna:0,treat:0};g.food[item.id]=(Number.isFinite(g.food[item.id])?g.food[item.id]:0)+1}
    else {g.owned??=[];if(!g.owned.includes(item.id))g.owned.push(item.id);if(item.type==='deco'){g.deco??=[];if(!g.deco.includes(item.id))g.deco.push(item.id)}}
    g.learningReceipts.push(o.id);g.logs??=[];g.logs.unshift({text:'学习钻石兑换：'+item.name+'已送到小屋',time:Date.now()});g.logs=g.logs.slice(0,35);return true;
  }
  async function deliver(makeFresh){return transaction(()=>{let l=ledger(),g=game()||makeFresh(),changed=false,added=[];for(let o of l.orders){if(o.deliveredAt)continue;if(applyItem(g,o)){changed=true;added.push(o.itemId)}}
    // Save goods plus receipt in one write, then acknowledge delivery. Recovery never adds twice.
    if(changed){g.last=Date.now();localStorage.setItem(GAME_KEY,JSON.stringify(g))}
    let acknowledged=false;for(let o of l.orders)if(!o.deliveredAt&&receiptIds(g).includes(o.id)){o.deliveredAt=Date.now();acknowledged=true}
    if(acknowledged){localStorage.setItem(KEY,JSON.stringify(l));announce()}return {game:g,added};
  })}
  // An already-open cat tab must not erase receipts written by a delivery in another tab.
  function mergeDeliveredReceipts(g){const saved=game(),ids=receiptIds(g),received=new Set(receiptIds(saved||{}));for(let o of orders())if(o.deliveredAt&&!ids.includes(o.id)&&received.has(o.id)){applyItem(g,o);ids.push(o.id)}return g}
  function rememberDelivered(g){g.learningReceipts=[...new Set([...receiptIds(g),...orders().filter(o=>o.deliveredAt).map(o=>o.id)])];return g}
  function describe(o){let i=catalog.find(i=>i.id===o.itemId);return {...o,name:i.name,icon:i.icon,status:o.deliveredAt?'已送到小屋':'待送到小屋'}}
  function report(){return orders().map(describe).map(o=>`${o.name}｜${o.cost}颗钻石｜${o.status}｜${new Date(o.at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})}`).join('\n')}
  function exportLedger(){return JSON.parse(JSON.stringify(ledger()))}
  async function mergeBackup(incoming){if(!incoming)return;return transaction(()=>{if(incoming.version!==1||!Array.isArray(incoming.orders)||!incoming.orders.every(validOrder))throw Error('猫猫兑换备份格式不正确。');let l=ledger();for(let o of incoming.orders){let old=l.orders.find(t=>t.id===o.id);if(!old)l.orders.push(o);else if(o.deliveredAt&&!old.deliveredAt)old.deliveredAt=o.deliveredAt}localStorage.setItem(KEY,JSON.stringify(l));announce()})}

  let buying=false;
  function renderStore(target){if(typeof target==='string')target=document.querySelector(target);if(!target)return;try{let w=wallet();target.innerHTML=catalog.map(item=>{let has=owned(item.id),pending=item.type!=='food'&&orders().some(o=>o.itemId===item.id&&!o.deliveredAt),stock=item.type==='food'?game()?.food?.[item.id]:null;return `<article class="cat-supply-card"><div class="cat-supply-icon" aria-hidden="true">${item.icon}</div><h3>${item.name}</h3><p>${item.desc}${Number.isFinite(stock)?'<br>小屋背包：'+stock+'份':''}</p><strong>💎 ${item.cost} 颗</strong><button type="button" class="primary" data-cat-reward="${item.id}" ${buying||has||w.balance<item.cost?'disabled':''}>${has?(pending?'已兑换 · 待送达':'小屋里已有'):w.balance<item.cost?'还差 '+(item.cost-w.balance)+' 颗':'兑换'+(item.type==='food'?'一份':'用品')}</button></article>`}).join('')}catch(e){target.textContent=e.message}}
  function historyMarkup(){return [...orders()].reverse().map(describe).map(o=>`<li class="cat-delivery-row"><div><strong>${o.icon} ${o.name}</strong><span>💎 ${o.cost} 颗 · ${new Date(o.at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})}</span></div><b>${o.status}</b></li>`).join('')}
  document.addEventListener('click',async e=>{let b=e.target.closest('[data-cat-reward]');if(!b||b.disabled||buying)return;buying=true;b.disabled=true;try{await purchase(b.dataset.catReward);notify('兑换好了！打开猫猫屋，用品会自动送到。')}catch(err){notify(err.message)}finally{buying=false;announce()}});
  function notify(text){let el=document.getElementById('catRewardMessage');if(el)el.textContent=text;window.dispatchEvent(new CustomEvent('learning-cat-notice',{detail:text}))}
  window.addEventListener('storage',e=>{if([KEY,WEEK_KEY,GAME_KEY].includes(e.key))announce()});
  const style=document.createElement('style');style.textContent=`.cat-supply-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.cat-supply-card{display:flex;flex-direction:column;align-items:center;text-align:center;border:2px solid #d7e6c8;border-bottom:7px solid #c4d9b4;border-radius:24px;padding:22px 16px;background:#fff;min-width:0}.cat-supply-icon{display:grid;place-items:center;width:84px;height:84px;border-radius:25px;background:#f8ffe9;border:2px solid #e0ecc6;font-size:43px;margin-bottom:16px}.cat-supply-card h3{font-size:22px;margin:0 0 10px;color:#35545d}.cat-supply-card p{flex:1;color:#5d7475;font-size:15px;line-height:1.8;overflow-wrap:anywhere}.cat-supply-card strong{display:block;color:#468327;margin:10px 0 18px}.cat-supply-card button{width:100%;min-height:48px}.cat-supply-banner{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding:20px 23px;margin:20px 0;background:#f3ffe9;border:2px solid #cee3ba;border-radius:22px}.cat-supply-banner p{margin:6px 0;color:#5c7361}.cat-supply-link{display:inline-flex;justify-content:center;align-items:center;min-height:44px;padding:10px 16px;border-radius:14px;border:2px solid #afd18c;border-bottom:5px solid #95bb70;background:#e8f9d9;color:#376719;text-decoration:none;font-weight:800;line-height:1.5;touch-action:manipulation}.cat-supply-link:hover{background:#def5c9}.cat-supply-link:focus-visible{outline:3px solid #487e2d;outline-offset:3px}.cat-delivery-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid #e0e9db;list-style:none}.cat-delivery-row span{display:block;font-size:13px;color:#627670}.cat-delivery-row b{font-size:14px;color:#517837}.cat-reward-message{white-space:pre-line;color:#4b6b38;min-height:26px}.cat-learning-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.cat-learning-banner{margin:0 0 20px}.cat-supply-grid button:disabled{opacity:.55;cursor:default}@media(max-width:760px){.cat-supply-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.cat-supply-card{padding:18px 11px}.cat-supply-card h3{font-size:18px}.cat-supply-banner{padding:16px}.cat-supply-banner .cat-supply-link{width:100%}.cat-delivery-row{flex-wrap:wrap}.cat-learning-bar{width:100%}}@media(max-width:360px){.cat-supply-grid{grid-template-columns:1fr}}`;
  document.head.append(style);
  window.LearningCatRewards={catalog,WEEK_KEY,GAME_KEY,KEY,wallet,spent,orders,owned,purchase,deliver,mergeDeliveredReceipts,rememberDelivered,report,exportLedger,mergeBackup,renderStore,historyMarkup,catUrl:new URL('clover-cat/',base).href,weeklyUrl:new URL('../mengmeng/review/weekly-challenge-20261130/',base).href};
})();
