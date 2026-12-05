import {mount,done,retry,waitFor,content} from '../../play.js';

const assignments=[
 ['Pip','I forgot my umbrella. Can you help?','Offer Pip an umbrella from the hall.',['umbrella','hall|hallway'],'You can borrow the umbrella in the hall.'],
 ['Rose','The rain is too heavy for a picnic. What should we do?','Suggest a picnic indoors.',['picnic','inside|indoors|in the house|at home'],'Let’s have the picnic indoors.'],
 ['Milo','I have the red scarf. Where shall I leave it?','Ask Milo to put it next to the cup.',['next to|beside|by','cup|mug'],'Please leave it next to the cup.'],
 ['Nia','Can we meet by the fountain today?','Suggest the library instead and name a time.',['library','tomorrow|today|this afternoon|this morning|noon|after school|[1-9]|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve'],'Can we meet at the library after school instead?'],
 ['Finn','My boots are all wet. Can I borrow something to dry them?','Offer a towel and say where it is.',['towel','on |in |under |by |next to |beside '],'You can borrow the towel on the chair.'],
 ['Uma','I have an extra ticket for tonight. Would you like to come?','Accept and thank Uma.',['thank you|thanks','yes|i can|i will|i would|i’ll|id love|i’d love|i would love|love to|happy to|glad to'],'Yes, I’d love to. Thank you!'],
 ['Kit','Can you help me carry this box now?','Say you can help after lunch.',['after lunch','help|carry|come'],'I can help you carry it after lunch.'],
 ['Lily','Our afternoon walk looks wet and cold.','Suggest warm clothes and something for the rain.',['coat|jacket|sweater|jumper|warm clothes','umbrella|raincoat|waterproof'],'Let’s wear warm coats and take an umbrella.'],
 ['Ivo','Why did you miss the boat?','Explain your reason with because.',['because','late|bus|woke|wrong|rain|overslept|lost'],'I missed it because my bus was late.'],
 ['Bo','Which animal did you paint? Why that one?','Name an animal and give a reason with because.',['because','cat|dog|rabbit|horse|owl|fox|bird|fish|turtle|duck|hedgehog|bear|lion|panda|mouse'],'I painted an owl because I like its eyes.'],
 ['May','How do I get to the bakery from the well?','Tell May to turn right and go past the bridge.',['turn right','past|go by','bridge'],'Turn right and walk past the bridge.'],
 ['Rue','Shall I take the plants indoors?','Say what to do if the wind gets stronger.',['if','wind|windy','inside|indoors|in the house|bring them in|bring the plants in'],'Bring them inside if the wind gets stronger.'],
 ['Sol','Do you still have my blue notebook?','Apologise and promise to bring it tomorrow.',['sorry|apologi','tomorrow','bring|return|give'],'I’m sorry. I’ll bring it tomorrow.'],
 ['Tia','My grandmother is coming over. What can I make for her?','Suggest tea and a snack.',['tea','cake|fruit|toast|biscuit|sandwich|cookie|muffin|pie|pastr'],'You could make some tea and a sandwich.'],
 ['Peri','I have not found a partner for the school play.','Offer to work together and ask a question.',['together|your partner|with you|be partners','?'],'We can work together. Shall we meet after class?'],
 ['Lark','I do not know what to pack for our visit to the pond.','Suggest a place to carry water and name a second item.',['water','bottle|flask|thermos','hat|boots|snack|book|binoculars|coat|towel|notebook'],'Pack a bottle of water and a pair of boots.']
];
const alternate=[
 ['Fern','My coat is at home. It is getting cold.','Offer Fern a jacket from the cupboard.',['jacket','cupboard|closet'],'You can take the jacket in the cupboard.'],
 ['Rob','It is too windy to eat in the park.','Suggest eating in the café.',['eat|lunch|have food|have a meal','café|cafe'],'Let’s eat in the café.'],
 ['Ada','I have the old key. Where does it go?','Tell Ada to leave it under the blue box.',['under|beneath|below','blue box'],'Leave it under the blue box, please.'],
 ['Elio','Shall I wait for you at the tram stop?','Pick the bookshop instead and name a time.',['bookshop|bookstore|book shop|book store','tomorrow|today|this afternoon|this morning|noon|after school|[1-9]|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve'],'Meet me at the bookshop at noon.'],
 ['Ash','I need to write a note to the cook.','Offer a pen and say where it is.',['pen','on |in |under |by |next to |beside '],'There’s a pen on my desk. You can use it.'],
 ['Lin','Would you like to join our trip to the zoo?','Accept and thank Lin.',['thank you|thanks','yes|i can|i will|i would|i’ll|id love|i’d love|i would love|love to|happy to|glad to'],'Thanks! I’d love to go.'],
 ['Rin','Can you feed my cat this morning?','Offer to feed the cat after school.',['after school','feed|cat|help'],'I can feed your cat after school.'],
 ['Ari','We are walking on a hot day. What should we take?','Suggest water and something to shade the face.',['water','hat|cap|umbrella'],'Take some water and a hat.'],
 ['Cleo','Why did you stay at home on Sunday?','Give a reason with because.',['because','ill|sick|rain|cold|busy|tired|homework|snow'],'I stayed home because I felt ill.'],
 ['Jules','Which fruit would you take on a walk? Why?','Name a fruit and give a reason with because.',['because','apple|pear|orange|banana|peach|plum|grape|mango|lemon'],'I’d take an apple because it fits in my pocket.'],
 ['Paz','How do I get to the pond from the well?','Say to turn left and go past the old gate.',['turn left','past|go by','gate'],'Turn left and go past the old gate.'],
 ['Em','Should I close the windows?','Give advice for when it starts to rain.',['if|when','rain','close|shut'],'Close the windows if it starts to rain.'],
 ['Bex','Please give my scarf back. I need it.','Say sorry and promise to return it tonight.',['sorry|apologi','tonight|this evening','bring|return|give'],'I’m sorry. I’ll bring your scarf back tonight.'],
 ['Nell','My friend is coming round. What can we have?','Suggest juice and a snack.',['juice','cake|fruit|toast|biscuit|sandwich|cookie|muffin|pie|pastr'],'We can have apple juice and toast.'],
 ['Ira','I need a partner to practise my lines.','Offer to work together and end with a question.',['together|your partner|with you|be partners','?'],'I can practise with you. When are you free?'],
 ['Una','I am going on a short bike ride. What should I pack?','Suggest a helmet and a drink.',['helmet','water|juice|drink|milk'],'Take a helmet and a bottle of water.']
];
function build([name, incoming, prompt, checks, example],i){
  return {name,incoming,prompt,checks,example, hint:'参考写法：'+example, chapter:i<4?'小邀请':i<8?'日常帮忙':i<12?'交代原因与条件':'完整回复'};
}
function normalize(text){
  return text.normalize('NFKC').toLowerCase().replaceAll("'",'’');
}
function matches(text, expected) {
  if(expected==='?') return text.includes('?');
  return expected.split('|').some(part=>{
    if(part==='[1-9]') return /\b\d{1,2}\b/.test(text);
    if(part==='apologi'||part==='pastr') return text.includes(part);
    const needle = normalize(part).trim();
    return new RegExp('(?:^|[^a-z])'+needle+'(?:$|[^a-z])','i').test(text)
      || new RegExp('(?:^|[^a-z])'+needle+'s(?:$|[^a-z])','i').test(text);
  });
}
mount({
 id:'66',title:'雨巷回信桌',style:'法式水彩童话',skin:'letter',
 action:'替绘本里的小客人回一封英文便条。',check:'检查并寄出',reset:true,
 help:'读来信和回复要求。写一句或两句英文。游戏检查本关的信息和基本标点，多种写法都可以通过；完整语法请对照示例或请老师看看。',
 finish:'All the letters are in the postbox.',
 rounds:assignments.map(build),review:alternate.map(build),
 start:()=>({line:''}),
 speak:t=>t.incoming+' '+t.prompt,
 input:(_m,_field,line)=>({line}),
 render(t,m,solved){
  return `<div class="postcard${solved?' sent':''}"><div class="letter-from">From ${t.name}</div>
    <blockquote lang="en">${content(t.incoming)}</blockquote></div>
    <label class="label reply-label" for="reply">你的英文回复</label>
    <textarea id="reply" lang="en" class="reply" data-input="line" maxlength="210" rows="3" placeholder="Write your reply here…">${content(m.line)}</textarea>
    ${solved?`<p class="play-caption" lang="en">另一种写法　${content(t.example)}</p>`:''}`;
 },
 move:()=>undefined,
 judge(t,m){
  const original=m.line.trim();
  const line=normalize(original);
  if((line.match(/[a-z]+/g)??[]).length<3) return waitFor('至少写一句完整的英文回复。');
  if(!/^[A-Z]/.test(original)||!/[.!?]$/.test(original)) return retry('检查第一句的开头大写和最后的标点。');
  if(!t.checks.every(expected=>matches(line,expected))) return retry('有一项信息还没写进去。重读回复要求，也可以点提示看一种参考写法。');
  return done('便条已寄出。内容检查通过，可以对照下方的另一种写法。');
 }
});
