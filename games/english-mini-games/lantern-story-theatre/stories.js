"use strict";

const feelings = {
  excited: '兴奋的',
  nervous: '紧张的',
  disappointed: '失望的',
  relieved: '松了一口气的',
  proud: '自豪的',
  surprised: '惊讶的',
};

const moves = {
  forward: { word: 'Step forward', meaning: '向前一步' },
  back: { word: 'Step back', meaning: '后退一步' },
  jump: { word: 'Jump', meaning: '跳起来' },
  turn: { word: 'Turn around', meaning: '转过身' },
  bow: { word: 'Bow', meaning: '鞠躬' },
  up: { word: 'Look up', meaning: '抬头看' },
  scan: { word: 'Look around', meaning: '四下张望' },
  breathe: { word: 'Take a deep breath', meaning: '深吸一口气' },
};

const acts = [
  {
    title: '歪灯街', english: 'The Crooked Lantern Lane', asset: 'alley',
    imageAlt: '倾斜的蓝紫色小屋沿鹅卵石街道排开，纸灯笼照亮路面。',
    main: [
      ['excited','forward',"Milo has been counting the days until the lantern show. It is finally here! He can't wait to see his lantern and takes one step toward it.",'盼了很多天，终于等到灯会，所以很兴奋。Toward it 表示朝灯笼走近。'],
      ['nervous','breathe',"It is Milo's turn to speak, but his hands are shaking. Before saying his first line, he slowly fills his lungs with air.",'轮到他说台词时手在抖，说明他紧张。慢慢吸满一口气是 take a deep breath。'],
      ['disappointed','back',"Milo hoped his paper lantern would shine. The little light stays dark. His friend asks him to move one step away from the workbench.",'他原本期待灯笼亮起来，结果落空，所以失望。Away from the workbench 表示退离工作台。'],
      ['relieved','scan',"Milo thought he had lost the only key. Then he finds it in his own coat pocket. He lets out a long sigh and checks to his left and right for his friend.",'以为钥匙丢了，找到后松了口气。向左右找朋友是在四下张望。'],
      ['proud','bow',"People clap when they see the lantern Milo made all by himself. He stands a little taller and bends forward at the waist to thank them.",'独立做的灯笼得到掌声，他为自己感到自豪。弯腰道谢是鞠躬。'],
      ['surprised','up',"Something bright flies over Milo's head. His eyes go wide because he did not expect to see anything there. He lifts his chin to see it.",'头顶突然飞过亮东西，他没想到会看见，表现出惊讶。抬下巴是向上看。'],
      ['nervous','scan',"Milo is about to open the show by himself. What if the crowd laughs at him? He looks from one side of the square to the other to see who is there.",'担心观众嘲笑自己，说明他很紧张。他从广场一侧看到另一侧，是四下张望。'],
      ['excited','jump',"Milo is going to play his favourite part in the show. He can hardly stand still. Both of his feet leave the ground at once.",'期待演最喜欢的角色，高兴得站不住，是兴奋。双脚同时离地是跳起来。'],
      ['disappointed','turn',"It rained on the paper banners Milo spent all morning painting. The colours ran, and he lets his shoulders drop. When a friend calls from behind, he faces the other way.",'画了一上午的旗帜被雨淋坏，他很失望。朋友从身后叫他，他转过身。'],
      ['relieved','breathe',"For a moment Milo cannot see his little dog. Then it runs safely back to him. Milo draws in a slow, full breath now that the worry is over.",'担心小狗走丢，看到它平安回来后松了口气。Draws in a slow, full breath 是深吸一口气。'],
      ['proud','forward',"Milo fixed a broken lantern on his own for the first time. He is pleased with what he managed to do. The host asks him to take a step closer to the front.",'第一次独立修好灯笼，他对自己的本领感到自豪。Closer to the front 表示向前一步。'],
      ['surprised','back',"Milo thinks the drawing on the wall is just a picture. It suddenly opens like a door! Milo's mouth falls open and he moves one step away.",'以为是画，结果突然打开，说明他惊讶。一步离开它，是向后退。'],
    ],
    review: [
      ['excited','up',"The fireworks are about to start. Milo has been waiting all evening and can hardly sit still. He lifts his eyes toward the sky.",'等了一晚的烟花终于要开始，他很兴奋。Toward the sky 表示抬头看。'],
      ['nervous','back',"It is almost time for Milo's first song. His knees feel shaky. He moves one step away from the crowd to get ready.",'首次唱歌前膝盖发抖，表现出紧张。从人群边退开一步，是后退。'],
      ['disappointed','scan',"The lantern Milo hoped to buy has already been sold. His face falls. He checks both sides of the market for another one.",'心爱的灯笼已经卖掉，他很失望。看市场两边是在四下找。'],
      ['relieved','forward',"Milo thought the street to the theatre would be closed. A neighbour says it is open after all. Milo's shoulders relax, and he moves closer to the gate.",'原以为路走不通，现在知道可以通过，他松了口气。Closer to the gate 表示往门那边上前。'],
      ['proud','up',"Milo hung the whole string of lanterns without any help. He wants to see what he managed to make. He raises his head toward the lanterns above him.",'独立挂好整串灯笼，他对自己的成果感到自豪。看上方的灯笼需要抬头。'],
      ['surprised','turn',"A voice behind Milo suddenly says his name, though he thought he was alone. His eyes widen. He faces the place the voice came from.",'以为只有自己，身后却突然有人叫他，所以惊讶。他转身朝向声音。'],
    ],
  },
  {
    title: '道具阁楼', english: 'The Crooked Props Loft', asset: 'attic',
    imageAlt: '歪斜的木阁楼里堆着道具箱，金色斜光穿过屋梁。',
    main: [
      ['proud','bow',"Milo has repaired a puppet no one else could fix. The other actors cheer for his work. He tips his upper body forward to thank them.",'修好了别人没能修好的木偶，又得到同伴肯定，他为自己自豪。上身前倾致谢是鞠躬。'],
      ['surprised','turn',"Milo thinks everyone has gone home. A tiny bell rings behind him and his brows shoot up. He faces the shelves behind his back.",'以为没人了，身后却突然响起铃声，所以惊讶。要面对身后的架子就得转身。'],
      ['relieved','back',"The tall shelf starts to shake, but an actor catches it before anything falls. Milo stops holding his breath and puts one foot farther away from the shelf.",'发现架子没有倒、道具也没掉下，他松了口气。离架子远一步，是后退。'],
      ['disappointed','scan',"Milo opens the trunk, hoping his new costume is ready. It is not inside. He sighs and checks the corners of the room for it.",'期待的新衣服没在箱子里，心里失望。查看屋子各角是在四下张望。'],
      ['excited','forward',"The director says Milo can try the flying puppet today. He grins and asks to start right now. He takes a step closer to the puppet table.",'马上能试飞行木偶，他等不及了，所以兴奋。靠近桌子是向前一步。'],
      ['nervous','breathe',"Milo must carry a long tray of fragile props. He is afraid he might drop it. Before moving, he slowly draws a lot of air in.",'害怕盘子和道具掉下去，表现紧张。慢慢吸进很多空气，是深吸一口气。'],
      ['relieved','up',"The lights go out. Then the old lamp comes back on, and Milo's hands relax. He raises his eyes to the bulb above his head.",'断电之后灯重新亮了，他放松下来。看头顶的灯泡需要抬头。'],
      ['proud','forward',"Last week Milo could not tie a single stage knot. Today he ties all three correctly. He takes one step toward the director to show his work.",'从不会到三个结都打对，他为自己的进步自豪。往导演那边迈一步是上前。'],
      ['disappointed','turn',"Milo practised for days with his favourite toy bird, but its wing is broken and it cannot be used. His shoulders sink. He faces the worktable behind him.",'最喜欢的道具坏了，之前的期待落空，所以失望。要看身后的工作台，需要转过身。'],
      ['surprised','up',"Milo thinks the rope is still. It shoots all the way to the roof without warning. His mouth drops open, and his chin rises to follow it.",'绳子毫无预警飞起来，米洛很惊讶。用视线追到屋顶，是抬头看。'],
      ['excited','jump',"Milo opens a parcel and sees the new stage coat he has been waiting for. He cannot wait to try it. For an instant, both boots are in the air.",'期待已久的新演出服到了，他兴奋得等不及。两只脚都离地，是跳起来。'],
      ['nervous','back',"Milo is about to walk across the raised stage board. He thinks about slipping and feels his legs shake. He moves one step away from the edge.",'还没上窄板就担心打滑，说明他紧张。他朝离边缘更远的方向退了一步。'],
    ],
    review: [
      ['excited','turn',"Milo learns he can show his new puppet right now. He is eager to begin. He turns to face the waiting director, who is behind him.",'等不及展示木偶，米洛很兴奋。导演在身后，要转身面对。'],
      ['nervous','up',"A tall shelf holds a glass lamp Milo must bring down. He worries that his hands will shake. He raises his eyes toward the top shelf.",'担心手发抖，说明他紧张。看高处的架子要抬头。'],
      ['disappointed','back',"Milo hoped the new puppet would have moving wings. He finds that the wings are stuck, and his smile fades. He takes a pace away from the table.",'木偶没有期待中的效果，他失望了。Away from the table 是从桌边后退。'],
      ['relieved','scan',"Milo thinks he scratched the director's glasses, but they are fine. He relaxes and checks the loft on both sides for the glasses case.",'发现眼镜没有划痕，他松了口气。看阁楼两边找眼镜盒，是四下张望。'],
      ['proud','bow',"Milo made his very first costume by himself, and his friends clap. He bends at the waist to thank them.",'第一次独立做出演出服后得到掌声，他为自己的成果自豪。弯腰致谢是鞠躬。'],
      ['surprised','jump',"A spring toy pops out of a box Milo thought was empty. His eyes open wide, and for a moment neither foot is touching the floor.",'以为空的盒子里突然弹出玩具，米洛很惊讶。两脚都没碰地说明他跳了起来。'],
    ],
  },
  {
    title: '弯月石桥', english: 'The Crooked Moon Bridge', asset: 'bridge',
    imageAlt: '蓝紫色山谷和河水之间，一座石桥斜斜伸向暖光。',
    main: [
      ['nervous','breathe',"Milo must lead the actors across the bridge in the dark. His stomach feels tight at the thought. He fills his lungs slowly before going.",'还没带队过桥就紧张到胃发紧。慢慢吸满空气，是深吸一口气。'],
      ['surprised','up',"Milo has been looking for a lost ribbon on the ground. It suddenly flutters right over him, and his brows shoot up. He raises his chin to follow it.",'原本在地上找，丝带却突然从头顶飘过，所以惊讶。他抬头追着看。'],
      ['excited','forward',"A friend tells Milo they can start the bridge scene right away. He has been looking forward to it all week. He takes one pace toward the first stone.",'盼了一周，马上就能演这场，他很兴奋。Toward the first stone 是朝第一块石头走近。'],
      ['relieved','turn',"Milo is sure that a note fell into the river. Then a friend says the note is safe. Milo stops worrying and faces the friend behind him.",'确认便条没有掉进河里，他松了口气。他转过身，面向身后的朋友。'],
      ['disappointed','back',"Milo hoped to see his painted moon in the river, but clouds hide it completely. His smile fades. He moves one step away from the riverbank.",'本来想看月亮倒影，云却全挡住了，他很失望。离开河岸一步，是后退。'],
      ['proud','bow',"Milo built a safe little footbridge for the tiny puppets. Everyone notices how neatly it fits. He bends forward in thanks when they clap.",'独立完成的小桥获得夸赞，他为成果自豪。观众鼓掌时弯腰致谢是鞠躬。'],
      ['relieved','breathe',"Milo thinks his friend's boot is stuck between two stones. His friend pulls the boot free without getting hurt. Milo finally takes air in slowly and fully.",'朋友的靴子拔出来了，人也没受伤，所以他松了口气。缓慢吸满一口气是深吸气。'],
      ['proud','scan',"Milo solved the group's crossing problem by finding the firm stones. He feels pleased about helping everyone. He checks the whole area on both sides for the next group.",'他找到结实的石头，帮大家解决了过桥问题，因此自豪。检查周围两边，是四下张望。'],
      ['nervous','back',"Milo has to step into the brightest pool of light on the bridge. He is afraid of forgetting his next line. He moves a little farther from the light.",'害怕忘台词让他紧张。他离亮处远了一步，即后退。'],
      ['excited','jump',"Milo hears the first notes of his favourite song under the bridge. He wants the dance to start at once. He springs up with both feet.",'一听到最爱的歌就想马上开始跳舞，是兴奋。Springs up with both feet 是双脚跳起。'],
      ['surprised','turn',"The river looks empty, but a toy boat bumps into the bridge behind Milo. His mouth falls open. He turns his body to face the sound.",'以为河里没东西，身后却突然有小船撞桥，所以惊讶。转过身面向声音。'],
      ['disappointed','scan',"Milo hoped to find the little paper boat he made, but the river has carried it away. He sighs and checks along both banks for it.",'盼着找到亲手做的小船却发现它漂远了，他很失望。沿两侧河岸寻找是四下张望。'],
    ],
    review: [
      ['excited','breathe',"Milo just heard his team can give an extra show tomorrow. He is eager to start planning. His friend asks him to fill his lungs slowly before talking.",'期待再演一场，等不及安排，是兴奋。朋友要他先慢慢深吸一口气。'],
      ['nervous','forward',"Milo is not sure he can say the long speech clearly. His hands feel cold. When his name is called, he takes one pace toward the microphone.",'担心长台词说不好，紧张得手发冷。朝话筒迈步是向前。'],
      ['disappointed','up',"The lantern Milo waited to see is hidden by a tree. He sighs and lifts his eyes to check whether the branches leave a gap.",'盼着看灯笼却被树挡住，他很失望。去看上方树枝，要抬头。'],
      ['relieved','back',"Milo thinks a crack in the bridge is real. The painter shows him it is only paint. Milo relaxes and moves back one pace so others can see.",'发现裂缝是画出来的，他松了口气。他退一步让别人也能看见。'],
      ['proud','turn',"Milo gets his new dance right after a week of practice. He stands tall and smiles at what he achieved. A friend cheers from behind, so Milo faces that friend.",'练了一周终于跳对，他为自己的进步自豪。朋友在身后欢呼，他转身看。'],
      ['surprised','scan',"A second moon suddenly appears in the water next to the real one's reflection. Milo did not expect it, and his eyes widen. He checks on both sides to look for its source.",'没想到水里出现第二个月亮，米洛很惊讶。他观察两侧，是四下张望。'],
    ],
  },
  {
    title: '午夜剧场', english: 'The Midnight Palace Stage', asset: 'stage',
    imageAlt: '砖红色大幕分向两侧，暖金舞台光落在歪斜的木地板上。',
    main: [
      ['proud','bow',"Milo finally performs the difficult last scene he has worked on for weeks. He knows he has done his best. At the applause, he bends forward at the waist.",'练了几周后顺利演完难度最高的一幕，他对自己的努力感到自豪。听见掌声后弯腰谢幕是鞠躬。'],
      ['nervous','scan',"Milo is about to speak in front of a full theatre for the first time. His heart is racing and he worries he will be too quiet. He checks the seats on his left and right.",'第一次面对满场观众，担心声音太小，说明他紧张。看两侧座位是四下张望。'],
      ['surprised','back',"Milo thinks the last prop is a flat painted tree. Its branches suddenly unfold right in front of him, and his eyes go round. He takes a step away from it.",'以为是平面道具却突然展开枝叶，他很惊讶。他向离树更远的方向后退。'],
      ['relieved','breathe',"Milo thinks he has forgotten the ending, but his partner whispers the missing line. The worry leaves him. He draws the air in slowly until his lungs are full.",'忘掉的台词找回来了，所以他松了口气。慢慢把空气吸满是深吸一口气。'],
      ['excited','up',"Milo hears that the audience has asked for another song. He cannot wait to sing it. He raises his head toward the spotlight above him.",'观众想再听一首，米洛等不及开唱，是兴奋。看上方的聚光灯得抬头。'],
      ['disappointed','turn',"The group hoped to use its long ribbon, but the director has to cut that part of the show. Milo's shoulders fall. He faces the actor who calls from behind the curtain at his back.",'练习过的彩带段落被删掉了，米洛失望。他要转身面对身后喊他的演员。'],
      ['relieved','forward',"Milo thought the broken curtain would end the show early. The stage worker gets it open again, and Milo relaxes. He takes a step toward the audience.",'坏掉的幕布恢复正常，演出能继续，他松了口气。朝观众迈一步是向前。'],
      ['surprised','up',"The actors think the play is over. A shower of paper stars falls from above without warning. Milo's jaw drops, and he lifts his face toward the stars.",'演完后突然落下纸星星，米洛完全没想到，所以惊讶。他抬起脸往上看。'],
      ['disappointed','breathe',"Milo expected to play his favourite scene, but the show must end before it. He feels let down. His friend asks him to slowly fill his lungs with air.",'期待演最喜欢的一幕却因时间不够取消，他很失望。朋友请他慢慢深吸一口气。'],
      ['excited','jump',"Milo hears the crowd ask for his favourite dance. He grins and cannot stay still. He pushes off the floor with both feet.",'观众点了他最喜欢的舞，他兴奋得站不住。双脚离开地板，是跳起来。'],
      ['proud','forward',"Milo helped a younger actor remember every line. He smiles at what they achieved together. He takes a pace toward the front to stand beside that actor.",'帮助小演员顺利说出台词，他为两人的成果感到自豪。他向台前走一步。'],
      ['nervous','turn',"The director asks Milo to read a new part now, and Milo has not practised it. He worries about getting it wrong. Then he faces the director who stands behind him.",'没有练过的新台词马上就要读，害怕念错表现出紧张。导演在身后，需要转身面对。'],
    ],
    review: [
      ['excited','forward',"The theatre calls Milo back for his favourite scene. He is eager to perform again. He takes one pace toward the centre of the stage.",'马上能再演最喜欢的一幕，他很兴奋。朝舞台中央走一步是上前。'],
      ['nervous','breathe',"Milo is about to say the first line of the new show. He is worried about forgetting it. He slowly fills his lungs before he speaks.",'担心忘记开场台词，所以紧张。开口前缓慢吸气是深吸一口气。'],
      ['disappointed','jump',"Milo hoped the evening show would go ahead, but a storm cancels it. He feels let down. Before he leaves, he practises a move that takes both feet off the floor.",'盼着演出的计划因暴风雨落空，米洛很失望。练习双脚离地的动作是跳起来。'],
      ['relieved','turn',"A new actor forgets a line, but Milo sees that a partner has already helped. The tension goes out of his shoulders. He faces the director behind him.",'发现伙伴已经帮助忘词的小演员，他放松下来、松了口气。他转身面向导演。'],
      ['proud','scan',"Milo worked hard to build the grand stage, and the whole audience cheers. He stands tall and looks across the seats from left to right.",'亲手做的舞台获得喝彩，米洛为成果自豪。从左到右看观众席，是四下张望。'],
      ['surprised','bow',"Instead of a quiet ending, the room suddenly bursts into applause. Milo's brows go up. Then he bends at the waist to thank the crowd.",'原以为会安静结束，掌声突然响起，让他惊讶。他弯腰向观众致谢，是鞠躬。'],
    ],
  },
];

