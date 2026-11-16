(() => {
  let muted = true;
  let audioContext = null;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;

  function setMuted(value) {
    muted = value || !AudioContextType;
  }

  function play(effect) {
    if (muted || !AudioContextType) return;
    if (!audioContext) audioContext = new AudioContextType();
    if (audioContext.state === "suspended") audioContext.resume();

    const notes = {
      step: [145, .025],
      collect: [660, .12],
      reveal: [820, .18],
      portal: [480, .2],
      solve: [980, .24],
      error: [180, .12],
      pause: [320, .1]
    };
    const note = notes[effect] || notes.step;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = effect === "error" ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(note[0], now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(note[0] * .72, 60), now + note[1]);
    volume.gain.setValueAtTime(.0001, now);
    volume.gain.exponentialRampToValueAtTime(.065, now + .012);
    volume.gain.exponentialRampToValueAtTime(.0001, now + note[1]);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + note[1] + .02);
  }

  window.IzzatGameAudio = { setMuted, play, isMuted: () => muted, isAvailable: Boolean(AudioContextType) };
})();
