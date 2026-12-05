'use strict';
// Clothing is editable vector geometry. Only known material IDs and numeric transforms are stored.
const CRAFT_BASES=[['none','只做配饰'],['dress','蓬蓬裙'],['tee','小短袖'],['sweater','针织毛衣'],['hoodie','连帽卫衣'],['overalls','背带裤'],['cape','小披风'],['raincoat','雨衣'],['apron','围裙'],['skirt','百褶裙'],['sailor','水手服'],['kimono','和风小衫'],['vest','小马甲']];
const CRAFT_PATTERNS=[['solid','纯色'],['dots','波点'],['stripe','条纹'],['plaid','格纹'],['hearts','爱心'],['stars','星星'],['flowers','碎花'],['gingham','小方格']];
const CRAFT_COLORS=['#efd0d5','#d59aa7','#f1c9ab','#f4e1a7','#dbe4ba','#a6bf94','#c8e1dd','#99becb','#c9c6e5','#b5a0cb','#f9f4e6','#dfcfb8','#967b67','#6d8066','#7b8caa','#5b565a'];
const CRAFT_MATERIALS=[
 ['bow','头饰','缎带蝴蝶结','bow'],['ribbon','头饰','长尾丝带','ribbon'],['headband','头饰','软软发箍','headband'],['beret','头饰','画家贝雷帽','beret'],['bonnet','头饰','蕾丝小帽','bonnet'],['crown','头饰','小皇冠','crown'],['witch','头饰','魔法尖帽','witch'],['party','头饰','派对帽','party'],['sunhat','头饰','花园草帽','sunhat'],['tiara','头饰','珍珠发冠','tiara'],
 ['collar','领饰','花瓣衣领','collar'],['bowtie','领饰','小领结','bowtie'],['scarf','领饰','围巾','scarf'],['pearls','领饰','珍珠项链','pearls'],['bell','领饰','小铃铛','bell'],['tie','领饰','小领带','tie'],['medal','领饰','爱心吊坠','medal'],['bib','领饰','圆圆围兜','bib'],
 ['daisy','花草','雏菊','daisy'],['rose','花草','玫瑰花','rose'],['tulip','花草','郁金香','tulip'],['sakura','花草','樱花','sakura'],['clover','花草','四叶草','clover'],['leaf','花草','小叶片','leaf'],['lavender','花草','薰衣草','lavender'],['sunflower','花草','向日葵','sunflower'],
 ['strawberry','甜点','草莓贴布','strawberry'],['cherry','甜点','小樱桃','cherry'],['peach','甜点','蜜桃','peach'],['lemon','甜点','柠檬片','lemon'],['cookie','甜点','曲奇饼干','cookie'],['cupcake','甜点','奶油蛋糕','cupcake'],['candy','甜点','糖果','candy'],['icecream','甜点','冰淇淋','icecream'],
 ['heart','贴布','软软爱心','heart'],['star','贴布','星星补丁','star'],['moon','贴布','小月亮','moon'],['cloud','贴布','小云朵','cloud'],['paw','贴布','小爪印','paw'],['fish','贴布','小鱼','fish'],['butterfly','贴布','蝴蝶','butterfly'],['rainbow','贴布','彩虹','rainbow'],['music','贴布','音符','music'],['envelope','贴布','情书','envelope'],
 ['lace','边饰','波浪蕾丝','lace'],['ruffle','边饰','荷叶边','ruffle'],['buttons','边饰','一排纽扣','buttons'],['pocket','边饰','小口袋','pocket'],['stitch','边饰','手缝针脚','stitch'],['chain','边饰','串串珠链','chain'],['sparkle','边饰','闪闪星光','sparkle'],['ribbonstrip','边饰','装饰缎带','ribbonstrip'],['lettering','原创','文字刺绣','lettering']
].map(([id,category,name,shape])=>({id,category,name,shape}));
const CRAFT_CATEGORIES=['衣服','头饰','领饰','花草','甜点','贴布','边饰'];
const craftClone=o=>JSON.parse(JSON.stringify(o));
const craftClamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const craftHex=s=>typeof s==='string'&&/^#[0-9a-fA-F]{6}$/.test(s);
const craftId=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
function blankDesign(){return {name:'我的第一套小衣服',base:'dress',color:'#efd0d5',trim:'#fff7e8',pattern:'solid',parts:[]}}
function validDesign(d,saved=false){return !!d&&((!saved&&d.id===undefined)||typeof d.id==='string'&&/^diy_[a-z0-9_-]{1,50}$/.test(d.id))&&typeof d.name==='string'&&d.name.length<=24&&CRAFT_BASES.some(x=>x[0]===d.base)&&craftHex(d.color)&&craftHex(d.trim)&&CRAFT_PATTERNS.some(x=>x[0]===d.pattern)&&Array.isArray(d.parts)&&d.parts.length<=40&&d.parts.every(p=>typeof p.id==='string'&&/^[a-z0-9_-]{1,60}$/.test(p.id)&&CRAFT_MATERIALS.some(x=>x.id===p.asset)&&craftHex(p.color)&&Number.isFinite(p.x)&&p.x>=0&&p.x<=400&&Number.isFinite(p.y)&&p.y>=0&&p.y<=400&&Number.isFinite(p.scale)&&p.scale>=.25&&p.scale<=3&&Number.isFinite(p.rotation)&&p.rotation>=-180&&p.rotation<=180&&typeof p.flip==='boolean')&&new Set(d.parts.map(p=>p.id)).size===d.parts.length}
function validDIYData(d){if(!d||!Array.isArray(d.cats))return false;return (d.designs===undefined||Array.isArray(d.designs)&&d.designs.length<=24&&d.designs.every(x=>validDesign(x,true)))&&(d.diyDraft===undefined||d.diyDraft===null||validDesign(d.diyDraft))&&d.cats.every(c=>c.diyWear===undefined||c.diyWear===''||typeof c.diyWear==='string'&&(d.designs||[]).some(x=>x.id===c.diyWear))}
function migrateDIY(){state.designs=Array.isArray(state.designs)?state.designs.filter(d=>validDesign(d,true)).slice(0,24):[];state.cats.forEach(c=>{if(!state.designs.some(d=>d.id===c.diyWear))c.diyWear=''});if(!validDesign(state.diyDraft))state.diyDraft=null}
function craftFlower(petals=5){return Array.from({length:petals},(_,i)=>`<ellipse cx="50" cy="28" rx="12" ry="20" transform="rotate(${i*360/petals} 50 50)"/>`).join('')+'<circle cx="50" cy="50" r="12" fill="var(--ct)"/>'}
function materialShape(type){switch(type){
 case'bow':return '<path d="M47 44C31 15 8 18 13 47C6 74 33 81 48 55M54 44C70 14 94 20 86 48C95 76 70 79 53 55Z"/><path d="M29 47L44 49M58 49L74 43M25 61L45 52M59 52L76 64" fill="none" opacity=".5"/><ellipse cx="50" cy="50" rx="9" ry="13"/>';
 case'ribbon':return materialShape('bow')+'<path d="M42 57L24 93L42 87L50 96L52 61L64 95L70 84L86 88L60 54Z"/>';
 case'headband':return '<path d="M15 77C-1 0 102 0 86 77L76 76C91 19 12 18 24 77Z"/>'+ '<g transform="translate(45 -5) scale(.48)">'+materialShape('bow')+'</g>';
 case'beret':return '<path d="M14 63C-8 29 26 12 55 18C78 7 107 36 87 61L76 76L25 76Z"/><path d="M25 67Q52 73 78 64L75 79L25 79Z" fill="var(--ct)"/><path d="M53 18L58 9L67 12L61 20Z"/>';
 case'bonnet':return '<path d="M19 69C-7 16 107-8 85 69L69 67C87 25 21 27 34 66Z"/><path d="M20 68Q28 83 37 67Q44 80 50 65Q58 81 64 66Q75 81 83 66" fill="var(--ct)"/><path d="M26 70L21 98M77 70L83 98" fill="none"/>';
 case'crown':return '<path d="M15 74L8 26L34 43L51 13L67 43L93 27L85 74Z"/><path d="M16 74H85V86H16Z" fill="var(--ct)"/><circle cx="50" cy="58" r="8" fill="var(--ct)"/>';
 case'witch':return '<path d="M24 74Q40 38 49 3L67 23L62 25L80 75Z"/><ellipse cx="51" cy="79" rx="46" ry="12"/><path d="M28 61Q49 71 73 61L78 73Q51 83 23 73Z" fill="var(--ct)"/>';
 case'party':return '<path d="M14 88L51 10L86 88Z"/><circle cx="51" cy="10" r="8" fill="var(--ct)"/><path d="M31 50L65 32M24 66L72 47M17 81L78 64" stroke="var(--ct)" fill="none" stroke-width="7"/>';
 case'sunhat':return '<path d="M24 65L29 28Q51 12 74 29L79 66Z"/><ellipse cx="51" cy="71" rx="47" ry="15"/><path d="M26 54Q51 62 77 53L79 64Q52 74 24 65Z" fill="var(--ct)"/>';
 case'tiara':return '<path d="M13 71Q50 49 88 71M18 67L26 35L44 61L51 22L62 61L79 35L83 67" fill="none" stroke-width="5"/>'+[13,26,51,79,88].map((x,i)=>`<circle cx="${x}" cy="${[71,35,22,35,71][i]}" r="6" fill="var(--ct)"/>`).join('');
 case'collar':return '<path d="M6 20Q50 47 94 20L84 56L65 72L49 48L34 72L14 55Z" fill="var(--ct)"/><path d="M9 20Q50 49 91 20" fill="none" stroke="var(--cc)" stroke-width="8"/>';
 case'bowtie':return '<path d="M43 44L11 24Q0 51 11 76L44 57M56 44L89 24Q101 50 88 76L56 57Z"/><rect x="42" y="39" width="17" height="23" rx="6"/>';
 case'scarf':return '<path d="M9 22Q50 39 91 22L86 45Q51 62 13 45Z"/><path d="M45 43L42 90L68 94L66 47Z"/><path d="M44 79L66 82M46 88L46 98M54 90L54 100M63 90L63 99" stroke="var(--ct)" fill="none" stroke-width="4"/>';
 case'pearls':return '<path d="M11 28Q10 88 50 86Q90 87 90 28" fill="none"/>'+Array.from({length:11},(_,i)=>{const a=Math.PI*i/10;return `<circle cx="${50-39*Math.cos(a)}" cy="${28+55*Math.sin(a)}" r="7" fill="var(--ct)"/>`}).join('');
 case'bell':return '<circle cx="50" cy="22" r="10" fill="none"/><path d="M26 65V45Q27 20 50 30Q74 25 75 47V65L85 77H15Z"/><circle cx="50" cy="80" r="9" fill="var(--ct)"/><path d="M50 44V61" fill="none"/>';
 case'tie':return '<path d="M37 13H64L60 34H41Z" fill="var(--ct)"/><path d="M43 34H59L71 78L51 96L30 78Z"/>';
 case'medal':return '<path d="M49 31L22 4M51 31L79 4" fill="none" stroke-width="5"/><g transform="translate(12 15) scale(.75)">'+materialShape('heart')+'</g>';
 case'bib':return '<path d="M19 20L36 11Q50 50 65 11L82 20L88 67Q50 105 12 67Z"/><path d="M23 29L20 65Q50 91 80 65L77 29" stroke="var(--ct)" fill="none" stroke-dasharray="3 5"/>';
 case'daisy':return craftFlower(8);
 case'rose':return '<path d="M52 74L51 96M51 87Q22 75 28 64Q47 63 51 87M52 88Q79 75 76 64Q56 65 52 88" stroke="#8eaa7c" fill="#b4c7a0"/><path d="M25 57Q2 43 23 25Q24 3 45 15Q67 1 75 20Q99 24 82 48Q82 72 58 72Q32 83 25 57Z"/><path d="M31 45Q49 15 67 35Q83 56 52 62Q28 56 42 36Q61 26 64 45Q57 57 46 46" fill="none"/>';
 case'tulip':return '<path d="M50 65V96M49 89Q15 77 23 59Q43 63 49 89M51 84Q77 70 80 57Q59 57 51 84" stroke="#8eaa7c" fill="#b4c7a0"/><path d="M20 16L38 32L50 10L63 32L81 16L75 52Q50 82 25 52Z"/>';
 case'sakura':return craftFlower(5)+'<path d="M50 50L50 28M50 50L73 43M50 50L67 69M50 50L32 70M50 50L28 43" fill="none" opacity=".4"/>';
 case'clover':return '<path d="M50 54C0 42 7 7 32 15Q49 9 50 42Q53 2 77 15Q103 23 65 51Q105 61 80 82Q63 97 51 66Q38 106 16 80Q1 59 43 52Z"/><path d="M51 59L61 98" fill="none"/>';
 case'leaf':return '<path d="M14 83Q-1 18 90 9Q85 89 14 83Z"/><path d="M9 92L75 26M30 68L29 42M45 52L69 55M57 39L57 23" fill="none" opacity=".6"/>';
 case'lavender':return '<path d="M49 98L54 13M49 85L31 64M51 70L72 46" stroke="#819570" fill="none"/>'+[0,1,2,3,4,5].map(i=>`<ellipse cx="${i%2?59:46}" cy="${20+i*10}" rx="8" ry="12" transform="rotate(${i%2?30:-30} ${i%2?59:46} ${20+i*10})"/>`).join('');
 case'sunflower':return craftFlower(12)+'<circle cx="50" cy="50" r="18" fill="#9c7d60"/><circle cx="46" cy="46" r="2" fill="var(--ct)"/><circle cx="56" cy="52" r="2" fill="var(--ct)"/>';
 case'strawberry':return '<path d="M15 35Q14 14 50 25Q84 13 87 35Q88 69 51 94Q14 72 15 35Z"/><path d="M49 27L27 32L34 19L20 10L43 15L50 4L59 16L79 12L68 23L73 35Z" fill="#a9bc8c"/>'+[[32,45],[59,43],[75,51],[45,62],[61,70],[37,77]].map(([x,y])=>`<path d="M${x} ${y}l2 4" stroke="var(--ct)" stroke-width="3"/>`).join('');
 case'cherry':return '<path d="M28 65Q35 36 52 14Q68 32 74 65M52 14Q75 9 84 20Q68 29 52 14" stroke="#869b73" fill="#b4c59a"/><circle cx="27" cy="72" r="21"/><circle cx="74" cy="72" r="21"/><path d="M16 64l4-3M64 62l5-2" stroke="var(--ct)" stroke-width="5"/>';
 case'peach':return '<path d="M50 29Q16 4 8 44Q-3 86 50 94Q106 83 93 43Q84 8 50 29Z"/><path d="M50 29Q42 67 53 86" fill="none" opacity=".6"/><path d="M50 26Q52 3 82 8Q75 30 50 26Z" fill="#a6be90"/>';
 case'lemon':return '<circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="35" fill="var(--ct)"/>'+Array.from({length:7},(_,i)=>`<path d="M50 50L${50+31*Math.cos(i*Math.PI*2/7)} ${50+31*Math.sin(i*Math.PI*2/7)}" fill="none" stroke="var(--cc)" stroke-width="3"/>`).join('');
 case'cookie':return '<path d="M44 8L65 9L81 21L91 41L87 67L72 86L47 93L22 82L10 61L9 40L22 19Z"/>'+[[30,30],[61,23],[72,49],[44,52],[25,66],[56,77]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#93735d"/>`).join('');
 case'cupcake':return '<path d="M19 53L29 91H73L83 53Z"/><path d="M15 51Q2 35 25 31Q24 8 44 19Q62-2 70 22Q94 13 87 35Q108 45 84 55Z" fill="var(--ct)"/><path d="M35 60L39 85M51 60V85M68 60L63 85" fill="none" opacity=".45"/><circle cx="52" cy="12" r="8"/>';
 case'candy':return '<path d="M26 40L5 24L9 53L4 79L29 63M72 39L94 24L91 53L96 78L72 63Z" fill="var(--ct)"/><rect x="23" y="28" width="54" height="49" rx="16"/><path d="M39 31L32 73M55 30L47 75M70 34L62 74" stroke="var(--ct)" fill="none" stroke-width="6"/>';
 case'icecream':return '<path d="M24 48L50 98L77 48Z" fill="#dfc79c"/><path d="M33 58L60 83M66 58L40 79" fill="none" stroke="#b29c7c"/><path d="M15 48Q7 25 28 25Q28 0 51 9Q75 1 76 26Q98 27 87 49Z"/><path d="M27 35l5-4M56 22l5 3M69 37l4-5" stroke="var(--ct)" stroke-width="4"/>';
 case'heart':return '<path d="M50 29C21-7-17 37 13 62L50 93L86 62C117 32 77-6 50 29Z"/>';
 case'star':return '<path d="M50 6L63 34L94 39L72 61L78 93L50 78L21 93L27 61L5 39L37 34Z"/>';
 case'moon':return '<path d="M65 7C-8 7-6 93 62 94Q90 90 97 70C39 99 17 36 65 7Z"/>';
 case'cloud':return '<path d="M23 80C-10 80-4 40 22 43Q24 8 53 22Q80 10 83 44C114 45 111 81 80 80Z"/>';
 case'paw':return '<ellipse cx="23" cy="30" rx="11" ry="15" transform="rotate(-25 23 30)"/><ellipse cx="44" cy="18" rx="10" ry="15"/><ellipse cx="66" cy="20" rx="10" ry="15" transform="rotate(16 66 20)"/><ellipse cx="84" cy="37" rx="10" ry="14" transform="rotate(30 84 37)"/><path d="M23 75Q17 60 35 56Q50 28 68 57Q89 63 78 80Q66 89 51 80Q32 90 23 75Z"/>';
 case'fish':return '<path d="M22 50L4 27V74Z" fill="var(--ct)"/><ellipse cx="57" cy="50" rx="36" ry="25"/><circle cx="76" cy="43" r="3" fill="#5b565a"/><path d="M52 28L47 20L70 28M51 72L50 84L68 73"/>';
 case'butterfly':return '<path d="M48 49Q4-9 4 33Q1 62 34 55Q3 79 19 94Q42 99 49 59M53 49Q97-10 96 35Q99 62 66 55Q98 79 81 94Q61 99 52 59Z"/><path d="M50 35V76M50 36L41 21M51 37L61 20" stroke-width="4" fill="none"/>';
 case'rainbow':return '<path d="M10 81V59A40 40 0 0 1 90 59V81" stroke="var(--cc)" stroke-width="12" fill="none"/><path d="M24 81V59A26 26 0 0 1 76 59V81" stroke="#e8cf9f" stroke-width="12" fill="none"/><path d="M38 81V59A12 12 0 0 1 62 59V81" stroke="#adbf9d" stroke-width="12" fill="none"/>';
 case'music':return '<path d="M39 67V21L87 9V63M39 35L87 23" fill="none" stroke-width="7"/><ellipse cx="25" cy="76" rx="18" ry="12" transform="rotate(-20 25 76)"/><ellipse cx="72" cy="74" rx="18" ry="12" transform="rotate(-20 72 74)"/>';
 case'envelope':return '<rect x="7" y="22" width="86" height="62" rx="7" fill="var(--ct)"/><path d="M9 25L50 57L91 25M9 81L38 51M91 81L63 51" fill="none"/><g transform="translate(35 36) scale(.3)">'+materialShape('heart')+'</g>';
 case'lace':return '<path d="M3 29H97V49Q86 74 75 49Q63 75 51 49Q39 74 27 49Q15 74 3 49Z" fill="var(--ct)"/><path d="M4 34H96" stroke="var(--cc)" fill="none" stroke-width="7"/>'+[14,38,63,86].map(x=>`<circle cx="${x}" cy="49" r="3" fill="var(--cc)" stroke="none"/>`).join('');
 case'ruffle':return '<path d="M3 35Q14 10 26 35Q38 10 50 35Q63 10 75 35Q87 10 98 35L90 79L72 60L52 82L32 60L11 79Z"/><path d="M25 37L31 62M51 38V78M75 37L71 62" stroke="var(--ct)" fill="none"/>';
 case'buttons':return [20,50,80].map(y=>`<circle cx="50" cy="${y}" r="12" fill="var(--ct)"/><circle cx="46" cy="${y}" r="2"/><circle cx="54" cy="${y}" r="2"/>`).join('');
 case'pocket':return '<path d="M15 16H85V66Q50 102 15 66Z"/><path d="M23 26H77V62Q50 87 23 62Z" fill="none" stroke="var(--ct)" stroke-dasharray="3 4"/>';
 case'stitch':return '<path d="M5 50H95" stroke-width="2" fill="none"/>'+[12,27,42,57,72,87].map(x=>`<path d="M${x-4} 40L${x+4} 60" fill="none" stroke="var(--ct)" stroke-width="4"/>`).join('');
 case'chain':return [12,31,50,69,88].map(x=>`<circle cx="${x}" cy="50" r="10" fill="var(--ct)"/>`).join('');
 case'sparkle':return '<path d="M45 3Q44 45 8 46Q45 47 45 91Q47 48 83 46Q47 44 45 3Z"/><path d="M84 1Q84 20 68 22Q85 24 85 42Q87 25 99 23Q86 20 84 1Z" fill="var(--ct)"/>';
 case'ribbonstrip':return '<path d="M2 31Q50 47 98 31V62Q50 81 2 62Z"/><path d="M4 41Q50 57 96 42M4 55Q50 72 96 56" stroke="var(--ct)" stroke-dasharray="3 4" fill="none"/>';
 default:return '';
}}
function materialSVG(asset,color='#d6a7b1',trim='#fff7e8'){const m=CRAFT_MATERIALS.find(x=>x.id===asset);return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="--cc:${color};--ct:${trim}" fill="var(--cc)" stroke="#786d68" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${m?materialShape(m.shape):''}</svg>`}
const GARMENT_PATHS={dress:'M153 279L142 305L130 350Q200 382 270 350L256 305L247 279L230 273Q200 292 170 273Z',tee:'M156 280L126 293L133 320L158 314L160 352Q200 365 241 352L243 314L266 321L274 293L244 280L228 277Q200 295 174 277Z',sweater:'M155 278L126 296L117 333L144 342L159 318L157 356Q201 369 244 356L242 318L257 342L284 332L274 295L245 278Q200 302 155 278Z',overalls:'M171 278H183V299H219V278H232V299L247 308L251 357L211 363L201 342L191 363L151 357L155 309L170 299Z',cape:'M159 278Q200 292 242 278L284 348Q246 370 200 346Q155 371 115 349Z',raincoat:'M163 276Q198 267 238 277L268 296L278 337L255 344L242 320L246 361Q203 376 156 361L159 320L144 344L119 336L130 296Z',apron:'M174 279L168 312L150 354Q200 378 253 354L235 312L229 279Q201 294 174 279Z',skirt:'M160 318H242L264 357Q201 378 136 357Z',sailor:'M157 278L130 294L134 321L159 316L160 356Q201 370 242 356L242 315L266 322L272 294L244 278Z',kimono:'M160 278L124 294L120 331L152 341L160 317L154 357Q201 377 249 357L240 318L249 342L281 332L275 294L242 278Z',vest:'M161 280L179 275L201 301L223 275L241 280L245 354L218 364L202 352L186 364L157 354Z'};
function patternDefs(d,prefix,fit){let shapes='';const c=d.trim;if(d.pattern==='dots')shapes='<circle cx="5" cy="5" r="2"/>';if(d.pattern==='stripe')shapes='<path d="M0 2H14" stroke-width="4"/>';if(d.pattern==='plaid')shapes='<path d="M3 0V16M0 3H16" stroke-width="3" opacity=".6"/>';if(d.pattern==='gingham')shapes='<path d="M0 4H16M4 0V16" stroke-width="7" opacity=".5"/>';if(d.pattern==='hearts')shapes='<path d="M8 5C3-1 0 6 4 9L8 12L12 9C17 4 11 0 8 5Z" stroke="none"/>';if(d.pattern==='stars')shapes='<path d="M8 2L10 6L15 7L11 10L12 15L8 12L4 15L5 10L1 7L6 6Z" stroke="none"/>';if(d.pattern==='flowers')shapes='<circle cx="8" cy="5" r="3"/><circle cx="5" cy="8" r="3"/><circle cx="11" cy="8" r="3"/><circle cx="8" cy="11" r="3"/>';return `<defs><pattern id="${prefix}pattern" patternUnits="userSpaceOnUse" width="16" height="16"><g fill="${c}" stroke="${c}" stroke-width="1">${shapes}</g></pattern><clipPath id="${prefix}clip"><path d="${GARMENT_PATHS[d.base]||''}"${fit?' transform="'+fit+'"':''}/></clipPath></defs>`}
GARMENT_PATHS.hoodie=GARMENT_PATHS.sweater;
function garmentSVG(d,prefix,fit=''){if(d.base==='none')return '';let lines='';switch(d.base){case'dress':lines='<path d="M150 309Q200 327 251 309M136 348Q200 372 265 348"/><path d="M163 326L158 351M184 331L181 358M215 332L219 358M239 327L245 352" opacity=".5"/>';break;case'hoodie':lines='<path d="M167 279Q159 300 183 312L200 295L216 312Q242 298 234 279M184 307V324M218 307V324M171 330H231L228 350H174Z"/>';break;case'tee':case'sweater':lines='<path d="M166 281Q200 309 234 281M161 349Q202 361 239 349"/>';break;case'overalls':lines='<path d="M175 306H227V333Q201 348 175 333Z"/><circle cx="177" cy="300" r="3"/><circle cx="225" cy="300" r="3"/>';break;case'cape':lines='<path d="M157 280Q200 307 245 280M200 297V345"/>';break;case'apron':lines='<path d="M166 312H237M177 324H226V344Q201 358 177 344Z"/>';break;case'sailor':lines='<path d="M159 280L174 310L202 291L225 310L243 280M192 297L202 320L212 297"/>';break;case'kimono':lines='<path d="M173 277L225 329M229 277L180 329M156 330Q200 339 246 330M155 340Q200 349 247 340"/>';break;case'vest':lines='<path d="M201 301V352"/><circle cx="208" cy="319" r="2"/><circle cx="208" cy="336" r="2"/>';break;case'skirt':lines='<path d="M160 324H242M169 329L161 359M190 331L187 364M215 330L220 365M235 328L246 359"/>';break;case'raincoat':lines='<path d="M173 278L200 304L227 278M200 304V365M168 328H186V345H168M218 328H236V345H218"/>';break}return `${patternDefs(d,prefix,fit)}<g${fit?' transform="'+fit+'"':''} stroke="#867971" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="${GARMENT_PATHS[d.base]}" fill="${d.color}"/>${d.pattern==='solid'?'':`<path d="${GARMENT_PATHS[d.base]}" fill="url(#${prefix}pattern)" stroke="none"/>`}<g fill="none" stroke="${d.trim}" stroke-width="3">${lines}</g></g>`}
function designSVG(d,options={}){const pre=options.prefix||'outfit-',selected=options.selected,interact=options.interactive;
  const garmentWidth=options.sleeping?1.28:1.52;
  const garmentFit=`translate(200 279) scale(${garmentWidth} .92) translate(-200 -279)`;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="design-art" aria-label="${esc(d.name)}的设计"><g${options.transform?` transform="${options.transform}"`:''}><g>${garmentSVG(d,pre,garmentFit)}</g>${typeof drawingSVG==='function'?drawingSVG(d,pre):''}${d.parts.map(p=>`<g ${interact?`data-part="${p.id}" role="button" tabindex="0" aria-label="选择${CRAFT_MATERIALS.find(m=>m.id===p.asset)?.name}"`:''} transform="translate(${p.x} ${p.y}) rotate(${p.rotation}) scale(${p.scale})"><g transform="scale(${p.flip?-1:1} 1)"><g transform="translate(-40 -40) scale(.8)" fill="${p.color}" stroke="#786d68" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" style="--cc:${p.color};--ct:${d.trim}">${typeof customPartShape==='function'?customPartShape(p):materialShape(p.asset)}</g></g>${selected===p.id?'<rect x="-44" y="-44" width="88" height="88" rx="7" fill="none" stroke="#8d9c86" stroke-width="1.3" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><circle cx="44" cy="44" r="4" fill="#8d9c86"/>':''}</g>`).join('')}</g></svg>`}
function standingOutfitOffset(row){
  // Rows of the sprite sheet have different neck heights.
  return [17,[13,-12,-30,-53][row]];
}
function wornDesignSVG(d,prefix,row,col=0){
  const [x,y]=standingOutfitOffset(row);
  const transforms=[
    `translate(${x} ${y})`,
    `translate(18 ${y+2}) rotate(-10 200 290)`,
    `translate(-20 ${y+4}) rotate(7 200 290)`,
    `matrix(.7 -.3 .51 .62 -20 ${181+[0,-21,-34,-54][row]})`
  ];
  return designSVG(d,{prefix,transform:transforms[col],sleeping:col===3});
}
function editorDesignSVG(){
  const [x,y]=standingOutfitOffset(cat().row);
  return designSVG(craftDraft,{
    prefix:'editor-',
    selected:craftSelected,
    interactive:true,
    transform:`translate(${x} ${y})`
  });
}
function diyWearMarkup(){
  const d=(state.designs||[]).find(d=>d.id===cat().diyWear);
  return d?`<div class="diy-worn" aria-hidden="true">${wornDesignSVG(d,'worn-',cat().row,pose)}</div>`:'';
}
function diyPreview(d,row=cat().row,prefix='thumb-'){return `<div class="craft-preview-cat">${sprite(row,0)}<div class="diy-worn">${wornDesignSVG(d,prefix,row)}</div></div>`}
async function drawDIYPhoto(ctx,x,y,size,currentCat,col){
  const d=(state.designs||[]).find(d=>d.id===currentCat.diyWear);
  if(!d)return;
  const svg=wornDesignSVG(d,'photo-',currentCat.row,col).replace('<svg ','<svg width="400" height="400" ');
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  ctx.drawImage(image,x,y,size,size);
}
let craftDraft=null,craftSelected='',craftCategory='衣服',craftUndo=[],craftRedo=[],craftSaveTimer,craftDrag=null,craftSearch='';
function ensureCraft(){if(!craftDraft)craftDraft=craftClone(state.diyDraft||blankDesign())}
function craftSnapshot(){return JSON.stringify(craftDraft)}
function craftRemember(){craftUndo.push(craftSnapshot());if(craftUndo.length>60)craftUndo.shift();craftRedo=[]}
function craftPersist(){state.diyDraft=craftClone(craftDraft);clearTimeout(craftSaveTimer);craftSaveTimer=setTimeout(save,220)}
function craftChange(fn,history=true){ensureCraft();if(history)craftRemember();fn();craftPersist();refreshCraft();}
function craftCurrent(){return craftDraft.parts.find(p=>p.id===craftSelected)}
function craftUndoChange(redo=false){const from=redo?craftRedo:craftUndo,to=redo?craftUndo:craftRedo;if(!from.length)return;to.push(craftSnapshot());craftDraft=JSON.parse(from.pop());if(!craftDraft.parts.some(p=>p.id===craftSelected))craftSelected='';craftPersist();renderDIY()}
function craftMaterialGrid(){const q=craftSearch.trim().toLowerCase();if(craftCategory==='衣服')return CRAFT_BASES.filter(([id,n])=>!q||n.includes(q)).map(([id,n])=>`<button class="material-tile ${craftDraft.base===id?'selected':''}" data-action="craft-base" data-key="${id}"><span class="base-sample">${id==='none'?'<span class="none-sample">＋</span>':`<svg viewBox="85 250 240 120" fill="none">${garmentSVG({...craftDraft,base:id},'base-'+id+'-')}</svg>`}</span><small>${n}</small></button>`).join('');return CRAFT_MATERIALS.filter(m=>m.category===craftCategory&&(!q||m.name.includes(q))).map(m=>`<button class="material-tile" data-action="craft-add" data-key="${m.id}" title="添加${m.name}">${materialSVG(m.id)}<small>${m.name}</small></button>`).join('')||'<p class="subtle">这个分类里没有找到，换个词试试吧。</p>'}
function craftQuick(){const p=craftCurrent();return `<div class="craft-quick-controls" id="craftQuick">${p?`<div class="craft-quick-title"><b>${CRAFT_MATERIALS.find(m=>m.id===p.asset).name}</b><button data-action="craft-delete">移除</button></div><div class="craft-quick-ranges">${[['scale','大小',25,300,Math.round(p.scale*100)],['rotation','旋转',-180,180,Math.round(p.rotation)]].map(([k,n,min,max,v])=>`<label>${n}<input type="range" aria-label="快速${n}" min="${min}" max="${max}" value="${v}" data-craft-quick="${k}"></label>`).join('')}</div><div class="craft-quick-bottom"><div class="craft-quick-swatches">${CRAFT_COLORS.slice(0,10).map(c=>`<button style="background:${c}" data-action="craft-color" data-key="${c}" aria-label="快速调色${c}"></button>`).join('')}</div><button data-action="craft-more">更多微调</button></div>`:'<p>从素材抽屉添加一件喜欢的小配饰吧。</p>'}<button class="craft-palette-link" data-action="craft-palette">＋ 继续选素材</button></div>`}
function craftProps(){const p=craftCurrent();return `<div class="prop-section"><h3>衣服的颜色与花纹</h3><div class="craft-color-fields"><label>衣服主色<input type="color" id="craftBaseColor" value="${craftDraft.color}" aria-label="衣服主色"></label><label>领边配色<input type="color" id="craftTrimColor" value="${craftDraft.trim}" aria-label="领边配色"></label></div><div class="pattern-options">${CRAFT_PATTERNS.map(([id,n])=>`<button data-action="craft-pattern" data-key="${id}" class="${craftDraft.pattern===id?'selected':''}">${n}</button>`).join('')}</div></div><div class="prop-section"><h3>${p?CRAFT_MATERIALS.find(m=>m.id===p.asset).name:'选一件素材，开始搭配'}</h3>${p?`<div class="craft-color-fields"><label>素材颜色<input type="color" id="craftPartColor" value="${p.color}" aria-label="素材颜色"></label><span class="subtle">可任意调整位置</span></div><div class="craft-swatches">${CRAFT_COLORS.map(c=>`<button style="background:${c}" data-action="craft-color" data-key="${c}" aria-label="素材改为${c}"></button>`).join('')}</div>${[['scale','大小',25,300,Math.round(p.scale*100),'%'],['rotation','旋转',-180,180,Math.round(p.rotation),'°'],['x','左右',0,400,Math.round(p.x),''],['y','上下',0,400,Math.round(p.y),'']].map(([key,n,min,max,val,suffix])=>`<label class="craft-range">${n}<output id="craftValue-${key}">${val}${suffix}</output><input type="range" min="${min}" max="${max}" value="${val}" data-craft-range="${key}" aria-label="${n}"></label>`).join('')}<div class="layer-tools">${[['craft-copy','复制'],['craft-flip','翻转'],['craft-forward','上移一层'],['craft-backward','下移一层'],['craft-delete','移除素材']].map(([a,n])=>`<button data-action="${a}">${n}</button>`).join('')}</div>`:'<p class="subtle">点左侧素材添加，再用手指拖到想要的位置。衣服底版始终在最下方。</p>'}</div><div class="prop-section"><h3>图层 <span class="tag">${craftDraft.parts.length} / 40</span></h3><div class="craft-layers">${[...craftDraft.parts].reverse().map((p,i)=>`<button data-action="craft-select" data-key="${p.id}" class="${craftSelected===p.id?'selected':''}"><span>${materialSVG(p.asset,p.color,craftDraft.trim)}</span>${CRAFT_MATERIALS.find(m=>m.id===p.asset).name}<small>${craftDraft.parts.length-i}</small></button>`).join('')||'<p class="subtle">把喜欢的素材叠在一起。</p>'}</div></div>`}
function craftWardrobe(){return `<section class="craft-wardrobe"><div class="page-heading"><div><h2>我的设计衣橱 <span class="tag">${state.designs.length} / 24</span></h2><p>给当前选中的 ${esc(cat().name)} 换装，也可以继续修改设计。</p></div></div><div class="craft-saved-grid">${state.designs.map((d,i)=>`<article class="panel craft-saved">${diyPreview(d,cat().row,'saved-'+i+'-')}<h3>${esc(d.name)}${cat().diyWear===d.id?'<span class="tag">穿戴中</span>':''}</h3><p class="subtle">${d.parts.length} 件素材 · ${CRAFT_BASES.find(b=>b[0]===d.base)[1]}</p><div class="craft-card-actions"><button class="primary" data-action="craft-wear" data-key="${d.id}">${cat().diyWear===d.id?'脱下这套':'给猫猫穿上'}</button><button class="secondary" data-action="craft-edit" data-key="${d.id}">编辑</button></div><div class="craft-card-links"><button class="text-button" data-action="craft-clone-design" data-key="${d.id}">做一个副本</button><button class="text-button" data-action="craft-remove-design" data-key="${d.id}">移出衣橱</button></div></article>`).join('')||'<div class="panel empty">✂<p>第一套专属小衣服，等你来设计。</p></div>'}</div></section>`}
function renderDIY(){ensureCraft();$('#main').innerHTML=heading('给小猫，做一套你的设计。',`12 种衣服底版 · ${CRAFT_MATERIALS.length} 种可调色素材 · 全部免费，点选添加、拖动搭配。`)+`<div class="craft-presets"><span>从灵感开始</span>${[['picnic','草莓野餐'],['witch','月光魔法'],['sailor','海盐水手'],['flower','樱花甜心'],['chef','花园小厨']].map(([id,n])=>`<button data-action="craft-preset" data-key="${id}">${n}</button>`).join('')}<button data-action="craft-new">＋ 空白设计</button></div><div class="craft-layout"><aside class="panel craft-materials"><div class="craft-material-head"><h3>素材小抽屉</h3><span class="tag">${CRAFT_MATERIALS.length} PIECES</span></div><div class="material-categories">${CRAFT_CATEGORIES.map(n=>`<button class="${craftCategory===n?'selected':''}" data-action="craft-category" data-key="${n}">${n}</button>`).join('')}</div><input id="craftSearch" class="input craft-search" placeholder="找找蝴蝶结、珍珠、花朵…" value="${esc(craftSearch)}" aria-label="搜索本分类素材"><div class="material-grid" id="materialGrid">${craftMaterialGrid()}</div></aside><section class="craft-workbench"><div class="craft-workbench-head"><span>为 <b>${esc(cat().name)}</b> 设计</span><div class="craft-history"><button data-action="craft-undo" ${craftUndo.length?'':'disabled'} title="撤销 Ctrl+Z" aria-label="撤销">↶</button><button data-action="craft-redo" ${craftRedo.length?'':'disabled'} title="重做 Ctrl+Shift+Z" aria-label="重做">↷</button><button data-action="craft-deselect" aria-label="取消选择">✓</button></div></div><div class="craft-stage" id="craftStage"><div class="craft-stage-inner">${sprite(cat().row,0)}<div class="craft-overlay" id="craftOverlay">${editorDesignSVG()}</div><span class="craft-stage-label">CLOVER CAT ATELIER</span></div></div><p class="craft-help">点选素材后拖动 · 自由调整大小与角度 · 支持撤销</p>${craftQuick()}<label class="craft-name">给这套搭配起个名字<input id="craftName" class="input" maxlength="24" value="${esc(craftDraft.name)}" aria-label="设计名称"></label><div class="craft-save-actions"><button class="secondary" data-action="craft-save">${craftDraft.id?'保存修改':'存进衣橱'}</button><button class="primary" data-action="craft-save-wear">保存并穿上 ♡</button></div><p class="craft-draft-note" id="craftDraftNote">草稿会自动保存，随时回来接着做。</p></section><aside class="panel craft-properties" id="craftProperties">${craftProps()}</aside></div>${craftWardrobe()}`;bindCraftInputs();bindCraftDrag()}
function refreshCraft(){if(tab!=='diy')return;const overlay=$('#craftOverlay');if(overlay)overlay.innerHTML=editorDesignSVG();const props=$('#craftProperties');if(props)props.innerHTML=craftProps();const quick=$('#craftQuick');if(quick)quick.outerHTML=craftQuick();const grid=$('#materialGrid');if(grid&&craftCategory==='衣服')grid.innerHTML=craftMaterialGrid();const name=$('#craftName');if(name&&document.activeElement!==name)name.value=craftDraft.name;$$('[data-action="craft-undo"]').forEach(b=>b.disabled=!craftUndo.length);$$('[data-action="craft-redo"]').forEach(b=>b.disabled=!craftRedo.length);bindCraftInputs()}
function updateCraftArt(){if($('#craftOverlay'))$('#craftOverlay').innerHTML=editorDesignSVG();const p=craftCurrent();if(p)for(const k of ['scale','rotation','x','y']){const v=k==='scale'?Math.round(p.scale*100):Math.round(p[k]);const input=$(`[data-craft-range="${k}"]`),out=$('#craftValue-'+k);if(input)input.value=v;if(out)out.textContent=v+(k==='scale'?'%':k==='rotation'?'°':'')}$$('[data-craft-quick]').forEach(el=>{const p=craftCurrent();if(p)el.value=el.dataset.craftQuick==='scale'?Math.round(p.scale*100):Math.round(p.rotation)});$$('[data-action="craft-undo"]').forEach(b=>b.disabled=!craftUndo.length);$$('[data-action="craft-redo"]').forEach(b=>b.disabled=!craftRedo.length)}
function bindCraftInputs(){const name=$('#craftName');if(name){name.onfocus=()=>name.dataset.before=craftDraft.name;name.oninput=()=>{craftDraft.name=name.value.slice(0,24);craftPersist()};name.onchange=()=>{const after=craftDraft.name,before=name.dataset.before;if(before!==after){craftDraft.name=before;craftRemember();craftDraft.name=after;refreshCraft()}}}for(const [id,key] of [['craftBaseColor','color'],['craftTrimColor','trim'],['craftPartColor','part']]){const el=$('#'+id);if(!el)continue;let before;el.onfocus=()=>before=craftSnapshot();el.oninput=()=>{if(!before)before=craftSnapshot();if(key==='part'){const p=craftCurrent();if(p)p.color=el.value}else craftDraft[key]=el.value;craftPersist();updateCraftArt()};el.onchange=()=>{if(before&&before!==craftSnapshot()){craftUndo.push(before);craftRedo=[]}before=null;refreshCraft()}}$$('[data-craft-range]').forEach(el=>{let started=false;const begin=()=>{if(!started){craftRemember();started=true}};el.onpointerdown=begin;el.onkeydown=begin;el.oninput=()=>{begin();const p=craftCurrent();if(!p)return;const k=el.dataset.craftRange;p[k]=k==='scale'?+el.value/100:+el.value;craftPersist();updateCraftArt()};el.onchange=()=>{started=false;refreshCraft()}});$$('[data-craft-quick]').forEach(el=>{let started=false;el.onpointerdown=()=>{if(!started){craftRemember();started=true}};el.oninput=()=>{if(!started){craftRemember();started=true}const p=craftCurrent();if(p)p[el.dataset.craftQuick]=el.dataset.craftQuick==='scale'?+el.value/100:+el.value;craftPersist();updateCraftArt()};el.onchange=()=>{started=false;refreshCraft()}});const search=$('#craftSearch');if(search)search.oninput=()=>{craftSearch=search.value;$('#materialGrid').innerHTML=craftMaterialGrid()}}
function bindCraftDrag(){const stage=$('#craftStage');if(!stage)return;stage.onpointerdown=e=>{const target=e.target.closest('[data-part]');if(!target){if(e.target.closest('.craft-overlay')){craftSelected='';refreshCraft()}return}e.preventDefault();craftSelected=target.dataset.part;const p=craftCurrent(),box=stage.querySelector('.craft-stage-inner').getBoundingClientRect();craftDrag={pointer:e.pointerId,startX:e.clientX,startY:e.clientY,x:p.x,y:p.y,size:box.width,changed:false};stage.setPointerCapture(e.pointerId);refreshCraft()};stage.onpointermove=e=>{if(!craftDrag||e.pointerId!==craftDrag.pointer)return;const dx=(e.clientX-craftDrag.startX)*400/craftDrag.size,dy=(e.clientY-craftDrag.startY)*400/craftDrag.size;if(!craftDrag.changed&&(Math.abs(dx)+Math.abs(dy)>1)){craftRemember();craftDrag.changed=true}if(!craftDrag.changed)return;const p=craftCurrent();if(!p)return;p.x=craftClamp(craftDrag.x+dx,0,400);p.y=craftClamp(craftDrag.y+dy,0,400);updateCraftArt()};const end=e=>{if(!craftDrag)return;if(craftDrag.changed)craftPersist();craftDrag=null;refreshCraft()};stage.onpointerup=end;stage.onpointercancel=end;stage.onlostpointercapture=()=>{if(craftDrag){if(craftDrag.changed)craftPersist();craftDrag=null}}}
function craftAdd(id){const m=CRAFT_MATERIALS.find(m=>m.id===id);if(!m)return;if(craftDraft.parts.length>=40){toast('一套最多 40 件素材，先移除几件再添加吧。');return}let x=205,y=205,scale=.7;if(m.category==='头饰'){x=230;y=90;scale=1.05}if(m.category==='领饰'){y=281;scale=m.id==='collar'?1.4:.9}if(m.category==='花草'){x=263;y=133;scale=.65}if(m.category==='甜点'||m.category==='贴布'){y=325;scale=.5}if(m.category==='边饰'){y=349;scale=1.05}const count=craftDraft.parts.filter(p=>p.asset===id).length;craftChange(()=>{const p={id:craftId(),asset:id,x:craftClamp(x+count*9,0,400),y:craftClamp(y+count*7,0,400),scale,rotation:0,flip:false,color:m.category==='花草'&&id==='clover'?'#a6bf94':craftDraft.color};craftDraft.parts.push(p);craftSelected=p.id});if(window.matchMedia('(max-width:740px)').matches)$('#craftStage')?.scrollIntoView({behavior:'smooth',block:'start'})}
function canWearDesign(d){
  if(!state.cats.length){
    adoptModal();
    return false;
  }
  if(d.base==='none'&&!d.parts.length&&!d.strokes?.length){
    toast('先选一件衣服，或添加配饰和手绘，再给猫猫穿上。');
    return false;
  }
  return true;
}
function showEquippedDesign(d,bonus=0){
  const away=isAway();
  if(!away){
    tab='home';
    if(!activity)bubble='这套是你亲手做的，我最喜欢啦。';
  }
  render();
  const status=away?'，散步回来后就能在小屋看到':'';
  const reward=bonus?' 搭配心愿完成，+30 小鱼干。':'';
  toast(`${cat().name}穿上了「${d.name}」${status}。${reward}`);
}
function craftWear(id){
  const d=state.designs.find(x=>x.id===id);
  if(!d)return;
  if(cat().diyWear===id){
    cat().diyWear='';
    save();
    render();
    toast('先把这套衣服收好。');
    return;
  }
  if(!canWearDesign(d))return;
  cat().diyWear=d.id;
  save();
  showEquippedDesign(d);
}
function craftSave(wear=false){
  const n=$('#craftName')?.value.trim().slice(0,24)||'猫猫的新衣服';
  craftDraft.name=n;
  if(!validDesign(craftDraft)){
    toast('设计里有一件素材没有准备好，请撤销后再试。');
    return;
  }
  if(wear&&!canWearDesign(craftDraft))return;
  const index=state.designs.findIndex(d=>d.id===craftDraft.id);
  if(index<0&&state.designs.length>=24){
    toast('衣橱已保存 24 套，可以编辑已有搭配或移出一套。');
    return;
  }
  if(!craftDraft.id)craftDraft.id='diy_'+craftId();
  const outfit=craftClone(craftDraft);
  if(index<0)state.designs.unshift(outfit);
  else state.designs[index]=outfit;
  if(wear)cat().diyWear=outfit.id;
  state.diyDraft=craftClone(craftDraft);
  clearTimeout(craftSaveTimer);
  log(`为${cat().name}设计了「${outfit.name}」`);
  const challengeBonus=typeof rewardCraftChallenge==='function'?rewardCraftChallenge(outfit):0;
  save();
  sound();
  if(wear){
    showEquippedDesign(outfit,challengeBonus);
  }else{
    renderDIY();
    toast('已存进设计衣橱，随时能再修改。'+(challengeBonus?' 心愿奖励 +30 小鱼干！':''));
  }
}
function craftPreset(id){const add=(asset,x,y,scale,color,rotation=0)=>({id:craftId(),asset,x,y,scale,color,rotation,flip:false});const p={picnic:{name:'草莓野餐日',base:'dress',color:'#dfabb4',trim:'#fff7e8',pattern:'gingham',parts:[add('bow',250,94,.85,'#dfabb4',12),add('strawberry',203,326,.45,'#d68e99'),add('lace',202,350,1.35,'#dfabb4')]},witch:{name:'月光魔法师',base:'cape',color:'#b5a0cb',trim:'#f4e1a7',pattern:'stars',parts:[add('witch',217,76,1.2,'#a293bf',-9),add('moon',203,313,.43,'#f4e1a7'),add('sparkle',115,195,.6,'#f4e1a7')]},sailor:{name:'海盐水手猫',base:'sailor',color:'#99becb',trim:'#f9f4e6',pattern:'stripe',parts:[add('beret',210,87,1.1,'#c8e1dd',8),add('bowtie',202,291,.65,'#7b8caa'),add('fish',202,335,.38,'#d7c7a0')]},flower:{name:'樱花甜心',base:'dress',color:'#efd0d5',trim:'#fff7e8',pattern:'flowers',parts:[add('sakura',265,114,.72,'#dca6b8',8),add('pearls',202,280,1.05,'#dfcba8'),add('ribbonstrip',201,320,1.2,'#d59aa7')]},chef:{name:'花园小厨',base:'apron',color:'#a6bf94',trim:'#f9f4e6',pattern:'dots',parts:[add('bonnet',210,91,1.25,'#dbe4ba'),add('daisy',199,326,.4,'#f4e1a7'),add('pocket',201,338,.48,'#dbe4ba')]}}[id];if(!p)return;craftChange(()=>{craftDraft=p;craftSelected=''});renderDIY();toast('灵感搭配已放好，每一件都可以再改。')}
function craftEdit(id,copy=false){const d=state.designs.find(d=>d.id===id);if(!d)return;craftRemember();craftDraft=craftClone(d);if(copy){delete craftDraft.id;craftDraft.name=(craftDraft.name+' · 副本').slice(0,24)}craftSelected='';craftPersist();tab='diy';render();$('#craftStage')?.scrollIntoView({behavior:'smooth',block:'center'})}
function craftRemoveDesign(id){const d=state.designs.find(d=>d.id===id);if(!d)return;openModal(`<h2>把这套搭配移出衣橱？</h2><p>「${esc(d.name)}」会从已保存的作品中移出。当前设计草稿会保留。</p><div class="modal-footer"><button class="secondary" data-action="close">再留一会</button><button class="primary" id="confirmCraftRemove">移出衣橱</button></div>`);$('#confirmCraftRemove').onclick=()=>{craftDraft=craftClone(d);delete craftDraft.id;state.diyDraft=craftClone(craftDraft);state.designs=state.designs.filter(x=>x.id!==id);state.cats.forEach(c=>{if(c.diyWear===id)c.diyWear=''});save();closeModal();tab='diy';render();toast('已移出衣橱，设计保留为草稿，可以重新保存。')}}
Object.assign(actions,{'craft-palette':()=>$('.craft-materials')?.scrollIntoView({behavior:'smooth',block:'start'}),'craft-more':()=>$('#craftProperties')?.scrollIntoView({behavior:'smooth',block:'start'}),
 'craft-category':el=>{craftCategory=el.dataset.key;craftSearch='';renderDIY()},'craft-base':el=>craftChange(()=>craftDraft.base=el.dataset.key),'craft-pattern':el=>craftChange(()=>craftDraft.pattern=el.dataset.key),'craft-add':el=>craftAdd(el.dataset.key),'craft-select':el=>{craftSelected=el.dataset.key;refreshCraft()},'craft-deselect':()=>{craftSelected='';refreshCraft()},'craft-color':el=>{const p=craftCurrent();if(p)craftChange(()=>p.color=el.dataset.key)},'craft-undo':()=>craftUndoChange(),'craft-redo':()=>craftUndoChange(true),
 'craft-copy':()=>{const p=craftCurrent();if(!p)return;if(craftDraft.parts.length>=40){toast('一套最多 40 件素材。');return}craftChange(()=>{const n={...p,id:craftId(),x:craftClamp(p.x+12,0,400),y:craftClamp(p.y+12,0,400)};craftDraft.parts.push(n);craftSelected=n.id})},'craft-flip':()=>{const p=craftCurrent();if(p)craftChange(()=>p.flip=!p.flip)},'craft-delete':()=>{if(!craftCurrent())return;craftChange(()=>{craftDraft.parts=craftDraft.parts.filter(p=>p.id!==craftSelected);craftSelected=''})},'craft-forward':()=>{const i=craftDraft.parts.findIndex(p=>p.id===craftSelected);if(i<0||i===craftDraft.parts.length-1)return;craftChange(()=>[craftDraft.parts[i],craftDraft.parts[i+1]]=[craftDraft.parts[i+1],craftDraft.parts[i]])},'craft-backward':()=>{const i=craftDraft.parts.findIndex(p=>p.id===craftSelected);if(i<=0)return;craftChange(()=>[craftDraft.parts[i],craftDraft.parts[i-1]]=[craftDraft.parts[i-1],craftDraft.parts[i]])},
 'craft-new':()=>{craftChange(()=>{craftDraft=blankDesign();craftDraft.name='未命名的小设计';craftSelected=''});renderDIY()},'craft-preset':el=>craftPreset(el.dataset.key),'craft-save':()=>craftSave(),'craft-save-wear':()=>craftSave(true),'craft-edit':el=>craftEdit(el.dataset.key),'craft-clone-design':el=>craftEdit(el.dataset.key,true),'craft-remove-design':el=>craftRemoveDesign(el.dataset.key),'craft-wear':el=>craftWear(el.dataset.key),'open-diy':()=>{tab='diy';render()}
});
document.addEventListener('keydown',e=>{if(tab!=='diy'||!$('#modal').hidden||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();craftUndoChange(e.shiftKey);return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();craftUndoChange(true);return}if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();actions['craft-delete']();return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&craftCurrent()){e.preventDefault();const p=craftCurrent(),step=e.shiftKey?10:2;craftChange(()=>{if(e.key==='ArrowLeft')p.x=craftClamp(p.x-step,0,400);if(e.key==='ArrowRight')p.x=craftClamp(p.x+step,0,400);if(e.key==='ArrowUp')p.y=craftClamp(p.y-step,0,400);if(e.key==='ArrowDown')p.y=craftClamp(p.y+step,0,400)})}if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-part]')){e.preventDefault();craftSelected=e.target.closest('[data-part]').dataset.part;refreshCraft()}});
window.addEventListener('pagehide',()=>{if(craftDraft){state.diyDraft=craftClone(craftDraft);save()}});
migrateDIY();if(tab==='home')updateScene();
