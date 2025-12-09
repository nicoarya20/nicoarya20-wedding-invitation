// src/lib/audio.ts
let globalAudio: HTMLAudioElement | null = null;

if (typeof window !== 'undefined') {
  globalAudio = new Audio('/bg-music.mp3');
  globalAudio.loop = true;
  globalAudio.preload = 'auto';
}

export { globalAudio };