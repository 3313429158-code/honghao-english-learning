export const sources = [
  {id:'paper',label:'薄纸',sound:'rustle',symbol:'▤',intro:'纸片摩擦'},
  {id:'leaves',label:'干树叶',sound:'crunch',symbol:'✹',intro:'干叶压碎'},
  {id:'wood',label:'木片',sound:'tap',symbol:'▰',intro:'木片敲碰'},
  {id:'water',label:'水碗',sound:'splash',symbol:'≈',intro:'石子落水'}
];
const scenes = [
 ['纸盒里的秘密',[0,0,2,1]],['岸边的一步',[1,1,3,0]],['松果落水',[2,0,3,1]],['落叶与便条',[0,1,1,0]],
 ['石桥下的雨',[3,0,2,0]],['夜归的田鼠',[1,0,2,1]],['沙沙的礼袋',[2,1,0,0]],['藏在雨披下',[3,1,0,1]],
 ['溪边散步',[1,1,3,1]],['壁炉旁的地图',[0,0,2,0]],['雨滴与落叶',[3,0,1,0]],['敲两下试音',[2,0,2,1]],
 ['树洞后的纸页',[0,1,0,0]],['由响到轻',[3,1,3,0]],['干叶上的小脚印',[1,0,1,1]],['森林片尾',[3,1,2,0]]
];
const level = id=>id<4?'第一幕 · 听懂四种声音':id<10?'第二幕 · 留心先后顺序':'第三幕 · 区分轻声和响亮';
const intensity = volume=>volume?'loud':'soft';
const cue = (prop,volume)=>'a '+intensity(volume)+' '+sources[prop].sound;
export default {
  no:45,mode:'foley',title:'森林拟音铺',style:'拉毛剪纸',
  skill:'声音词与顺序词 · 录制两格森林音效',
  help:'读英文分镜。选道具和强弱，把声音录进两格音轨。可以试听整条音轨，也可以重新录一格。',
  pairs:scenes,
  make(entry,variant,id){
    const [name,[a,x,b,y]]=entry;
    const shift=(prop,n)=>(prop+n)%sources.length;
    const tape=variant===1 ? [[shift(b,1),x],[shift(a,1),y]]
      : variant===2 ? [[shift(a,2),1-x],[shift(b,2),1-y]]
      : [[a,x],[b,y]];
    const [first,second]=tape.map(([prop,volume])=>cue(prop,volume));
    let text;
    if(id<4) text='First, record '+first+'. Then record '+second+'.';
    else if(id<10) text='Record '+second+' after '+first+'.';
    else text='Record '+first+' before '+second+'.';
    const glossary='rustle 沙沙声，crunch 嘎吱声，tap 敲击声，splash 溅水声。soft 较轻，loud 较响。';
    return {tape,speech:text,prompt:[['zh-CN',variant?level(id)+' · 换场试录':level(id)+' · '+name],['en',text]],
      hint:glossary+' before 后面的是后发生的声音，after 后面的是先发生的声音。',
      explain:'音轨顺序是 '+first+' → '+second+'。'};
  }
};
