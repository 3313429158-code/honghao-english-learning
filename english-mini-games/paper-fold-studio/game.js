export const shapes = {circle:'circle',diamond:'diamond',star:'star'};
export const rows = ['top','middle','bottom'];
export const columns = ['on the fold','away from the fold','near the outer edges'];
const cases = [
  [[0,0,'circle']],[[2,2,'diamond']],[[1,1,'star']],
  [[0,0,'diamond'],[2,2,'circle']],[[2,0,'star'],[1,1,'diamond']],
  [[0,2,'circle'],[0,0,'star']],[[1,1,'circle'],[1,2,'diamond']],
  [[0,1,'star'],[2,1,'circle']],[[1,0,'circle'],[2,0,'diamond']],
  [[1,0,'star'],[1,2,'circle'],[0,1,'diamond']],
  [[2,2,'star'],[0,2,'diamond'],[1,0,'circle']],
  [[0,0,'diamond'],[0,1,'circle'],[2,2,'star']],
  [[2,0,'circle'],[2,1,'star'],[2,2,'diamond']],
  [[1,2,'diamond'],[0,0,'star'],[2,1,'circle']],
  [[0,1,'diamond'],[1,0,'star'],[2,2,'circle']]
];
const place = ['on the fold','between the fold and the outer edges','near the outer edges'];
const orderLine = ([row,col,shape]) => (col===0?'One '+shape:'A pair of '+shape+'s')+' '+place[col]+' in the '+rows[row]+' row.';
export default {
  no:44,mode:'scissor',title:'折剪花样铺',style:'民间剪纸',
  skill:'英语数量与方位 · 读订单做对称剪纸',
  help:'先拿一枚模具，再点折纸格子落剪。同一格可以修改或擦除。展开验样后提交成品。',
  pairs:cases,
  make(source,variant,id){
    const fig=Object.keys(shapes);
    const cuts=source.map(([row,col,key])=>[
      (row+variant)%3,col===0?0:variant===1?3-col:col,fig[(fig.indexOf(key)+variant)%3]
    ]);
    const occupied=new Set(cuts.map(([r])=>r));
    const empty=rows.find((_row,i)=>!occupied.has(i));
    const text=cuts.map(orderLine);
    if(id>7 && empty) text.push('Keep the '+empty+' row blank.');
    const count=cuts.reduce((sum,[_r,c])=>sum+(c===0?1:2),0);
    return {cuts,speech:text.join(' '),prompt:[
      ['zh-CN',id<3?'单刀花样':id<9?'双刀花样':'三刀花样'],
      ['en',text.join('\n')]
    ],
    hint:'one 是一个，要剪在折线上。a pair of 是一对，要在折线旁剪。outer edges 指展开后外沿的两侧。',
    explain:'展开后共有 '+count+' 个镂空，数量、形状和位置都符合英文订单。'};
  }
};