const finaleScenes = [
  ['excited','Milo has waited all week for the puppet parade. He cannot sit still now that it is about to start.',
    'Milo is eager to try the new shadow puppets. His feet keep tapping as the curtain rises.','期待的表演马上开始，他很兴奋。'],
  ['nervous','Milo is opening the show alone. His hands shake as he thinks about forgetting his words.',
    'Milo has to read a part he has never seen. What if he makes a mistake in front of everyone?','怕自己在台上出错，他很紧张。'],
  ['disappointed','Milo hoped his drawing would be on the programme, but there was no room for it.',
    'Milo wanted to perform his dance tonight. The director says it will have to wait until next week.','期待做的事这次没能实现，他很失望。'],
  ['relieved','Milo thought the bell was broken. Then the site keeper tests it and the bell rings perfectly.',
    'Milo was afraid he had lost his script. His sister finds it safe in his bag.','原先担心的事解决了，他松了口气。'],
  ['proud','Milo built a shadow theatre from old boxes. The audience claps for the work he did on his own.',
    'Milo practised every day until he could say all the lines. He is pleased with the work he has put in.','自己的努力有了成果，他感到自豪。'],
  ['surprised','Milo expects a bird puppet. A dragon pops out of the box instead and his eyes go wide.',
    'Milo thought the show was over. A second curtain opens and reveals a whole new stage.','发生了意料之外的事，他感到惊讶。'],
  ['excited','Milo has been looking forward to the costume race. He grins as his team is called.',
    'The director picks Milo for his favourite part. He can hardly wait to start.','马上就能参加期待的活动，他很兴奋。'],
  ['nervous','The stage is much bigger than Milo expected. His knees shake as he waits to enter.',
    'Milo hears his name and worries that he might start singing at the wrong time.','要上场时担心出错，他很紧张。'],
  ['disappointed','Milo made a paper boat for the show, but it tore just before he could use it.',
    'Milo hoped to share the stage with his friend, but his friend is too ill to come.','他盼的事没成，所以很失望。'],
  ['relieved','Milo fears that the rain will cancel the show. A helper tells him they can perform inside.',
    'Milo cannot find a younger actor. She waves to him from a safe spot beside the stage.','知道情况平安或有办法解决，他松了口气。'],
  ['proud','Milo finishes the hardest song without missing a note. He smiles at what he has managed to do.',
    'Milo helps the new cast learn every cue. He feels pleased when the group performs the whole scene.','练习或帮助伙伴有了成果，他感到自豪。'],
  ['surprised','Milo opens what he thinks is an empty box. Bright ribbons spring out and he gasps.',
    'Milo expects the hall to be quiet. Suddenly everyone stands and starts to clap.','突然出现没想到的事，他很惊讶。'],
];

function finaleRow(index, variant) {
  const [feeling, main, review, hint] = finaleScenes[index];
  const usable = ['forward','back','jump','turn','bow','up','scan','breathe'];
  const first = usable[(index + variant * 3) % usable.length];
  const second = usable[(index + 1 + index % 4 + variant * 3) % usable.length];
  const a = moves[first].word.toLowerCase(), b = moves[second].word.toLowerCase();
  const directions = [
    'The stage note says: “First, ' + a + '. Then, ' + b + '.”',
    'The director says: “Before you ' + b + ', ' + a + '.”',
    'The stage note says: “After you ' + a + ', ' + b + '.”',
  ][(index + variant) % 3];
  return [feeling,first,(variant ? review : main) + ' ' + directions,
    hint + ' 他先' + moves[first].meaning + '，再' + moves[second].meaning + '。', second];
}

acts.push({
  title: '双动作谢幕', english: 'The Two-Cue Finale', asset: 'stage',
  imageAlt: '纸灯笼照亮的童话舞台。',
  main: finaleScenes.map((_,index) => finaleRow(index,0)),
  review: finaleScenes.map((_,index) => finaleRow(index,1)),
});
