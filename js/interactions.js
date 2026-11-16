(() => {
  const interestDescriptions = {
    programming: "I’m interested in programming as a way to explore ideas and understand how software works.",
    hardware: "Computer technology and hardware interest me because they connect digital logic with physical systems.",
    software: "I’m interested in software development and how software is designed and built.",
    learning: "Continuous learning matters to me as I develop my interests and build my understanding."
  };
  const interestCards = document.querySelectorAll(".interest-card");
  const interestDetail = document.querySelector(".interest-detail");
  interestCards.forEach((card) => {
    card.addEventListener("click", () => {
      interestCards.forEach((item) => {
        const selected = item === card;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      if (interestDetail) interestDetail.textContent = interestDescriptions[card.dataset.interest];
    });
  });

  const skillButtons = document.querySelectorAll(".skill-chip");
  const mapCurrent = document.querySelector(".map-current");
  skillButtons.forEach((button) => {
    button.addEventListener("click", () => {
      skillButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      if (mapCurrent) mapCurrent.textContent = button.textContent.trim();
    });
  });

  const questNodes = document.querySelectorAll("[data-quest-node]");
  const questCount = document.querySelector("#quest-count");
  const progressFill = document.querySelector("#quest-progress-fill");
  const questMessage = document.querySelector("#quest-message");
  if (!questNodes.length || !questCount || !progressFill || !questMessage) return;

  const totalCheckpoints = questNodes.length;
  const explored = new Set();
  const messages = {
    education: "Checkpoint explored: my current Computer Engineering studies.",
    eapp: "Checkpoint explored: I completed ADA University’s EAPP program.",
    interests: "Checkpoint explored: the topics I’m curious about.",
    learning: "Checkpoint explored: continuous learning is one of my interests."
  };
  const markExplored = (name) => {
    if (explored.has(name)) return;
    explored.add(name);
    const node = document.querySelector(`[data-quest-node="${name}"]`);
    if (node) {
      node.classList.add("is-complete");
      node.querySelector(".node-state").textContent = "Explored";
      node.setAttribute("aria-pressed", "true");
    }
    questCount.textContent = String(explored.size);
    progressFill.style.width = `${(explored.size / totalCheckpoints) * 100}%`;
    questMessage.textContent = messages[name] || "Checkpoint explored.";
  };

  const targetFor = (name) => document.querySelector(`[data-quest="${name}"]`);
  questNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const name = node.dataset.questNode;
      markExplored(name);
      const target = targetFor(name);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();
