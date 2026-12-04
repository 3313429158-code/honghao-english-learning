import {clips} from "./clips.js";

let context;
let recording;
let source;
let speech;
let generation = 0;

export function stopAudio() {
  generation += 1;
  if (source) {
    source.onended = null;
    source.stop();
    source.disconnect();
    source = null;
  }
  if (speech) {
    speech.onend = speech.onerror = null;
    window.speechSynthesis.cancel();
    speech = null;
  }
}

function getRecording() {
  recording ??= fetch(new URL("words.mp3", import.meta.url)).then(response => {
    if (!response.ok) throw new Error("Missing audio");
    return response.arrayBuffer();
  }).then(bytes => context.decodeAudioData(bytes)).catch(error => {
    recording = null;
    throw error;
  });
  return recording;
}

export async function playWord(task, status) {
  stopAudio();
  const turn = generation;
  status("正在准备发音…", true);
  try {
    const Engine = window.AudioContext || window.webkitAudioContext;
    if (!Engine) throw new Error("AudioContext unavailable");
    context ??= new Engine();
    const [buffer] = await Promise.all([getRecording(), context.resume()]);
    if (turn !== generation) return;
    const [offset, duration] = clips[task.id];
    const clip = context.createBufferSource();
    clip.buffer = buffer;
    clip.connect(context.destination);
    clip.onended = () => {
      if (clip !== source) return;
      clip.disconnect();
      source = null;
      status("播完了，可以再听。", false);
    };
    clip.start(0, offset, duration);
    source = clip;
    status("正在播放单词。", true);
  } catch {
    if (turn !== generation) return;
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      status("此设备暂时不能播放发音。可重试，或用提示继续。", false);
      return;
    }
    const cue = new SpeechSynthesisUtterance(task.word);
    cue.lang = "en-US";
    cue.rate = .84;
    speech = cue;
    cue.onend = () => {
      if (cue !== speech) return;
      speech = null;
      status("设备朗读结束。", false);
    };
    cue.onerror = () => {
      if (cue !== speech) return;
      speech = null;
      status("此设备暂时不能播放发音。可重试，或用提示继续。", false);
    };
    status("内置发音暂不可用，正在使用设备朗读。", true);
    window.speechSynthesis.speak(cue);
  }
}
