import { cues } from './cues.mjs';

let context;
let recording;
let sources = [];
let request = 0;

function getRecording() {
  recording ??= fetch(new URL('./assets/words.mp3', import.meta.url))
    .then(response => {
      if (!response.ok) throw Error('Audio unavailable');
      return response.arrayBuffer();
    })
    .then(bytes => context.decodeAudioData(bytes))
    .catch(error => {
      recording = null;
      throw error;
    });
  return recording;
}

export function stopWords() {
  request++;
  sources.forEach(source => {
    source.onended = null;
    source.stop();
    source.disconnect();
  });
  sources = [];
}

export async function playWords(words) {
  stopWords();
  const now = request;
  const AudioEngine = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioEngine) throw Error('Audio unavailable');
  context ??= new AudioEngine();
  const [, audio] = await Promise.all([context.resume(), getRecording()]);
  if (now !== request) return;
  let when = context.currentTime + 0.045;
  words.forEach(word => {
    const [offset, duration] = cues[word];
    const clip = context.createBufferSource();
    clip.buffer = audio;
    clip.connect(context.destination);
    clip.onended = () => {
      clip.disconnect();
      sources = sources.filter(source => source !== clip);
    };
    clip.start(when, offset, duration);
    sources.push(clip);
    when += duration + 0.2;
  });
}
