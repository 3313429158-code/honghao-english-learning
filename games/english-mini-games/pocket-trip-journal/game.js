import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const spin = (items, times) => items[times % items.length];
export const set = (record, make) => ({...record, make});
const trips = [
  ['the park','rode a bike','the lake','saw ducks','the hill','took photos'],
  ['the beach','collected shells','the harbour','watched boats','the market','bought fruit'],
  ['the zoo','saw pandas','the farm','fed sheep','the forest','followed a path'],
  ['the museum','drew a picture','the library','read a story','the studio','painted a bird'],
  ['the village','met a friend','the town square','heard music','the station','bought a ticket'],
  ['the hill','flew a kite','the river','ate lunch','the woods','found a feather'],
  ['the bakery','bought bread','the cafe','drank milk','the shop','picked a postcard'],
  ['the pool','swam with my friend','the sports centre','played tennis','the playground','played basketball'],
  ['the campsite','cooked dinner','the garden','watered the flowers','the orchard','picked apples'],
  ['the island','walked to the beach','the pier','watched the sunset','the riverbank','looked at the stars'],
  ['the farm','gathered eggs','the park','played with my dog','the field','saw horses'],
  ['the flower show','took a photo','the book fair','bought a book','the music hall','listened to a song']
];
const escape = str => str.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
export const journal = set({
  no:36,mode:'journal',dir:'pocket-trip-journal',title:'口袋游记拼贴',style:'手账涂鸦混合',
  skill:'两句英文写作 · 过去时与顺序词',
  help:'根据手账线索写两句。第一句说去了哪，第二句说做了什么。写完把游记贴好。',
  pairs:trips,
  keywords:'英语写作 · 用过去时写两句游记，接纳本关列出的几种表达'
}, (places,v,id) => {
  const [place,event] = places.slice(v*2,v*2+2);
  const actionAlternatives = {
    'rode a bike':'(rode (?:a|my) bike|went cycling)','took photos':'(took (?:some )?photos|took (?:some )?pictures)',
    'collected shells':'(collected (?:some )?shells|picked up (?:some )?shells)','saw ducks':'(saw (?:some )?ducks|watched (?:some )?ducks)',
    'took a photo':'(took a photo|took a picture)','read a story':'(read a story|read a short story)',
    'bought fruit':'(bought (?:some )?fruit|got (?:some )?fruit)'
  };
  const when = spin(['Yesterday','Last Sunday','On Saturday'],(id+v)%3);
  const canon = when + ' I went to ' + place + '. Then I ' + event + '.';
  const day = escape(when.toLowerCase());
  const placeText = escape(place);
  const action = actionAlternatives[event] || escape(event);
  const where = '(?:went to|visited) ' + placeText;
  return {
    notes:[when,place,'I ' + event],
    patterns:[new RegExp('^(?:(?:first|'+day+'),? )?i '+where+'(?: '+day+')?$'),
      new RegExp('^(?:(?:then|after that|next|there),? )?i '+action+'(?: there)?$')],
    prompt:[zh('写两句：① 用 I went to… 或 I visited… 写地点。② 写 I 做了什么，可以用 Then / After that / There 开头。'),en(when + ' · Where did you go? What did you do?')],
    speech:'Where did you go? What did you do?',
    hint:'地点句用 went to 或 visited，动作句用线索里的过去式。用句号分开两句。',
    explain:'你的游记贴好了。示例：' + canon
  };
});

export default journal;
