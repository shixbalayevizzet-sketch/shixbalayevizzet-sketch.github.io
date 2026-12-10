(() => {
  const { WORLD, locations, obstacles } = window.IzzatWorldData;
  const { createPlayer, movePlayer } = window.IzzatPlayer;
  const { drawWorld, drawMiniMap, getLocationAt } = window.IzzatWorld;
  const tracker = window.IzzatInteractions.createTracker();
  const ui = window.IzzatGameUI;
  const canvas = ui.elements.canvas;
  const context = canvas.getContext("2d");
  const miniContext = ui.elements.miniMap.getContext("2d");
  const gameShell = document.getElementById("journey-game");
  const keys = new Set();
  const state = {
    mode: "menu",
    player: createPlayer(),
    lastFrame: 0,
    lastUiLocation: "",
    lastUiCount: -1,
    mapFrame: 0
  };

  if (!context || !miniContext) throw new Error("The portfolio game requires Canvas 2D support.");

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(canvas.width / WORLD.width, 0, 0, canvas.height / WORLD.height, 0, 0);
    context.imageSmoothingEnabled = true;
  }

  function directionFromKeys() {
    return {
      x: Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft")),
      y: Number(keys.has("s") || keys.has("arrowdown")) - Number(keys.has("w") || keys.has("arrowup"))
    };
  }

  function updateHud() {
    const location = getLocationAt(state.player.x, state.player.y);
    const count = tracker.getLocationCount();
    if (location.id !== state.lastUiLocation || count !== state.lastUiCount) {
      ui.updateWorldState(
        location,
        count,
        tracker.getDiscoveredLocations(),
        locations,
        tracker.isFinalUnlocked()
      );
      state.lastUiLocation = location.id;
      state.lastUiCount = count;
    }
  }

  function startGame() {
    state.player = createPlayer();
    state.mode = "playing";
    state.lastUiLocation = "";
    keys.clear();
    ui.hideScreens();
    ui.setStarted(true);
    ui.setStatus("Find a place you’d like to explore. Labeled objects can be opened when you’re close.");
    canvas.focus({ preventScroll: true });
    updateHud();
  }

  function resetGame() {
    tracker.reset();
    state.player = createPlayer();
    state.mode = "menu";
    state.lastUiLocation = "";
    state.lastUiCount = -1;
    keys.clear();
    ui.setStarted(false);
    ui.setPrompt(null, false);
    ui.setStatus("Use the map and location signs to choose where to explore.");
    ui.updateWorldState(
      getLocationAt(state.player.x, state.player.y),
      0,
      new Set(),
      locations,
      false
    );
    state.lastUiLocation = "courtyard";
    state.lastUiCount = 0;
    ui.showScreen("start");
  }

  function closeInfo() {
    if (state.mode !== "info") return;
    state.mode = "playing";
    keys.clear();
    ui.hideScreens();
    ui.setTouchEnabled(true);
    ui.setStatus("Keep exploring. The location map shows what you’ve found.");
    canvas.focus({ preventScroll: true });
  }

  function interact() {
    if (state.mode !== "playing") return;
    const object = tracker.findNearby(state.player);
    if (!object) {
      ui.showToast("Move closer to a labeled object to interact.");
      return;
    }

    const result = tracker.discover(object);
    updateHud();
    if (result.newLocation) {
      ui.showToast(`${object.locationTitle} discovered · ${result.locationCount} of 5 places`);
    } else if (result.newObject) {
      ui.showToast(`${object.title} discovered`);
    }
    if (result.finalUnlocked && result.newLocation) {
      ui.showToast("Final Room unlocked. Follow the north path from the courtyard.");
    }

    if (object.locationId === "final") {
      state.mode = "complete";
      ui.setStarted(false);
      ui.setStatus("Journey complete. Choose where you’d like to go next.");
      ui.showFinish();
      return;
    }

    state.mode = "info";
    keys.clear();
    ui.setTouchEnabled(false);
    ui.setStatus(`${object.locationTitle} · discovery opened`);
    ui.showInfo(object);
  }

  function keyboardTargetIsTextInput(target) {
    return target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
  }

  function onKeyDown(event) {
    if (keyboardTargetIsTextInput(event.target)) return;
    if (!gameShell.contains(document.activeElement)) return;
    const key = event.key.toLowerCase();
    if (key === "escape" && state.mode === "info") {
      event.preventDefault();
      closeInfo();
      return;
    }
    if (state.mode !== "playing") return;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
      event.preventDefault();
      keys.add(key);
    } else if (key === "e" || key === "enter") {
      event.preventDefault();
      interact();
    }
  }

  function onKeyUp(event) {
    keys.delete(event.key.toLowerCase());
  }

  function setupTouchControls() {
    document.querySelectorAll("[data-move]").forEach((button) => {
      const direction = button.dataset.move;
      const key = { up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright" }[direction];
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        keys.add(key);
      });
      const release = () => keys.delete(key);
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
      button.addEventListener("click", (event) => {
        if (event.detail !== 0 || state.mode !== "playing") return;
        keys.add(key);
        window.setTimeout(release, 150);
      });
    });
  }

  function frame(time) {
    const delta = Math.min((time - (state.lastFrame || time)) / 1000, .04);
    state.lastFrame = time;
    const direction = state.mode === "playing" ? directionFromKeys() : { x: 0, y: 0 };
    if (state.mode === "playing") {
      movePlayer(state.player, direction, delta, obstacles, !tracker.isFinalUnlocked());
    }

    const nearby = state.mode === "playing" ? tracker.findNearby(state.player) : null;
    drawWorld(context, state.player, time, {
      nearby,
      discoveredObjects: tracker.getDiscoveredObjects(),
      finalUnlocked: tracker.isFinalUnlocked(),
      mode: state.mode,
      moving: Boolean(direction.x || direction.y)
    });
    ui.setPrompt(nearby, state.mode === "playing");
    updateHud();
    state.mapFrame += 1;
    if (state.mapFrame % 6 === 0) {
      drawMiniMap(miniContext, state.player, tracker.getDiscoveredLocations(), tracker.isFinalUnlocked());
    }
    requestAnimationFrame(frame);
  }

  document.getElementById("start-adventure").addEventListener("click", startGame);
  document.getElementById("restart-game").addEventListener("click", resetGame);
  document.getElementById("play-again").addEventListener("click", resetGame);
  document.getElementById("close-discovery").addEventListener("click", closeInfo);
  document.getElementById("touch-interact").addEventListener("click", interact);
  document.querySelector('[data-game-screen="info"]').addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeInfo();
  });
  canvas.addEventListener("pointerdown", () => canvas.focus({ preventScroll: true }));
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", resizeCanvas);
  setupTouchControls();

  ui.setStarted(false);
  ui.updateWorldState(getLocationAt(state.player.x, state.player.y), 0, new Set(), locations, false);
  drawMiniMap(miniContext, state.player, new Set(), false);
  resizeCanvas();
  requestAnimationFrame(frame);
})();
