(() => {
  const { levels, facts } = window.IzzatGameData;
  const { WORLD, createPlayer, movePlayer, drawPlayer } = window.IzzatGamePlayer;
  const ui = window.IzzatGameUI;
  const audio = window.IzzatGameAudio;
  const { canvas } = ui.elements;
  const context = canvas.getContext("2d");
  const keys = new Set();
  const collectedLetters = new Set();
  const discoveredFacts = new Map();
  const discoveredInterests = new Set();
  const discoveredProjects = new Set();
  const earnedBadges = new Set();
  const gameShell = document.getElementById("journey-game");
  const badgeNames = {
    firstSignal: "First Signal",
    campusExplorer: "Campus Explorer",
    wordweaver: "Wordweaver",
    circuitThinker: "Circuit Thinker",
    archiveDiver: "Archive Diver",
    beyondCode: "Beyond the Code"
  };
  const state = {
    mode: "menu",
    currentLevel: 0,
    player: createPlayer(levels[0].spawn),
    hasStarted: false,
    wordSolved: false,
    logicSolved: false,
    puzzleType: null,
    lastFrame: 0
  };

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(canvas.width / WORLD.width, 0, 0, canvas.height / WORLD.height, 0, 0);
    context.imageSmoothingEnabled = false;
  }

  function currentLevel() {
    return levels[state.currentLevel];
  }

  function awardBadge(id) {
    if (earnedBadges.has(id)) return;
    earnedBadges.add(id);
    ui.showToast(`Badge earned · ${badgeNames[id]}`);
    audio.play("solve");
  }

  function setObjectiveForLevel() {
    const level = currentLevel();
    if (level.id === "beginning" && discoveredFacts.has("introduction")) {
      ui.setObjective("The campus gate is open. Reach it and press E to travel.");
    } else if (level.id === "education" && discoveredFacts.has("education")) {
      ui.setObjective("Education signal found. Reach the Language Hall gate.");
    } else if (level.id === "eapp") {
      if (state.wordSolved) {
        ui.setObjective("The language puzzle is solved. Find the gate to Tech World.");
      } else if (collectedLetters.size === 5) {
        ui.setObjective("All five letters found. Reach the Language Console and enter the word.");
      } else {
        ui.setObjective(`Find the five letters scattered around the hall (${collectedLetters.size}/5).`);
      }
    } else if (level.id === "tech") {
      if (state.logicSolved && discoveredInterests.size === 4) {
        ui.setObjective("Every interest signal is linked. Reach the Project Lab gate.");
      } else if (discoveredInterests.size === 4) {
        ui.setObjective("All four stations are explored. Solve the AND-gate challenge.");
      } else {
        ui.setObjective(`Explore four glowing tech stations (${discoveredInterests.size}/4).`);
      }
    } else if (level.id === "lab") {
      if (discoveredProjects.size === 3) {
        ui.setObjective("Archive complete. Reach the final gate.");
      } else {
        ui.setObjective(`Inspect all three project stations (${discoveredProjects.size}/3).`);
      }
    } else if (level.id === "final") {
      ui.setObjective("Reach the Archive Core and interact to complete your journey.");
    } else {
      ui.setObjective(level.mission);
    }
    updateProgress();
  }

  function levelProgress() {
    switch (currentLevel().id) {
      case "beginning": return discoveredFacts.has("introduction") ? 1 : 0;
      case "education": return discoveredFacts.has("education") ? 1 : 0;
      case "eapp": return (collectedLetters.size + (state.wordSolved ? 1 : 0)) / 6;
      case "tech": return (discoveredInterests.size + (state.logicSolved ? 1 : 0)) / 5;
      case "lab": return discoveredProjects.size / 3;
      default: return 0;
    }
  }

  function updateProgress() {
    const completed = state.mode === "completed";
    const total = levels.length;
    const progress = completed ? 100 : ((state.currentLevel + levelProgress()) / total) * 100;
    ui.setProgress(progress);
  }

  function openDiscovery(factId) {
    const fact = facts[factId];
    if (!fact) return;
    if (!discoveredFacts.has(factId)) {
      discoveredFacts.set(factId, fact);
      if (factId === "programming" || factId === "hardware" || factId === "software" || factId === "learning") {
        discoveredInterests.add(factId);
      }
      if (factId === "projectHardware" || factId === "projectHourOfCode" || factId === "projectRobotics") {
        discoveredProjects.add(factId);
      }
      audio.play("reveal");
    }
    state.mode = "dialog";
    ui.setTouchEnabled(false);
    ui.setStatus(`New information discovered: ${fact.title}`);
    ui.showInfo(fact);
    setObjectiveForLevel();

    if (currentLevel().id === "beginning") awardBadge("firstSignal");
    if (currentLevel().id === "education") awardBadge("campusExplorer");
    if (currentLevel().id === "lab" && discoveredProjects.size === 3) awardBadge("archiveDiver");
  }

  function portalIsOpen() {
    switch (currentLevel().id) {
      case "beginning": return discoveredFacts.has("introduction");
      case "education": return discoveredFacts.has("education");
      case "eapp": return discoveredFacts.has("eapp");
      case "tech": return discoveredInterests.size === 4 && state.logicSolved;
      case "lab": return discoveredProjects.size === 3;
      default: return true;
    }
  }

  function enterNextLevel() {
    if (state.currentLevel === levels.length - 1) {
      completeJourney();
      return;
    }
    state.currentLevel += 1;
    const level = currentLevel();
    state.player = createPlayer(level.spawn);
    state.mode = "playing";
    ui.hideScreens();
    ui.setTouchEnabled(true);
    ui.setLevel(level, state.currentLevel, levels.length);
    ui.setStatus(`${level.title} · ${level.subtitle}`);
    audio.play("portal");
    setObjectiveForLevel();
    canvas.focus({ preventScroll: true });
  }

  function completeJourney() {
    state.mode = "completed";
    awardBadge("beyondCode");
    updateProgress();
    ui.setStatus("The final signal is complete. Your discoveries are ready.");
    ui.setRunStarted(true);
    ui.setRunCompleted(true);
    ui.showFinish(Array.from(discoveredFacts.values()), Array.from(earnedBadges, (id) => badgeNames[id]));
  }

  function interactWith(object) {
    if (object.kind === "portal") {
      if (!portalIsOpen()) {
        audio.play("error");
        ui.showToast("The gate is still locked. Complete this world’s mission first.");
        return;
      }
      enterNextLevel();
      return;
    }
    if (object.kind === "final") {
      completeJourney();
      return;
    }
    if (object.kind === "puzzle") {
      if (object.puzzle === "word") {
        if (collectedLetters.size < 5) {
          audio.play("error");
          ui.showToast(`The console needs all five letters. You have ${collectedLetters.size}/5.`);
          return;
        }
        state.mode = "puzzle";
        state.puzzleType = "word";
        ui.setTouchEnabled(false);
        ui.showPuzzle("word", Array.from(collectedLetters));
      } else {
        if (discoveredInterests.size < 4) {
          audio.play("error");
          ui.showToast("Trace the four interest signals before using this console.");
          return;
        }
        state.mode = "puzzle";
        state.puzzleType = "logic";
        ui.setTouchEnabled(false);
        ui.showPuzzle("logic", []);
      }
      return;
    }
    if (object.fact) openDiscovery(object.fact);
  }

  function nearestObject() {
    const level = currentLevel();
    let nearest = null;
    let nearestDistance = Infinity;
    level.objects.forEach((object) => {
      const distance = Math.hypot(state.player.x - object.x, state.player.y - object.y);
      if (distance < nearestDistance) {
        nearest = object;
        nearestDistance = distance;
      }
    });
    return nearestDistance <= 62 ? nearest : null;
  }

  function handleInteract() {
    if (state.mode !== "playing") return;
    const object = nearestObject();
    if (!object) {
      ui.showToast("Move closer to a glowing object to interact.");
      return;
    }
    audio.play("step");
    interactWith(object);
  }

  function collectNearbyLetters() {
    if (currentLevel().id !== "eapp") return;
    currentLevel().collectibles.forEach((letter) => {
      if (collectedLetters.has(letter.id)) return;
      if (Math.hypot(state.player.x - letter.x, state.player.y - letter.y) > 22) return;
      collectedLetters.add(letter.id);
      audio.play("collect");
      ui.setStatus(`Letter ${letter.letter} collected · ${collectedLetters.size}/5`);
      ui.showToast(`Letter ${letter.letter} collected · ${collectedLetters.size}/5`);
      if (collectedLetters.size === 5) ui.showToast("All five letters found. Take them to the Language Console.");
      setObjectiveForLevel();
    });
  }

  function checkWord(event) {
    event.preventDefault();
    if (state.mode !== "puzzle" || state.puzzleType !== "word") return;
    if (ui.elements.wordAnswer.value.trim().toUpperCase() !== "LEARN") {
      audio.play("error");
      ui.setPuzzleFeedback("word", "That isn’t the word yet. Rearrange the letters and try again.", true);
      return;
    }
    state.wordSolved = true;
    state.puzzleType = null;
    state.mode = "playing";
    ui.hideScreens();
    awardBadge("wordweaver");
    audio.play("solve");
    openDiscovery("eapp");
  }

  function checkLogic(answer) {
    if (state.mode !== "puzzle" || state.puzzleType !== "logic") return;
    if (answer !== "0") {
      audio.play("error");
      ui.setPuzzleFeedback("logic", "Not quite. An AND gate needs both inputs to be 1.", true);
      return;
    }
    state.logicSolved = true;
    state.puzzleType = null;
    state.mode = "playing";
    ui.hideScreens();
    ui.setTouchEnabled(true);
    canvas.focus({ preventScroll: true });
    awardBadge("circuitThinker");
    audio.play("solve");
    ui.setStatus("Correct — 1 AND 0 produces 0. The Project Lab gate is now open.");
    ui.showToast("AND gate solved · Project Lab unlocked");
    setObjectiveForLevel();
  }

  function resetAdventure() {
    state.mode = "menu";
    state.currentLevel = 0;
    state.player = createPlayer(levels[0].spawn);
    state.hasStarted = false;
    state.wordSolved = false;
    state.logicSolved = false;
    state.puzzleType = null;
    collectedLetters.clear();
    discoveredFacts.clear();
    discoveredInterests.clear();
    discoveredProjects.clear();
    earnedBadges.clear();
    keys.clear();
    ui.setRunStarted(false);
    ui.setRunCompleted(false);
    ui.setLevel(levels[0], 0, levels.length);
    ui.setStatus("A world is waiting. Start when you’re ready.");
    ui.setProgress(0);
    ui.setPrompt("");
    ui.showScreen("start");
    ui.setObjective("Start the adventure to find your first signal.");
  }

  function startAdventure() {
    state.currentLevel = 0;
    state.player = createPlayer(levels[0].spawn);
    state.mode = "playing";
    state.hasStarted = true;
    ui.hideScreens();
    ui.setRunStarted(true);
    ui.setRunCompleted(false);
    ui.setLevel(currentLevel(), 0, levels.length);
    ui.setStatus("The Welcome Beacon is somewhere ahead. Explore the world.");
    setObjectiveForLevel();
    canvas.focus({ preventScroll: true });
    audio.play("portal");
  }

  function togglePause() {
    if (state.mode === "playing") {
      state.mode = "paused";
      keys.clear();
      ui.setTouchEnabled(false);
      ui.showScreen("pause");
      ui.setStatus("Adventure paused.");
      audio.play("pause");
    } else if (state.mode === "paused") {
      state.mode = "playing";
      ui.hideScreens();
      ui.setTouchEnabled(true);
      ui.setStatus(`${currentLevel().title} · ${currentLevel().subtitle}`);
      canvas.focus({ preventScroll: true });
    }
  }

  function keyboardTargetIsTextInput(target) {
    return target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
  }

  function onKeyDown(event) {
    if (keyboardTargetIsTextInput(event.target)) return;
    if (!gameShell.contains(document.activeElement)) return;
    const key = event.key.toLowerCase();
    if (key === "p" || key === "escape") {
      if (state.mode === "playing" || state.mode === "paused") {
        event.preventDefault();
        togglePause();
      } else if (state.mode === "dialog") {
        event.preventDefault();
        closeDiscovery();
      } else if (state.mode === "puzzle") {
        event.preventDefault();
        leavePuzzle();
      }
      return;
    }
    if (state.mode === "puzzle" && state.puzzleType === "logic") {
      if (key === "1") checkLogic("1");
      if (key === "2") checkLogic("0");
      return;
    }
    if (state.mode !== "playing") return;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
      event.preventDefault();
      keys.add(key);
    }
    if (key === "e" || key === "enter") {
      event.preventDefault();
      handleInteract();
    }
  }

  function onKeyUp(event) {
    keys.delete(event.key.toLowerCase());
  }

  function directionFromKeys() {
    return {
      x: Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft")),
      y: Number(keys.has("s") || keys.has("arrowdown")) - Number(keys.has("w") || keys.has("arrowup"))
    };
  }

  function interactFromAnswerButton(event) {
    const button = event.target.closest("[data-logic-answer]");
    if (button) checkLogic(button.dataset.logicAnswer);
  }

  function closeDiscovery() {
    if (state.mode !== "dialog") return;
    state.mode = "playing";
    ui.hideScreens();
    ui.setTouchEnabled(true);
    ui.setStatus(`${currentLevel().title} · ${currentLevel().subtitle}`);
    setObjectiveForLevel();
    canvas.focus({ preventScroll: true });
  }

  function leavePuzzle() {
    if (state.mode !== "puzzle") return;
    state.mode = "playing";
    state.puzzleType = null;
    ui.hideScreens();
    ui.setTouchEnabled(true);
    ui.setStatus("Challenge paused. Return to the console when you’re ready.");
    canvas.focus({ preventScroll: true });
  }

  function resetButtonAction() {
    if (!state.hasStarted) return;
    resetAdventure();
    ui.setStatus("Adventure reset. Start again whenever you’re ready.");
  }

  function showRoundedRect(x, y, width, height, radius, fill, stroke) {
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = 1;
      context.stroke();
    }
  }

  const palettes = {
    origin: { top: "#101a38", bottom: "#091225", grid: "#25385e", glow: "#35cde4", glow2: "#8171ee", floor: "#0c1830" },
    campus: { top: "#102537", bottom: "#0b1722", grid: "#224450", glow: "#4ed8c4", glow2: "#718bf3", floor: "#102a32" },
    language: { top: "#21193b", bottom: "#111527", grid: "#44375d", glow: "#d28aff", glow2: "#63b9ef", floor: "#19172c" },
    tech: { top: "#0b2637", bottom: "#091326", grid: "#1d4556", glow: "#49dfeb", glow2: "#816cff", floor: "#0b1c2a" },
    lab: { top: "#1a1b3c", bottom: "#0c1628", grid: "#303b64", glow: "#7ce2ef", glow2: "#9b71ff", floor: "#121a31" },
    final: { top: "#172448", bottom: "#090e23", grid: "#3d4177", glow: "#79e8f4", glow2: "#c27bff", floor: "#111b37" }
  };

  function drawBackground(level, time) {
    const palette = palettes[level.palette];
    const gradient = context.createLinearGradient(0, 0, 0, WORLD.height);
    gradient.addColorStop(0, palette.top);
    gradient.addColorStop(1, palette.bottom);
    context.fillStyle = gradient;
    context.fillRect(0, 0, WORLD.width, WORLD.height);

    context.fillStyle = palette.floor;
    context.globalAlpha = .46;
    context.fillRect(24, 58, WORLD.width - 48, WORLD.height - 84);
    context.globalAlpha = 1;

    context.strokeStyle = `${palette.grid}88`;
    context.lineWidth = 1;
    for (let x = 28; x < WORLD.width - 20; x += 38) {
      context.beginPath();
      context.moveTo(x, 58);
      context.lineTo(x, WORLD.height - 26);
      context.stroke();
    }
    for (let y = 62; y < WORLD.height - 20; y += 38) {
      context.beginPath();
      context.moveTo(26, y);
      context.lineTo(WORLD.width - 26, y);
      context.stroke();
    }
    for (let index = 0; index < 38; index += 1) {
      const x = (index * 173 + 61) % WORLD.width;
      const y = (index * 107 + 31) % WORLD.height;
      const alpha = .2 + .24 * (Math.sin(time / 650 + index) + 1) / 2;
      context.fillStyle = palette.glow;
      context.globalAlpha = alpha;
      context.fillRect(x, y, index % 4 === 0 ? 3 : 1, index % 4 === 0 ? 3 : 1);
    }
    context.globalAlpha = 1;

    if (level.palette === "campus") drawCampusPaths(palette);
    if (level.palette === "language") drawLanguageLines(palette);
    if (level.palette === "tech" || level.palette === "lab") drawCircuitLines(palette, time);
    if (level.palette === "final") drawFinalRings(palette, time);

    context.strokeStyle = `${palette.glow}70`;
    context.lineWidth = 2;
    context.strokeRect(26, 60, WORLD.width - 52, WORLD.height - 88);
    context.fillStyle = "rgba(4, 9, 20, .58)";
    context.fillRect(27, 60, WORLD.width - 54, 29);
    context.fillStyle = "#b5d4e4";
    context.font = "700 9px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.letterSpacing = "1px";
    context.fillText(`${String(state.currentLevel + 1).padStart(2, "0")}  /  ${level.title.toUpperCase()}`, 44, 79);
    context.letterSpacing = "0px";
  }

  function drawCampusPaths(palette) {
    context.fillStyle = "rgba(35, 101, 80, .14)";
    context.fillRect(42, 110, 510, 410);
    context.fillStyle = "rgba(141, 175, 151, .13)";
    context.fillRect(64, 337, 818, 38);
    context.fillRect(545, 270, 40, 260);
    context.strokeStyle = `${palette.glow}42`;
    context.setLineDash([6, 8]);
    context.strokeRect(65, 110, 480, 410);
    context.setLineDash([]);
    [[157, 307], [504, 310], [554, 473]].forEach(([x, y]) => {
      context.fillStyle = "rgba(79, 205, 156, .35)";
      context.beginPath();
      context.arc(x, y, 15, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#4fd2b2";
      context.fillRect(x - 2, y - 10, 4, 20);
      context.fillRect(x - 8, y - 3, 16, 4);
    });
  }

  function drawLanguageLines(palette) {
    context.strokeStyle = `${palette.glow2}47`;
    context.lineWidth = 2;
    for (let index = 0; index < 8; index += 1) {
      const y = 118 + index * 52;
      context.beginPath();
      context.moveTo(45, y);
      context.lineTo(110 + index * 32, y);
      context.stroke();
    }
    context.fillStyle = "rgba(129, 83, 171, .11)";
    context.fillRect(44, 101, 150, 425);
    context.fillStyle = `${palette.glow}70`;
    context.fillRect(200, 102, 2, 424);
  }

  function drawCircuitLines(palette, time) {
    context.strokeStyle = `${palette.glow}36`;
    context.lineWidth = 2;
    for (let index = 0; index < 9; index += 1) {
      const y = 125 + index * 46;
      const bend = 180 + ((index * 113) % 600);
      context.beginPath();
      context.moveTo(34, y);
      context.lineTo(bend, y);
      context.lineTo(bend, y + (index % 2 ? 28 : -28));
      context.lineTo(924, y + (index % 2 ? 28 : -28));
      context.stroke();
      context.fillStyle = palette.glow;
      context.globalAlpha = .25 + .22 * (Math.sin(time / 500 + index) + 1) / 2;
      context.fillRect(bend - 3, y - 3, 6, 6);
      context.globalAlpha = 1;
    }
  }

  function drawFinalRings(palette, time) {
    for (let index = 0; index < 7; index += 1) {
      context.strokeStyle = `${index % 2 ? palette.glow : palette.glow2}${30 + index * 3}`;
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(493, 310, 80 + index * 51, 35 + index * 25, time / 4200 + index * .12, 0, Math.PI * 2);
      context.stroke();
    }
  }

  function drawWall(wall, palette) {
    const fills = {
      building: ["#182c43", "#44d7d0"],
      ruin: ["#18223c", "#8e79f7"],
      garden: ["#123b39", "#55d1af"],
      bench: ["#1a2a3e", "#6dbbc8"],
      tree: ["#153a3a", "#49d0a6"],
      desk: ["#29213d", "#b080ed"],
      shelf: ["#25213b", "#9d83ed"],
      circuit: ["#142f3e", "#52dce7"],
      server: ["#172640", "#6ca9fa"],
      chip: ["#282143", "#9b87ff"],
      rack: ["#182c3a", "#55d2dd"],
      node: ["#1b2544", "#857aff"]
    };
    const pair = fills[wall.style] || fills.node;
    context.save();
    context.shadowColor = `${pair[1]}38`;
    context.shadowBlur = wall.style === "tree" || wall.style === "garden" ? 9 : 13;
    showRoundedRect(wall.x, wall.y, wall.w, wall.h, 7, pair[0], `${pair[1]}78`);
    context.shadowBlur = 0;

    if (wall.style === "building") {
      context.fillStyle = "#254359";
      context.fillRect(wall.x + 12, wall.y + 13, wall.w - 24, 27);
      context.fillStyle = "#bde6eb";
      context.font = "700 10px ui-sans-serif, system-ui, sans-serif";
      context.textAlign = "center";
      context.fillText("ADA UNIVERSITY", wall.x + wall.w / 2, wall.y + 31);
      context.textAlign = "left";
      for (let row = 0; row < 2; row += 1) {
        for (let column = 0; column < 5; column += 1) {
          context.fillStyle = column % 2 === row ? "rgba(98,214,224,.35)" : "rgba(139,133,238,.32)";
          context.fillRect(wall.x + 18 + column * 41, wall.y + 55 + row * 39, 21, 22);
        }
      }
      context.fillStyle = "#5eb7b9";
      context.fillRect(wall.x + wall.w / 2 - 17, wall.y + wall.h - 25, 34, 24);
    } else if (wall.style === "server" || wall.style === "rack") {
      const columns = wall.style === "server" ? 4 : 1;
      const rowHeight = wall.style === "server" ? 12 : 13;
      for (let index = 0; index < columns; index += 1) {
        context.fillStyle = "#0a1422";
        context.fillRect(wall.x + 9 + index * (wall.w / columns), wall.y + 8, wall.w / columns - 14, wall.h - 16);
        for (let row = 0; row < Math.floor((wall.h - 19) / rowHeight); row += 1) {
          context.fillStyle = row % 2 ? palette.glow : palette.glow2;
          context.globalAlpha = .75;
          context.fillRect(wall.x + 14 + index * (wall.w / columns), wall.y + 14 + row * rowHeight, 4, 3);
          context.globalAlpha = 1;
        }
      }
    } else if (wall.style === "tree" || wall.style === "garden") {
      context.fillStyle = "#4d927c";
      context.fillRect(wall.x + wall.w / 2 - 3, wall.y + wall.h / 2, 6, wall.h / 2 - 4);
      context.fillStyle = `${pair[1]}77`;
      context.beginPath();
      context.arc(wall.x + wall.w / 2, wall.y + wall.h / 2, wall.style === "tree" ? 20 : 13, 0, Math.PI * 2);
      context.fill();
    } else if (wall.style === "circuit" || wall.style === "chip") {
      context.strokeStyle = `${pair[1]}99`;
      context.strokeRect(wall.x + 11, wall.y + 10, wall.w - 22, wall.h - 20);
      context.fillStyle = `${pair[1]}bb`;
      context.fillRect(wall.x + wall.w / 2 - 5, wall.y + wall.h / 2 - 5, 10, 10);
    } else if (wall.style === "bench" || wall.style === "desk") {
      context.fillStyle = "#090f1d";
      context.fillRect(wall.x + 8, wall.y + 8, wall.w - 16, 5);
      context.fillStyle = `${pair[1]}88`;
      context.fillRect(wall.x + wall.w / 2 - 17, wall.y + 16, 34, 12);
    }
    if (wall.label) {
      context.fillStyle = "#96abc1";
      context.font = "600 7px ui-monospace, SFMono-Regular, Consolas, monospace";
      context.textAlign = "center";
      context.fillText(wall.label, wall.x + wall.w / 2, wall.y + wall.h + 12);
      context.textAlign = "left";
    }
    context.restore();
  }

  function drawPortal(object, palette, time) {
    const unlocked = portalIsOpen();
    const pulse = (Math.sin(time / 220) + 1) / 2;
    context.save();
    context.translate(object.x, object.y);
    context.globalAlpha = unlocked ? .62 + pulse * .3 : .28;
    context.strokeStyle = unlocked ? palette.glow : "#607086";
    context.lineWidth = 3;
    context.shadowColor = unlocked ? palette.glow : "transparent";
    context.shadowBlur = unlocked ? 18 + pulse * 12 : 0;
    context.beginPath();
    context.ellipse(0, -2, 19 + pulse * 2, 29 + pulse * 2, 0, 0, Math.PI * 2);
    context.stroke();
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(0, -2, 11, 23, 0, 0, Math.PI * 2);
    context.stroke();
    context.restore();
    drawWorldLabel(object.label, object.x, object.y + 39, unlocked ? palette.glow : "#8995a8");
  }

  function drawTerminal(object, palette, time, collectedIds) {
    const isFound = collectedIds.has(object.fact);
    const glow = isFound ? "#7ce1bd" : palette.glow;
    const pulse = (Math.sin(time / 330) + 1) / 2;
    context.save();
    context.translate(object.x, object.y);
    context.fillStyle = "rgba(1,6,16,.47)";
    context.beginPath();
    context.ellipse(0, 13, 24, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.shadowColor = glow;
    context.shadowBlur = 9 + pulse * 11;
    showRoundedRect(-15, -24, 30, 35, 4, "#17263b", `${glow}bd`);
    context.shadowBlur = 0;
    context.fillStyle = "#07111e";
    context.fillRect(-10, -19, 20, 20);
    context.fillStyle = glow;
    context.globalAlpha = .65 + pulse * .3;
    context.font = "700 7px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.textAlign = "center";
    context.fillText(object.symbol || "?", 0, -7);
    context.globalAlpha = 1;
    context.fillStyle = "#6b829d";
    context.fillRect(-7, 12, 14, 3);
    context.restore();
    drawWorldLabel(object.label, object.x, object.y + 26, glow);
  }

  function drawPuzzleObject(object, palette, time) {
    const unlocked = object.puzzle === "word" ? collectedLetters.size === 5 : discoveredInterests.size === 4;
    const pulse = (Math.sin(time / 280) + 1) / 2;
    const glow = unlocked ? palette.glow2 : "#7c7895";
    context.save();
    context.translate(object.x, object.y);
    context.shadowColor = glow;
    context.shadowBlur = unlocked ? 12 + pulse * 12 : 3;
    showRoundedRect(-17, -23, 34, 35, 5, "#241d3c", `${glow}aa`);
    context.shadowBlur = 0;
    context.fillStyle = "#0a1120";
    context.fillRect(-11, -17, 22, 18);
    context.fillStyle = glow;
    context.globalAlpha = unlocked ? .9 : .4;
    context.font = "700 9px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.textAlign = "center";
    context.fillText(object.puzzle === "word" ? "ABC" : "AND", 0, -5);
    context.globalAlpha = 1;
    context.restore();
    drawWorldLabel(object.label, object.x, object.y + 27, glow);
  }

  function drawArtifact(object, palette, time, collectedIds) {
    const isFound = collectedIds.has(object.fact);
    const glow = isFound ? "#7ce1bd" : palette.glow2;
    const pulse = (Math.sin(time / 260) + 1) / 2;
    context.save();
    context.translate(object.x, object.y);
    context.rotate(Math.PI / 4);
    context.shadowColor = glow;
    context.shadowBlur = 8 + pulse * 14;
    showRoundedRect(-13, -13, 26, 26, 4, "#231c3d", `${glow}c0`);
    context.shadowBlur = 0;
    context.rotate(-Math.PI / 4);
    context.fillStyle = glow;
    context.font = "700 7px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.textAlign = "center";
    context.fillText(object.symbol, 0, 3);
    context.restore();
    drawWorldLabel(object.label, object.x, object.y + 27, glow);
  }

  function drawFinalCore(object, palette, time) {
    const pulse = (Math.sin(time / 190) + 1) / 2;
    context.save();
    context.translate(object.x, object.y);
    context.rotate(time / 1700);
    context.strokeStyle = palette.glow;
    context.lineWidth = 2;
    context.shadowColor = palette.glow;
    context.shadowBlur = 17 + pulse * 18;
    context.strokeRect(-23, -23, 46, 46);
    context.rotate(-time / 850);
    context.strokeStyle = palette.glow2;
    context.strokeRect(-15, -15, 30, 30);
    context.restore();
    context.fillStyle = "#d4efff";
    context.font = "700 12px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.textAlign = "center";
    context.fillText(object.symbol, object.x, object.y + 4);
    context.textAlign = "left";
    drawWorldLabel(object.label, object.x, object.y + 43, palette.glow);
  }

  function drawWorldLabel(label, x, y, color) {
    context.fillStyle = "rgba(5, 11, 22, .82)";
    context.font = "700 7px ui-monospace, SFMono-Regular, Consolas, monospace";
    context.textAlign = "center";
    const width = context.measureText(label).width + 12;
    context.fillRect(x - width / 2, y - 10, width, 15);
    context.fillStyle = color;
    context.fillText(label, x, y);
    context.textAlign = "left";
  }

  function drawCollectibles(level, time) {
    const remaining = level.collectibles.filter((item) => !collectedLetters.has(item.id));
    remaining.forEach((item, index) => {
      const pulse = (Math.sin(time / 180 + index) + 1) / 2;
      context.save();
      context.shadowColor = "#e9a1ff";
      context.shadowBlur = 11 + pulse * 12;
      context.fillStyle = "rgba(167, 112, 221, .33)";
      context.beginPath();
      context.arc(item.x, item.y, 13 + pulse * 2, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "#e8b3ff";
      context.lineWidth = 1.5;
      context.stroke();
      context.shadowBlur = 0;
      context.fillStyle = "#fff1ff";
      context.font = "700 12px ui-monospace, SFMono-Regular, Consolas, monospace";
      context.textAlign = "center";
      context.fillText(item.letter, item.x, item.y + 4);
      context.restore();
    });
    context.textAlign = "left";
  }

  function drawWorld(time) {
    const level = currentLevel();
    const palette = palettes[level.palette];
    drawBackground(level, time);
    level.walls.forEach((wall) => drawWall(wall, palette));
    level.objects.forEach((object) => {
      if (object.kind === "portal") drawPortal(object, palette, time);
      else if (object.kind === "terminal") drawTerminal(object, palette, time, discoveredFacts);
      else if (object.kind === "puzzle") drawPuzzleObject(object, palette, time);
      else if (object.kind === "artifact") drawArtifact(object, palette, time, discoveredFacts);
      else if (object.kind === "final") drawFinalCore(object, palette, time);
    });
    drawCollectibles(level, time);
    drawPlayer(context, state.player, time);
    const nearby = nearestObject();
    ui.setPrompt(state.mode === "playing" && nearby ? nearby.label : "");
  }

  function frame(time) {
    const delta = Math.min((time - (state.lastFrame || time)) / 1000, .04);
    state.lastFrame = time;
    if (state.mode === "playing") {
      movePlayer(state.player, directionFromKeys(), delta, currentLevel().walls);
      collectNearbyLetters();
    }
    drawWorld(time);
    requestAnimationFrame(frame);
  }

  function setupTouchControls() {
    document.querySelectorAll("[data-move]").forEach((button) => {
      const direction = button.dataset.move;
      const keyForDirection = { up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright" }[direction];
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        keys.add(keyForDirection);
      });
      const release = () => keys.delete(keyForDirection);
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
      button.addEventListener("click", (event) => {
        if (event.detail !== 0) return;
        keys.add(keyForDirection);
        window.setTimeout(release, 150);
      });
    });
  }

  document.getElementById("start-adventure").addEventListener("click", startAdventure);
  document.getElementById("pause-game").addEventListener("click", togglePause);
  document.getElementById("resume-adventure").addEventListener("click", togglePause);
  document.getElementById("restart-game").addEventListener("click", resetButtonAction);
  document.getElementById("pause-restart").addEventListener("click", resetButtonAction);
  document.getElementById("play-again").addEventListener("click", resetButtonAction);
  document.getElementById("close-discovery").addEventListener("click", closeDiscovery);
  document.getElementById("close-puzzle").addEventListener("click", leavePuzzle);
  document.getElementById("word-form").addEventListener("submit", checkWord);
  document.getElementById("logic-puzzle").addEventListener("click", interactFromAnswerButton);
  document.getElementById("touch-interact").addEventListener("click", handleInteract);
  document.getElementById("sound-toggle").addEventListener("click", () => {
    audio.setMuted(!audio.isMuted());
    ui.setSound(audio.isMuted(), audio.isAvailable);
    if (!audio.isMuted()) audio.play("collect");
  });
  canvas.addEventListener("pointerdown", () => canvas.focus({ preventScroll: true }));
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", resizeCanvas);
  setupTouchControls();

  ui.setSound(audio.isMuted(), audio.isAvailable);
  ui.setRunStarted(false);
  ui.setLevel(levels[0], 0, levels.length);
  ui.setObjective("Start the adventure to find your first signal.");
  ui.setProgress(0);
  ui.setStatus("A world is waiting. Start when you’re ready.");
  ui.showScreen("start");
  resizeCanvas();
  requestAnimationFrame(frame);
})();
