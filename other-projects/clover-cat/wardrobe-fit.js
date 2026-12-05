'use strict';
/* Sprite-specific paper-doll rig. All geometry uses the same 400-unit frame as the cat atlas. */
const FIT_ROW_SHIFT=[0,-35,-45,-75];
const FIT_ATLAS_URL=new URL('assets/cats.webp',document.currentScript.src).href;
let fitAtlasData='',fitAtlasPromise;
function ensureFitAtlas(){
  if(fitAtlasData)return Promise.resolve(fitAtlasData);
  if(!fitAtlasPromise)fitAtlasPromise=fetch(FIT_ATLAS_URL).then(r=>{if(!r.ok)throw Error('Cat atlas unavailable');return r.blob()}).then(blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{fitAtlasData=reader.result;resolve(fitAtlasData)};reader.onerror=reject;reader.readAsDataURL(blob)})).catch(e=>{fitAtlasPromise=null;throw e});
  return fitAtlasPromise;
}
// Shoulders follow the rounded torso; hems leave room for the original paws.
Object.assign(GARMENT_PATHS,{
  tee:'M115 258Q200 278 285 258Q307 280 314 315Q318 345 286 352Q200 369 112 352Q86 345 90 314Q93 280 115 258Z',
  sweater:'M143 258Q200 280 257 258Q285 279 294 311L291 346Q268 360 243 354L202 357L160 354Q133 360 109 346L108 313Q120 280 143 258Z',
  hoodie:'M143 258Q200 274 257 258Q281 281 292 308L289 349Q263 360 238 355H163Q134 360 111 349L109 311Q120 281 143 258Z',
  dress:'M146 257Q200 279 255 257L266 300Q277 328 295 353Q201 377 106 353Q125 328 134 300Z',
  cape:'M143 258Q200 279 257 258Q274 298 303 345Q267 365 220 349L202 329L182 349Q137 367 99 345Q126 299 143 258Z',
  overalls:'M145 257H164L169 289Q202 302 232 289L237 257H256L261 290Q282 313 288 350L219 360L202 343L184 360L113 350Q120 313 139 290Z',
  raincoat:'M142 257Q201 274 258 257Q281 281 293 311L292 351Q248 370 202 357Q158 370 108 351L109 312Q119 281 142 257Z',
  apron:'M161 260L171 286Q201 299 232 286L241 260L255 289L249 310L281 353Q201 375 120 353L151 309L146 289Z',
  skirt:'M133 307Q201 323 270 307Q281 334 300 353Q201 377 102 353Q124 334 133 307Z',
  sailor:'M143 258Q200 275 257 258Q282 280 291 303Q299 328 284 347Q201 365 117 347Q104 328 112 304Q120 280 143 258Z',
  kimono:'M143 258Q200 276 257 258L287 287L297 327L280 349Q202 371 120 349L102 327L113 288Z',
  vest:'M147 260L175 256L201 288L228 256L255 260Q245 287 270 307L283 349L224 362L202 344L181 362L118 349L131 306Q157 287 147 260Z'
});
const FIT_SEAMS={
  tee:'M133 278Q200 306 270 278M118 350Q200 367 284 350M143 313L141 336Q166 344 190 336M218 336Q245 344 271 336L268 313',
  sweater:'M146 278Q200 305 255 278M114 343Q201 362 288 343M128 331Q152 340 178 334M224 334Q252 340 278 331',
  hoodie:'M157 273Q154 288 178 304L201 289L225 304Q249 289 244 273M184 300V318M218 300V318M171 319H233L230 342H174Z',
  dress:'M151 279Q200 306 250 279M134 306Q200 328 268 306M113 349Q200 371 289 349M144 319L133 350M179 327L174 360M223 327L230 360M257 319L273 350',
  cape:'M153 277Q201 300 249 277M201 290V321M133 329Q156 342 179 333M224 333Q254 342 271 329',
  overalls:'M171 266L174 298M232 266L229 298M177 305H226V323Q202 339 177 323ZM202 333V342',
  raincoat:'M167 269L201 298L235 269M201 298V346M166 315H185V330H166M218 315H237V330H218M155 341Q202 358 245 341',
  apron:'M177 280Q201 295 224 280M163 308Q201 321 239 308M180 320H223V335Q201 350 180 335Z',
  skirt:'M154 315Q201 328 248 315M162 325L151 347M183 328L178 354M217 328L224 354M240 325L253 347',
  sailor:'M160 273L173 301L201 285L229 301L242 273M192 294L201 315L211 294M156 333Q201 347 246 333',
  kimono:'M173 268L224 315M230 268L180 315M155 316Q200 327 247 316M155 326Q201 338 248 326',
  vest:'M201 289V338M157 334L184 345M219 345L246 334'
};
garmentSVG=function(d,prefix,fit=''){
  if(d.base==='none')return '';
  const path=GARMENT_PATHS[d.base];
  return `${patternDefs(d,prefix,fit)}<defs><linearGradient id="${prefix}shade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#6b5a42" stop-opacity=".1"/></linearGradient></defs><g${fit?' transform="'+fit+'"':''} stroke="#7d7268" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${path}" fill="${d.color}"/>${d.pattern==='solid'?'':`<path d="${path}" fill="url(#${prefix}pattern)" stroke="none"/>`}<path d="${path}" fill="url(#${prefix}shade)" stroke="none"/><path d="${FIT_SEAMS[d.base]||''}" fill="none" stroke="${d.trim}" stroke-width="2.8"/>${d.base==='vest'?'<circle cx="208" cy="307" r="2" fill="'+d.trim+'"/><circle cx="208" cy="326" r="2" fill="'+d.trim+'"/>':''}</g>`;
};
const FIT_POSES=[
  {
    body:'M145 260Q119 293 113 326Q107 361 141 378L296 379Q334 365 330 330Q330 300 307 264Z',
    head:'M0 0H400V266L365 269Q340 288 307 287Q226 310 145 295Q97 293 74 263L0 263Z',
    paws:'M161 336Q178 324 197 332Q222 333 224 355L224 400H151L151 353ZM237 331Q260 323 280 334Q300 344 295 369L284 400H229L230 352Z',
    tail:'M329 315Q355 292 382 307Q412 331 387 362Q360 385 318 373L316 353Z',
    transform:shift=>`translate(17 ${13+shift})`
  },
  {
    body:'M151 271Q143 307 140 330Q141 369 173 379L306 379Q344 353 332 308L306 261Z',
    head:'M0 0H400V253L355 257Q335 273 312 278Q225 310 140 306Q91 297 60 263L0 263Z',
    paws:'M186 337Q202 324 220 333Q239 340 240 359L238 400H177L175 354ZM258 331Q280 324 299 337L315 363L306 400H246L246 353Z',
    tail:'M330 312Q362 291 389 308Q412 335 386 361Q356 383 320 372L320 349Z',
    transform:shift=>`translate(33 ${5+shift}) rotate(-10 200 285)`
  },
  {
    body:'M123 244Q102 270 110 309L116 356Q127 389 160 384L200 362L246 386Q281 386 300 353L303 304L293 252Z',
    head:'M0 0H400V261L336 277Q312 296 288 297Q209 299 123 275L92 266L0 253Z',
    paws:'M38 210L83 210Q121 222 138 249L111 281Q71 283 48 256ZM251 266Q279 242 303 261Q323 283 302 305L263 318L243 295ZM126 345Q151 333 175 344L189 378L179 400H116ZM230 344Q254 332 279 345L292 372L278 400H221Z',
    tail:'M307 320Q344 293 373 313Q400 336 376 363Q348 385 300 372Z',
    transform:shift=>`translate(-5 ${shift}) rotate(7 200 285)`
  },
  {
    body:'M297 251Q329 253 344 284Q358 322 329 350L276 375Q257 343 277 313Z',
    head:'M0 0H400V242H300Q303 275 275 300Q254 315 234 321Q214 331 200 342Q158 327 130 343Q90 370 0 380Z',
    paws:'M207 327Q233 308 264 325Q298 342 287 370Q251 393 208 376Q183 355 207 327ZM92 357Q121 331 145 350L157 390H87ZM154 352Q176 331 198 349L213 389H151Z',
    tail:'',
    transform:shift=>`matrix(.65 .02 -.08 .58 188 ${140+shift})`
  }
];
function fitRig(row=0,col=0){row=craftClamp(Math.floor(row),0,3);col=craftClamp(Math.floor(col),0,3);return {row,col,shift:col===3?[0,-40,-40,-80][row]:FIT_ROW_SHIFT[row],...FIT_POSES[col]}}
standingOutfitOffset=function(row){return [17,13+FIT_ROW_SHIFT[craftClamp(Math.floor(row),0,3)]]};
function fitParts(d,options){return d.parts.map(p=>`<g ${options.interactive?`data-part="${p.id}" role="button" tabindex="0" aria-label="选择${CRAFT_MATERIALS.find(m=>m.id===p.asset)?.name}"`:''} transform="translate(${p.x} ${p.y}) rotate(${p.rotation}) scale(${p.scale})"><g transform="scale(${p.flip?-1:1} 1)"><g transform="translate(-40 -40) scale(.8)" fill="${p.color}" stroke="#786d68" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" style="--cc:${p.color};--ct:${d.trim}">${typeof customPartShape==='function'?customPartShape(p):materialShape(p.asset)}</g></g>${options.selected===p.id?'<rect x="-44" y="-44" width="88" height="88" rx="7" fill="none" stroke="#8d9c86" stroke-width="1.3" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><circle cx="44" cy="44" r="4" fill="#8d9c86"/>':''}</g>`).join('')}
designSVG=function(d,options={}){
  const pre=options.prefix||'outfit-',rig=options.wear?fitRig(options.row,options.pose):null;
  const transform=rig?rig.transform(rig.shift):(options.transform||'');
  const garment=garmentSVG(d,pre),ink=typeof drawingSVG==='function'?drawingSVG(d,pre):'',parts=fitParts(d,options);
  const bodyInk=typeof drawingSVG==='function'?drawingSVG({...d,strokes:(d.strokes||[]).filter(s=>s.clip&&d.base!=='none')},pre):'';
  const freeInk=typeof drawingSVG==='function'?drawingSVG({...d,strokes:(d.strokes||[]).filter(s=>!s.clip||d.base==='none')},pre):'';
  const transformAttr=transform?` transform="${transform}"`:'';
  if(!rig)return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="design-art" aria-label="${esc(d.name)}的设计"><g${transformAttr}>${garment}${ink}${parts}</g></svg>`;
  const front=rig.head+' '+rig.tail,cuff=({tee:359,sailor:359,vest:355,skirt:364,dress:364,apron:361,overalls:361})[d.base]||365;
  const image=`<image href="${fitAtlasData||FIT_ATLAS_URL}" x="${-rig.col*400}" y="${-rig.row*400}" width="1600" height="1600"/>`;
  const pawDepth=rig.col===3?'<rect width="400" height="400"/>':`${rig.col===2?`<rect y="${rig.shift}" width="400" height="320"/>`:''}<rect y="${cuff+rig.shift}" width="400" height="400"/>`;
  // A curled cat shows the round back of the garment, rather than a miniature front-facing shirt.
  const sleeping=rig.col===3&&d.base!=='none';
  const cloth=sleeping?`${patternDefs(d,pre,'')}<g transform="translate(0 ${rig.shift})"><path d="${rig.body}" fill="${d.color}" stroke="#7d7268" stroke-width="1.7"/>${d.pattern==='solid'?'':`<path d="${rig.body}" fill="url(#${pre}pattern)"/>`}<path d="M320 268Q340 288 340 311" fill="none" stroke="${d.trim}" stroke-width="3"/></g>`:`<g${transformAttr}>${garment}</g>`;
  const fur=d.base==='none'&&!options.neckAccessory?'':`<g pointer-events="none"><g clip-path="url(#${pre}fur-front)">${image}</g><g clip-path="url(#${pre}paws)"><g clip-path="url(#${pre}paw-depth)">${image}</g></g></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="design-art fitted-design" aria-label="${esc(d.name)}的设计"><defs><clipPath id="${pre}body-fit"><path d="${rig.body}" transform="translate(0 ${rig.shift})"/></clipPath><clipPath id="${pre}fur-front"><path d="${front}" transform="translate(0 ${rig.shift})"/></clipPath><clipPath id="${pre}paws"><path d="${rig.paws}" transform="translate(0 ${rig.shift})"/></clipPath><clipPath id="${pre}paw-depth">${pawDepth}</clipPath></defs><g clip-path="url(#${pre}body-fit)">${cloth}<g${transformAttr}>${bodyInk}${options.neckAccessory?parts:''}</g></g>${fur}<g${transformAttr}>${freeInk}${options.neckAccessory?'':parts}</g></svg>`;
};
wornDesignSVG=function(d,prefix,row,col=0){return designSVG(d,{prefix,row,pose:col,wear:true})};
editorDesignSVG=function(){return designSVG(craftDraft,{prefix:'editor-',row:cat().row,pose:0,wear:true,interactive:true,selected:craftSelected})};
const fitOriginalPhoto=drawDIYPhoto;
drawDIYPhoto=async function(ctx,x,y,size,currentCat,col){await ensureFitAtlas();return fitOriginalPhoto(ctx,x,y,size,currentCat,col)};
window.CloverWardrobeFit={fitRig,atlas:ensureFitAtlas};
// Shop accessories use the same pose rig as DIY clothing, including neck occlusion.
function fittedShopDesign(item){
  const config={bow:{asset:'bow',x:264,y:103,scale:.62,color:'#d99eaf'},flower:{asset:'daisy',x:281,y:118,scale:.55,color:'#edda9b'},scarf:{asset:'scarf',x:200,y:296,scale:1.05,color:'#a9bfc6'}}[item.id];
  return config?{name:item.name,base:'none',color:config.color,trim:'#fff7e8',pattern:'solid',parts:[{id:'shop-'+item.id,...config,rotation:0,flip:false}]}:null;
}
wearMarkup=function(){
  const diy=cat().diyWear?diyWearMarkup():'',item=ITEMS.find(i=>i.id===cat().wear);if(!item)return diy;
  const d=fittedShopDesign(item);if(!d)return diy;
  return diy+`<div class="diy-worn shop-fitted" aria-hidden="true">${designSVG(d,{prefix:'shop-'+item.id+'-',row:cat().row,pose,wear:true,neckAccessory:item.id==='scarf'})}</div>`;
};
async function drawFittedShopPhoto(ctx,x,y,size,currentCat,col){
  const item=ITEMS.find(i=>i.id===currentCat.wear);if(!item)return;const d=fittedShopDesign(item);if(!d)return;
  await ensureFitAtlas();const svg=designSVG(d,{prefix:'shop-photo-',row:currentCat.row,pose:col,wear:true,neckAccessory:item.id==='scarf'}).replace('<svg ','<svg width="400" height="400" ');
  const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await image.decode();ctx.drawImage(image,x,y,size,size);
}
