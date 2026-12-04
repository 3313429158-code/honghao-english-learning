import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
import {rows,columns,shapes} from './game.js';

const sheetKey=(r,c)=>r*3+c;
const shapeNames=Object.keys(shapes);
const paperHole=(shape,half=false)=>shape?h('span',{class:'hole'+(half?' half':''),'aria-hidden':'true'},h('i',{class:shape})):null;
const step=(copy,...children)=>h('section',{class:'pattern-step'},h('h2',{},copy),children);

export default {
  action:'交付剪纸',
  initial:()=>({tool:null,punch:{},preview:false,seen:false}),
  ready:(_t,d)=>Object.keys(d.punch).length>0 && d.seen,
  correct:(t,d)=>Object.keys(d.punch).length===t.cuts.length && t.cuts.every(([r,c,k])=>d.punch[sheetKey(r,c)]===k),
  incomplete:'先剪至少一个图案，再展开验样。',
  feedback:(t,d)=>{
    if(Object.keys(d.punch).length>t.cuts.length) return '剪得有点多。对照每行订单，把多余图案擦掉。';
    const missed=t.cuts.find(([r,c])=>!d.punch[sheetKey(r,c)]);
    if(missed) return '还有图案没剪在要求的位置。核对 '+rows[missed[0]]+' 那一行，再找折线和外边。';
    return '位置找对了。检查 circle、diamond、star 有没有拿错模具。';
  },
  draw(t,d,ctx){
    const tool=shapeNames[d.tool];
    const number=Object.keys(d.punch).reduce((sum,k)=>sum+(Number(k)%3===0?1:2),0);
    const shown=d.preview||ctx.locked;
    const cutAt=(r,c)=>d.punch[sheetKey(r,c)];
    const showPaper=button(shown?'折回修改':'展开验样',()=>ctx.change(s=>{s.preview=!s.preview;if(s.preview)s.seen=true;}),{class:'fold-toggle','data-focus':'unfold'});
    const functionRow=h('div',{class:'fold-status'},h('strong',{},shown?'展开后的整张纸':'当前是折起来的右半张'),showPaper);
    const toolArea=step('选剪纸模具',h('div',{class:'choices paper-tools'},...shapeNames.map((shape,i)=>button(
      [paperHole(shape),en(shape)],()=>ctx.change(s=>{s.tool=i;s.preview=false;}),{
        class:'choice','aria-pressed':d.tool===i?'true':'false','data-focus':'tool'+i
      }
    ))));
    const foldGrid=h('div',{class:'fold-grid','aria-label':'折纸剪切网格'},
      h('span',{},''),en('Fold'),en('Inner'),en('Edge'),
      ...rows.flatMap((row,r)=>[en(row),...[0,1,2].map(c=>{
        const shape=cutAt(r,c);
        return button([paperHole(shape,c===0),shape?en(shape):h('span',{'aria-hidden':'true'},'＋')],()=>{
          if(!tool)return;
          ctx.change(s=>{
            const key=sheetKey(r,c);
            if(s.punch[key]===tool) delete s.punch[key];
            else s.punch[key]=tool;
            s.seen=false;
          });
        },{'class':'paper-cell'+(c===0?' fold-line':''),'aria-label':row+' row, '+columns[c]+(shape?', '+shape:''),'data-focus':'cell'+sheetKey(r,c),disabled:!tool});
      })])
    );
    const unfolded=h('div',{class:'open-paper','aria-label':'展开后的对称剪纸'},
      ...rows.flatMap((row,r)=>[2,1,0,1,2].map((c,i)=>{
        const shape=cutAt(r,c);
        return h('div',{class:'open-cell'+(i===2?' crease':''),lang:'en','aria-label':row+' row '+(shape||'blank')},
          paperHole(shape),shape?en(shape):null);
      }))
    );
    return h('div',{class:'cut-room'},toolArea,step('折纸工作台',functionRow,shown?unfolded:foldGrid,
      h('p',{class:'paper-count'},shown?'展开后共 '+number+' 个镂空':tool?'再用同一枚模具点一次，可擦除这刀。':'先选上面的一枚模具，再落剪。')));
  }
};
