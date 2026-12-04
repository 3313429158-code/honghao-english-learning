import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const set = (definition, make) => ({...definition, make});
const conversations = [
 ['permission','Mia','Ben','use the paints','use your paints','borrow your pencil','look at your book'],
 ['request','Kai','Ada','carry a heavy box','help me carry this box','move this chair for me','hold this bag for me'],
 ['offer','Jo','Finn','carry too many books','carry some of your books','take one of your bags','carry that tray'],
 ['invite','Hana','Sam','invite a friend to an activity','join our drawing club','play table tennis with me','come to our picnic'],
 ['permission','Leo','Eva','use the music equipment','use your guitar','try your drums','play your keyboard'],
 ['request','Noah','Tess','get help with a school task','show me this step','read this word for me','lend me your ruler'],
 ['offer','Owen','May','a friend would like help','open that jar for you','pick that book up for you','help you find your glove'],
 ['invite','Lara','Tom','invite a friend somewhere','come to the library with me','walk to the park together','join me for lunch'],
 ['permission','Ivy','Mo','ask before using a space','sit here','leave my bag here','put my lunch box on this shelf'],
 ['request','Aya','Max','ask a friend to do something','pass me the salt','bring me a towel','tell me the time'],
 ['offer','Lily','Ray','offer practical help','show you the way','read the sign for you','tie the ribbon for you'],
 ['invite','Jin','Vi','include a friend in a plan','make a paper boat with me','paint this picture together','come to our play']
];
const intention = {permission:'征求许可',request:'请对方帮忙',offer:'主动提供帮助',invite:'邀请对方'};
export const puppet = set({
  no:40,mode:'puppet',dir:'puppet-mic-relay',title:'微缩剧场·对白接力',style:'木偶与微缩定格',
  skill:'情景英语 · 许可、请求、主动帮助与邀请',
  help:'先读两位演员的后台便签，把麦克风交给需要开口的人，再替他送出合适的台词。',
  pairs:conversations,
  keywords:'情景对话 · 交接麦克风，辨析 May I、Could you、Shall I、Would you like to'
}, ([kind,first,second,topic,...objects],v,id) => {
  const speaker = (id+v)%2===0 ? first : second;
  const partner = speaker===first ? second : first;
  const qu = {permission:'May I ',request:'Could you ',offer:'Shall I ',invite:'Would you like to '};
  const framing = {
    permission:'wants to ask for permission before using something or doing something.',
    request:'needs the other person to do a small thing.',
    offer:'noticed the other person could use some help and wants to offer it.',
    invite:'wants the other person to join an activity.'
  };
  const action = objects[v];
  const answer = qu[kind] + action + '?';
  const fromMySide = action.replace(/\bme\b/g,'you').replace(/\bmy\b/g,'your');
  const fromTheirSide = action.replace(/\byou\b/g,'me').replace(/\byour\b/g,'my');
  const distractors = {
    permission:['You may '+action+'.','You must '+action+'.','I am going to '+action+'.'],
    request:['May I '+fromMySide+'?','I can '+fromMySide+'.','Would you like me to '+fromMySide+'?'],
    offer:['Could you '+fromTheirSide+'?','You can '+fromTheirSide+'.','I don’t want to '+action+'.'],
    invite:['I don’t want to '+action+'.','You have to '+action+'.','Did you '+action+'?']
  };
  const brief = speaker+' '+framing[kind]+' '+partner+' is waiting to listen.';
  return {people:order([first,second],id*11+v*5),person:speaker,answer,line:order([answer,...distractors[kind]],id*13+v*7+1),
    prompt:[en(brief),en('Backstage cue: '+topic+'.')],
    speech:brief,hint:intention[kind]+'可以用 '+qu[kind].trim()+'…? 留意便签里是谁要开口。',
    explain:speaker+': '+answer};
});


export default puppet;
