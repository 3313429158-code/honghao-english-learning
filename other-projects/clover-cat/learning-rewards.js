(function(){
  'use strict';
  const rewards=window.LearningCatRewards;if(!rewards)return;
  const header=document.createElement('div');header.className='cat-learning-bar';header.innerHTML=`<button class="secondary" type="button" id="learningDiamondShop">💎 <span id="learningDiamondCount">0</span> 学习钻石</button><a class="cat-supply-link" href="${rewards.weeklyUrl}">去做五天闯关</a>`;document.querySelector('.topbar').after(header);
  function balance(){try{$('#learningDiamondCount').textContent=rewards.wallet().balance}catch{$('#learningDiamondCount').textContent='—'}}
  function store(){openModal(`<h2>给猫猫的学习礼物</h2><p>完成五天闯关赚💎，换喜欢的小零食、配饰和小屋装饰。</p><p><b id="catShopBalance"></b> · <a href="${rewards.weeklyUrl}">回到五天闯关</a></p><div id="catRewardMessage" class="cat-reward-message" role="status" aria-live="polite"></div><div id="catSupplyStore" class="cat-supply-grid"></div><p class="subtle">同一浏览器里共享钻石。零食到账后去喂食，配饰在衣橱里穿戴，装饰可在小屋布置中收起或摆放。</p><button class="secondary" type="button" data-action="close">回小屋看看</button>`);refreshStore()}
  function refreshStore(){balance();if($('#catSupplyStore')){try{$('#catShopBalance').textContent='💎 '+rewards.wallet().balance+' 颗可用'}catch{}rewards.renderStore('#catSupplyStore')}}
  let delivering=false;
  async function receive(){if(delivering)return;delivering=true;try{const result=await rewards.deliver(fresh);if(result.added.length||(result.game.learningReceipts||[]).some(id=>!(state.learningReceipts||[]).includes(id))){state=result.game;if(typeof migrateDIY==='function')migrateDIY();updateHeader();if(!gameRunning&&$('#modal').hidden)render();if(result.added.length)toast('学习礼物送到了：'+result.added.map(id=>rewards.catalog.find(i=>i.id===id).name).join('、'))}refreshStore()}catch(err){toast(err.message)}finally{delivering=false}}
  const originalCloset=renderCloset;renderCloset=function(){originalCloset();const el=document.createElement('div');el.className='cat-supply-banner cat-learning-banner';el.innerHTML=`<div><h3>💎 用学习钻石补充猫猫用品</h3><p>小饼干、罐头、配饰和小屋装饰，都能用闯关钻石兑换。</p></div><button class="primary" id="closetDiamondShop" type="button">打开钻石补给站</button>`;$('#main').prepend(el);$('#closetDiamondShop').onclick=store};
  $('#learningDiamondShop').onclick=store;
  window.addEventListener('learning-cat-change',()=>{balance();refreshStore();if(!delivering)receive()});
  window.addEventListener('focus',receive);
  window.addEventListener('storage',e=>{if(e.key===rewards.GAME_KEY){try{const latest=JSON.parse(e.newValue);if(latest?.version===1&&Array.isArray(latest.cats)){state=latest;updateHeader();if(!gameRunning&&$('#modal').hidden)render()}}catch{}}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)receive()});
  balance();receive();
})();
