(() => {
  const byId = (id) => document.getElementById(id);
  const screens = {};
  document.querySelectorAll("[data-game-screen]").forEach((screen) => {
    screens[screen.dataset.gameScreen] = screen;
  });

  const elements = {
    canvas: byId("journey-canvas"),
    levelCount: byId("game-level-count"),
    levelName: byId("game-level-name"),
    objective: byId("game-objective"),
    progressBar: document.querySelector('[role="progressbar"][aria-label="Adventure progress"]'),
    progressFill: byId("game-progress-fill"),
    progressLabel: byId("game-progress-label"),
    status: byId("game-status"),
    prompt: byId("interaction-prompt"),
    toast: byId("game-toast"),
    pause: byId("pause-game"),
    restart: byId("restart-game"),
    touchInteract: byId("touch-interact"),
    sound: byId("sound-toggle"),
    infoTitle: byId("info-title"),
    infoBody: byId("info-body"),
    infoLink: byId("info-link"),
    wordPuzzle: byId("word-puzzle"),
    logicPuzzle: byId("logic-puzzle"),
    wordForm: byId("word-form"),
    wordAnswer: byId("word-answer"),
    wordFeedback: byId("word-feedback"),
    letterTray: byId("letter-tray"),
    logicFeedback: byId("logic-feedback"),
    discoverySummary: byId("discovery-summary"),
    achievementSummary: byId("achievement-summary")
  };
  let toastTimer = 0;
  let runStarted = false;
  let runCompleted = false;

  function showScreen(name) {
    Object.entries(screens).forEach(([key, screen]) => {
      screen.hidden = key !== name;
    });
    const target = screens[name] && screens[name].querySelector("button, input, a");
    if (target) target.focus({ preventScroll: true });
  }

  function hideScreens() {
    Object.values(screens).forEach((screen) => { screen.hidden = true; });
  }

  function setLevel(level, index, total) {
    elements.levelCount.textContent = `LEVEL ${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    elements.levelName.textContent = level.title;
    elements.objective.textContent = level.mission;
  }

  function setObjective(text) {
    elements.objective.textContent = text;
  }

  function setProgress(value) {
    const progress = Math.max(0, Math.min(100, Math.round(value)));
    elements.progressFill.style.width = `${progress}%`;
    elements.progressLabel.textContent = `${progress}%`;
    elements.progressBar.setAttribute("aria-valuenow", String(progress));
  }

  function setStatus(text) {
    elements.status.textContent = text;
  }

  function setPrompt(label) {
    const active = Boolean(label);
    elements.prompt.textContent = active ? `E / INTERACT  ·  ${label}` : "";
    elements.prompt.classList.toggle("is-visible", active);
  }

  function showToast(text) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = text;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2400);
  }

  function setSound(muted, available) {
    elements.sound.textContent = available ? `Sound ${muted ? "off" : "on"}` : "Sound unavailable";
    elements.sound.title = available ? `Turn sound ${muted ? "on" : "off"}` : "Audio is not supported in this browser";
    elements.sound.setAttribute("aria-pressed", String(muted));
    elements.sound.disabled = !available;
  }

  function setRunStarted(started) {
    runStarted = started;
    elements.pause.disabled = !started || runCompleted;
    elements.restart.disabled = !started;
    setTouchEnabled(started && !runCompleted);
  }

  function setRunCompleted(completed) {
    runCompleted = completed;
    elements.pause.disabled = !runStarted || completed;
    setTouchEnabled(runStarted && !completed);
  }

  function setTouchEnabled(enabled) {
    document.querySelectorAll("[data-move], #touch-interact").forEach((button) => {
      button.disabled = !enabled;
    });
  }

  function showInfo(fact) {
    elements.infoTitle.textContent = fact.title;
    elements.infoBody.textContent = fact.body;
    elements.infoLink.hidden = !fact.link;
    if (fact.link) {
      elements.infoLink.href = fact.link;
      elements.infoLink.textContent = `${fact.linkLabel || "Open link"} ↗`;
    }
    showScreen("info");
  }

  function showPuzzle(type, letters) {
    elements.wordPuzzle.hidden = type !== "word";
    elements.logicPuzzle.hidden = type !== "logic";
    elements.wordFeedback.textContent = "";
    elements.wordFeedback.classList.remove("is-error");
    elements.logicFeedback.textContent = "";
    elements.logicFeedback.classList.remove("is-error");
    if (type === "word") {
      elements.wordAnswer.value = "";
      elements.letterTray.textContent = "";
      letters.forEach((letter) => {
        const tile = document.createElement("span");
        tile.textContent = letter;
        elements.letterTray.append(tile);
      });
      byId("puzzle-title").textContent = "The Language Hall";
    } else {
      byId("puzzle-title").textContent = "The AND gate";
    }
    showScreen("puzzle");
    if (type === "word") elements.wordAnswer.focus({ preventScroll: true });
  }

  function setPuzzleFeedback(type, text, isError) {
    const output = type === "word" ? elements.wordFeedback : elements.logicFeedback;
    output.textContent = text;
    output.classList.toggle("is-error", isError);
  }

  function showFinish(discoveries, achievements) {
    elements.discoverySummary.textContent = "";
    discoveries.forEach((fact) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const body = document.createElement("p");
      title.textContent = fact.title;
      body.textContent = fact.body;
      item.append(title, body);
      if (fact.link) {
        const link = document.createElement("a");
        link.href = fact.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = fact.linkLabel || "Open project";
        item.append(link);
      }
      elements.discoverySummary.append(item);
    });

    elements.achievementSummary.textContent = "";
    achievements.forEach((achievement) => {
      const item = document.createElement("li");
      const marker = document.createElement("span");
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = "✦";
      item.append(marker, document.createTextNode(achievement));
      elements.achievementSummary.append(item);
    });
    showScreen("finish");
  }

  window.IzzatGameUI = {
    elements,
    showScreen,
    hideScreens,
    setLevel,
    setObjective,
    setProgress,
    setStatus,
    setPrompt,
    showToast,
    setSound,
    setRunStarted,
    setRunCompleted,
    setTouchEnabled,
    showInfo,
    showPuzzle,
    setPuzzleFeedback,
    showFinish
  };
})();
