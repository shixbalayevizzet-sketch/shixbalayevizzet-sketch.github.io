window.MetroRunnerLogic = (() => {
  const { cards } = window.MetroRunnerData;

  function createState() {
    return {
      lane: 0, position: 0, jump: 0, items: [], bursts: [],
      coins: 0, running: false, timer: 0.5, coinTimer: 7,
      distance: 0, shake: 0, time: 0, audio: null, finished: false
    };
  }

  function reset(state) {
    state.lane = 0;
    state.position = 0;
    state.jump = 0;
    state.items = [];
    state.bursts = [];
    state.coins = 0;
    state.running = false;
    state.timer = 0.5;
    state.coinTimer = 7;
    state.distance = 0;
    state.shake = 0;
    state.finished = false;
  }

  function move(state, direction) {
    if (state.running) state.lane = Math.max(-1, Math.min(1, state.lane + direction));
  }

  function beep(state, frequency, length) {
    if (!state.audio) return;
    const oscillator = state.audio.createOscillator();
    const gain = state.audio.createGain();
    const now = state.audio.currentTime;
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.6, now + length);
    gain.gain.setValueAtTime(.12, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + length);
    oscillator.connect(gain).connect(state.audio.destination);
    oscillator.start(now);
    oscillator.stop(now + length);
  }

  function jump(state) {
    if (state.running && state.jump <= 0) {
      state.jump = .75;
      beep(state,260,.15);
    }
  }

  function addBurst(state, px, py, color) {
    for (let i=0;i<24;i++) {
      const angle=i*.262;
      const velocity=60+Math.random()*180;
      state.bursts.push({
        x:px,y:py,
        dx:Math.cos(angle)*velocity,
        dy:Math.sin(angle)*velocity,
        life:.7,color
      });
    }
  }

  function update(state, dt, onCard, onCrash) {
    if (!state.running) return;
    const speed=.65+state.coins*.07;
    state.distance += dt*speed;
    state.time += dt*1000;
    state.jump=Math.max(0,state.jump-dt);
    state.shake=Math.max(0,state.shake-dt);

    state.timer -= dt;
    if (state.timer <= 0) {
      const lane=(Math.random()*3|0)-1;
      let type=Math.random()<.5?"train":"bar";
      state.coinTimer -= 1;
      if (state.coinTimer <= 0 && !state.items.some(item=>item.type==="coin")) {
        type="coin";
        state.coinTimer=9;
      }
      state.items.push({lane,z:2,type});
      state.timer=.75-state.coins*.04;
    }

    for (const item of state.items) {
      item.z -= dt*speed;
      if (Math.abs(item.z)<.07) {
        const drawing=window.MetroRunnerDrawing;
        const playerX=drawing.sx(state.position,0);
        const itemX=drawing.sx(item.lane,item.z);
        const scale=drawing.sc(item.z);
        const hitWidth=item.type==="coin"?38*scale:62*scale;
        if (Math.abs(playerX-itemX)<hitWidth) {
          if (item.type==="coin") {
            state.items=state.items.filter(entry=>entry!==item);
            addBurst(state,drawing.sx(state.position,0),drawing.sy(0)-50,"#ffc93c");
            beep(state,660,.3);
            const index=state.coins;
            state.coins += 1;
            if (state.coins >= cards.length) {
              state.running=false;
              onCard(cards, true);
            } else {
              onCard(cards[index], false);
            }
            return;
          }
          if (item.type==="train" || state.jump<=0) {
            state.shake=.4;
            addBurst(state,drawing.sx(state.position,0),drawing.sy(0)-40,"#ff5d73");
            beep(state,90,.35);
            onCrash();
            return;
          }
        }
      }
    }

    state.items=state.items.filter(item=>item.z>-.15);
    for (const burst of state.bursts) {
      burst.x += burst.dx*dt;
      burst.y += burst.dy*dt;
      burst.life -= dt;
    }
    state.bursts=state.bursts.filter(burst=>burst.life>0);
  }

  function skipCards(onSkip) {
    onSkip(cards);
  }

  return { createState, reset, move, jump, update, skipCards };
})();
