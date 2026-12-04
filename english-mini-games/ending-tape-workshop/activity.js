import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";
import {prepareTape} from "./audio.js";

const joined=draft=>draft.vowel?"i"+draft.stop:draft.stop;
const ipa=draft=>draft.stop?"/"+(draft.vowel?"ɪ":"")+draft.stop+"/":"—";

export default {
  action:"压好词尾",
  initial:()=>({vowel:false,stop:null}),
  ready:(_task,draft)=>draft.stop!==null,
  incomplete:"先接上 /t/ 或 /d/。听到多一拍时，再把 /ɪ/ 插在前面。",
  correct:(task,draft)=>joined(draft)===task.ending,
  feedback(task,draft) {
    if(task.ending==="id"&&!draft.vowel)return `你的磁带里少了一拍。再听 ${task.past} 的后半段。${task.rule}`;
    if(task.ending!=="id"&&draft.vowel)return `这段词尾没有多一拍。${task.rule}`;
    return `检查末尾铜片。${task.rule}`;
  },
  draw(task,draft,ctx) {
    prepareTape(task);
    const segments=h("div",{class:"tape-segments","aria-label":"你的磁带拼接预览"},
      h("div",{class:"tape-base"},h("span",{},"原形音轨"),en(task.base)),
      h("div",{class:draft.vowel?"tape-bridge installed":"tape-bridge"},
        h("span",{},"额外一拍"),en(draft.vowel?"/ɪ/":"未加")),
      h("div",{class:draft.stop?"tape-last installed":"tape-last"},
        h("span",{},"末尾铜片"),en(draft.stop?`/${draft.stop}/`:"待接"))
    );
    const vowel=button(["加一小拍 ",en("/ɪ/")],()=>ctx.change(data=>{data.vowel=!data.vowel;}),{
      class:"tape-control","data-focus":"vowel","data-vowel":"", "aria-pressed":draft.vowel?"true":"false"
    });
    const terminal=["t","d"].map(stop=>button(en(`/${stop}/`),()=>ctx.change(data=>{data.stop=stop;}),{
      class:"tape-control","data-focus":"stop-"+stop,"data-stop":stop,"aria-pressed":draft.stop===stop?"true":"false",
      "aria-label":"接 /"+stop+"/"
    }));
    return h("div",{class:"tape-desk"},
      h("section",{class:"tape-machine","aria-label":"磁带预览"},
        h("div",{class:"tape-head"},h("span",{},"过去式"),en(task.past)),
        h("div",{class:"cassette-art","aria-hidden":"true"},h("i"),h("span"),h("i")),
        segments,
        h("div",{class:"tape-output"},h("span",{},"拼好的 -ed"),h("strong",{lang:"en","aria-live":"polite"},ipa(draft)))
      ),
      h("div",{class:"tape-controls"},vowel,h("div",{class:"ending-controls",role:"group","aria-label":"选末尾铜片"},terminal)),
      ctx.locked?h("p",{class:"tape-printed"},"磁带已接好"):null
    );
  }
};
