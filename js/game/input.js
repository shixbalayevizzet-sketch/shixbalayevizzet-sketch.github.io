window.MetroRunnerInput = (() => {
  function bind(canvas, state, actions) {
    let swipe = null;

    canvas.addEventListener("pointerdown", (event) => {
      canvas.setPointerCapture?.(event.pointerId);
      swipe = { x: event.clientX, y: event.clientY };
    });

    canvas.addEventListener("pointerup", (event) => {
      if (!swipe) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) > 25 && Math.abs(dx) > Math.abs(dy)) actions.move(Math.sign(dx));
      else actions.jump();
    });

    window.addEventListener("keydown", (event) => {
      if (!state.running) return;
      const keyActions = {
        ArrowLeft: () => actions.move(-1),
        ArrowRight: () => actions.move(1),
        ArrowUp: actions.jump,
        Space: actions.jump
      };
      const action = keyActions[event.code];
      if (action) {
        event.preventDefault();
        action();
      }
    });

    document.getElementById("metro-left").addEventListener("click", () => actions.move(-1));
    document.getElementById("metro-right").addEventListener("click", () => actions.move(1));
    document.getElementById("metro-jump").addEventListener("click", actions.jump);
  }

  return { bind };
})();
