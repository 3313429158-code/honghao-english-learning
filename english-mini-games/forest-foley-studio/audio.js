let context;
let bus;
const flavors = [
  {filter:'highpass',hz:1100, duration:.27, hits:[0,.085,.17]},
  {filter:'bandpass',hz:1700,duration:.24,hits:[0,.047,.11,.15]},
  {filter:'bandpass',hz:630,duration:.10,hits:[0]},
  {filter:'lowpass',hz:1400,duration:.34,hits:[0,.025,.080,.12]}
];
function sound(start, source, loud) {
  const {filter,hz,duration,hits}=flavors[source];
  const length=Math.round(context.sampleRate*duration);
  const samples=context.createBuffer(1,length,context.sampleRate);
  const channel=samples.getChannelData(0);
  for(let i=0;i<length;i++){
    const at=i/context.sampleRate;
    let level=0;
    for(const event of hits){
      const elapsed=at-event;
      if(elapsed>=0)level+=Math.exp(-elapsed*(source===2?65:31));
    }
    channel[i]=(Math.random()*2-1)*Math.min(1,level);
  }
  const noise=context.createBufferSource();
  const tone=context.createBiquadFilter();
  const volume=context.createGain();
  noise.buffer=samples;
  tone.type=filter;
  tone.frequency.value=hz;
  volume.gain.value=loud ? .42 : .14;
  noise.connect(tone).connect(volume).connect(bus);
  noise.start(start);
  if(source===2||source===3){
    const beat=context.createOscillator();
    const fade=context.createGain();
    beat.frequency.setValueAtTime(source===2?580:190,start);
    if(source===3)beat.frequency.exponentialRampToValueAtTime(390,start+.13);
    fade.gain.setValueAtTime(loud ? .13 : .04,start);
    fade.gain.exponentialRampToValueAtTime(.001,start+(source === 2 ? .085 : .24));
    beat.connect(fade).connect(bus);
    beat.start(start);
    beat.stop(start+.26);
  }
}

export async function play(tape){
  const Audio=window.AudioContext || window.webkitAudioContext;
  if(!Audio)return false;
  try{
    if('speechSynthesis' in window) window.speechSynthesis.cancel();
    context ||= new Audio();
    if(context.state==='suspended')await context.resume();
    if(context.state!=='running')return false;
    if(bus)bus.disconnect();
    bus=context.createGain();
    bus.connect(context.destination);
    tape.forEach(([source,level],i)=>sound(context.currentTime+.025+i*.62,source,level));
    return true;
  }catch{return false;}
}
