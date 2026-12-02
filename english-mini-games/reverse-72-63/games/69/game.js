import {mount,done,retry,waitFor,content,swap} from '../../play.js';

const coins=[1,2,5,10,20,50];
const colors=['#9e5841','#a8674b','#7f878c','#adb1ac','#998447','#ba8747'];
const items=['a map','a spool of rope','a small notebook','a cup of tea','a red scarf','a postcard','a brass button','a paper boat'];
const alternate=['an apple','a pencil','a ribbon','a paper fan','a biscuit','a sticker','a tiny box','a bag of seeds'];
const prices=[13,22,16,34,27,45,52,64,17,26,38,15,21,29,32,46,14,22,33,41,24,31,36,43];
const english = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const tens = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const words=(x)=>x<20?english[x]:tens[Math.floor(x/10)]+(x%10?'-'+english[x%10]:'');
function bill(n,variation){
  const item=(variation?alternate:items)[n%8];
  const price=prices[n]+(variation?1:0);
  const roundAmount=price<20?20:price<50?50:80;
  const count=n>=16 ? (n%2===0?2:3) : null;
  const target=n>=16
    ? (variation?[15,17,22,8,25,12,55,16]:[12,16,30,27,25,17,60,35])[n-16]
    : n>=8 ? roundAmount-price : price;
  const prompt=n<8 ? 'Pay exactly '+words(price)+' pence for '+item+'.'
    : n<16 ? 'The customer buys '+item+' for '+words(price)+' pence and pays '+words(roundAmount)+' pence. Give the right change.'
    : 'Give me '+words(target)+' pence in exactly '+words(count)+' coins.';
  return {target,count,item,prompt, chapter:n<8?'付账':n<16?'找零钱':'换硬币',
    hint:'pence 是便士。'+(n>=16?'凑出 '+target+' 便士，总共用 '+count+' 枚。':n>=8?'已付 '+roundAmount+' 便士，商品 '+price+' 便士，从已付款中减掉价格。':'凑出 '+target+' 便士，刚好付清。')};
}
const sum=m=>m.reduce((total,n,i)=>total+n*coins[i],0);
mount({
  id:'69',title:'港口零钱柜',style:'比利时清线冒险',skin:'port',
  action:'打开收银抽屉，给码头的小客人数对零钱。',check:'合上钱柜',reset:true,
  help:'点下面的硬币放入托盘。已投硬币可以点托盘上的对应金额拿回。先确认账单要付钱、找零，还是规定硬币枚数。',
  finish:'The harbour shop is closed for the day.',
  rounds:prices.map((_,n)=>bill(n,false)),review:prices.map((_,n)=>bill(n,true)),
  start:()=>coins.map(()=>0),
  render(t,m){
    return `<div class="counter-ticket"><div><span>${t.chapter==='换硬币'?'Coins':content(t.item)}</span><strong>${sum(m)}p</strong></div><span>${m.reduce((a,b)=>a+b,0)} 枚硬币</span></div>
      <div class="coin-tray"><span class="label">托盘</span><div class="buttons">${m.some(Boolean)?m.map((qty,i)=>qty?`<button class="take" data-act="r${i}" aria-label="拿回一枚 ${coins[i]} 便士">${coins[i]}p × ${qty}</button>`:'').join(''):'<span>空</span>'}</div></div>
      <div class="till">${coins.map((coin,i)=>`<button data-act="a${i}" aria-label="放进一枚 ${coin} 便士" style="--coin:${colors[i]}"><i>${coin}p</i></button>`).join('')}</div>`;
  },
  move(_t,m,id){
    const i=Number(id[1]);
    const count=Math.max(0,Math.min(30,m[i]+(id[0]==='a'?1:-1)));
    return swap(m,i,count);
  },
  judge(t,m){
    const amount=sum(m);
    if (!amount) return waitFor('先从零钱柜拿硬币放进托盘。');
    if(amount!==t.target) return retry(amount<t.target?'托盘里的钱还少了一点。再看一遍要求的金额。':'托盘里的钱多了。点托盘上的硬币可以退回一枚。');
    if(t.count&&m.reduce((a,b)=>a+b,0)!==t.count) return retry('金额已经对了。Exactly '+words(t.count)+' coins 限定了硬币枚数。');
    return done('叮！这次交付了 '+amount+' 便士。');
  }
});
