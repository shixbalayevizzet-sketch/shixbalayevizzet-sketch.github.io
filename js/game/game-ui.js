(() => {
  const byId = (id) => document.getElementById(id);
  const screens = {};
  document.querySelectorAll("[data-game-screen]").forEach((screen) => {
    screens[screen.dataset.gameScreen] = screen;
  });

  const elements = {
    canvas: byId("journey-canvas"),
    miniMap: byId("world-minimap"),
    currentLocation: byId("current-location"),
    hint: byId("game-hint"),
    count: byId("discovery-count"),
    progress: document.querySelector('[role="progressbar"][aria-label="Places discovered"]'),
    progressFill: byId("game-progress-fill"),
    status: byId("game-status"),
    prompt: byId("interaction-prompt"),
    toast: byId("game-toast"),
    restart: byId("restart-game"),
    touchInteract: byId("touch-interact"),
    infoKicker: byId("info-kicker"),
    infoTitle: byId("info-title"),
    infoBody: byId("info-body"),
    infoLink: byId("info-link"),
    locationItems: Array.from(document.querySelectorAll("[data-location]"))
  };
  let toastTimer = 0;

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

  function setStarted(started) {
    elements.restart.disabled = !started;
    setTouchEnabled(started);
  }

  function setTouchEnabled(enabled) {
    document.querySelectorAll("[data-move], #touch-interact").forEach((button) => {
      button.disabled = !enabled;
    });
  }

  function setStatus(text) {
    elements.status.textContent = text;
  }

  function showToast(text) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = text;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2300);
  }

  function setPrompt(object, enabled) {
    elements.prompt.textContent = enabled && object ? `E / INTERACT  ·  ${object.label}` : "";
    elements.prompt.classList.toggle("is-visible", Boolean(enabled && object));
  }

  function updateWorldState(location, count, discoveredLocations, locations, finalUnlocked) {
    elements.currentLocation.textContent = location.title;
    elements.count.textContent = `${count} of 5`;
    elements.progress.setAttribute("aria-valuenow", String(count));
    elements.progressFill.style.width = `${count * 20}%`;
    elements.locationItems.forEach((item) => {
      const id = item.dataset.location;
      const discovered = discoveredLocations.has(id);
      item.classList.toggle("is-found", discovered);
      item.classList.toggle("is-locked", id === "final" && !finalUnlocked);
      const fullName = locations.find((entry) => entry.id === id).title;
      item.setAttribute("aria-label", `${fullName}: ${discovered ? "discovered" : id === "final" && !finalUnlocked ? "locked until the other places are discovered" : "not yet discovered"}`);
    });
    const foundNames = locations.filter((entry) => discoveredLocations.has(entry.id)).map((entry) => entry.title);
    const finalStatus = finalUnlocked ? "The Final Room is open." : `Discover the other four places to open the Final Room (${discoveredLocations.size}/4).`;
    elements.hint.textContent = finalStatus;
    elements.miniMap.setAttribute(
      "aria-label",
      `Campus map. You are at ${location.title}. Discovered: ${foundNames.length ? foundNames.join(", ") : "none"}. ${finalStatus}`
    );
  }

  function showInfo(object) {
    elements.infoKicker.textContent = `${object.locationTitle.toUpperCase()} · DISCOVERY`;
    elements.infoTitle.textContent = object.title;
    elements.infoBody.textContent = "";
    if (object.coverImage) {
      const image = document.createElement("img");
      image.className = "info-cover-image";
      image.src = object.coverImage;
      image.alt = object.coverAlt || "";
      image.width = 720;
      image.height = 450;
      image.loading = "eager";
      image.decoding = "async";
      image.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "info-cover-fallback";
        fallback.setAttribute("role", "img");
        fallback.setAttribute("aria-label", object.coverAlt || object.title);
        fallback.textContent = object.label;
        image.replaceWith(fallback);
      }, { once: true });
      elements.infoBody.append(image);
    }
    object.body.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      elements.infoBody.append(paragraph);
    });

    if (object.note) {
      const note = document.createElement("p");
      note.className = "info-note";
      note.textContent = object.note;
      elements.infoBody.append(note);
    }

    elements.infoLink.hidden = !object.link;
    if (object.link) {
      elements.infoLink.href = object.link;
      elements.infoLink.textContent = `${object.linkLabel} ↗`;
    } else {
      elements.infoLink.removeAttribute("href");
    }
    showScreen("info");
  }

  function showFinish() {
    showScreen("finish");
  }

  window.IzzatGameUI = {
    elements,
    showScreen,
    hideScreens,
    setStarted,
    setTouchEnabled,
    setStatus,
    showToast,
    setPrompt,
    updateWorldState,
    showInfo,
    showFinish
  };
})();
