(() => {
  const { WORLD, locations, allObjects, obstacles, scenery, finalGate } = window.IzzatWorldData;
  const coverImages = new Map();
  allObjects.filter((object) => object.coverImage).forEach((object) => {
    const image = new Image();
    image.src = object.coverImage;
    coverImages.set(object.id, image);
  });

  const colors = {
    grass: "#93b58e",
    walk: "#d8d1b4",
    ada: "#c5e0d1",
    holberton: "#e8d8ba",
    skills: "#d7d0e9",
    projects: "#c8dce2",
    final: "#c9e6df",
    ink: "#283c4a",
    muted: "#58717a",
    blue: "#348a9a",
    green: "#4b9873",
    gold: "#b7793e",
    violet: "#745caa"
  };

  function rounded(context, x, y, width, height, radius, fill, stroke) {
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = 2;
      context.stroke();
    }
  }

  function label(context, text, x, y, foreground, background) {
    const surfaceWidth = context.canvas.clientWidth || WORLD.width;
    const fontSize = Math.max(12, Math.min(20, 12 * WORLD.width / surfaceWidth));
    context.font = `700 ${fontSize}px system-ui, sans-serif`;
    context.textAlign = "center";
    const width = context.measureText(text).width + fontSize * 1.5;
    const height = fontSize * 1.7;
    rounded(context, x - width / 2, y - fontSize * 1.05, width, height, 7, background || "rgba(255,255,255,.82)");
    context.fillStyle = foreground;
    context.fillText(text, x, y + fontSize * .28);
    context.textAlign = "left";
  }

  function drawBackground(context) {
    context.fillStyle = colors.grass;
    context.fillRect(0, 0, WORLD.width, WORLD.height);
    context.fillStyle = "#86a982";
    context.fillRect(24, 48, 912, 528);

    locations.filter((location) => location.id !== "final").forEach((location) => {
      const fills = { ada: colors.ada, holberton: colors.holberton, skills: colors.skills, projects: colors.projects };
      rounded(context, location.area.x, location.area.y, location.area.w, location.area.h, 18, fills[location.id], "rgba(48,75,79,.16)");
    });

    context.fillStyle = colors.walk;
    context.fillRect(445, 48, 70, 528);
    context.fillRect(24, 265, 912, 70);
    context.fillStyle = "rgba(255,255,255,.38)";
    for (let x = 35; x < WORLD.width - 30; x += 38) {
      context.fillRect(x, 269, 24, 2);
      context.fillRect(x, 329, 24, 2);
    }
    for (let y = 55; y < WORLD.height - 30; y += 38) {
      context.fillRect(449, y, 2, 24);
      context.fillRect(509, y, 2, 24);
    }

    context.fillStyle = "rgba(255,255,255,.22)";
    [[423,282],[534,310],[434,324],[526,276]].forEach(([x, y]) => {
      context.beginPath();
      context.arc(x, y, 3, 0, Math.PI * 2);
      context.fill();
    });

    locations.filter((location) => location.id !== "final").forEach((location) => {
      label(context, location.title.toUpperCase(), location.area.x + location.area.w / 2, location.area.y + 21, "#435e5d", "rgba(255,255,255,.5)");
    });
    rounded(context, 402, 49, 156, 179, 14, colors.final, "#b0d7ce");
    label(context, "FINAL ROOM", 480, 69, "#35636a", "rgba(255,255,255,.72)");

    context.strokeStyle = "rgba(49,83,75,.25)";
    context.lineWidth = 3;
    context.strokeRect(25, 49, 910, 526);
  }

  function drawUniversity(context) {
    context.fillStyle = "rgba(50,72,61,.16)";
    context.fillRect(82, 179, 238, 12);
    rounded(context, 74, 82, 244, 102, 9, "#e7eee0", "#8ba9a1");
    context.fillStyle = "#93b5b4";
    context.fillRect(88, 98, 216, 11);
    context.fillStyle = "#a9c5bf";
    context.fillRect(90, 116, 212, 7);
    context.fillStyle = "#597e86";
    context.fillRect(92, 130, 208, 38);
    context.fillStyle = "#d9e8d9";
    context.fillRect(98, 126, 195, 4);
    for (let index = 0; index < 6; index += 1) {
      context.fillStyle = index % 2 ? "#b9dbe0" : "#c8e5e3";
      context.fillRect(101 + index * 31, 138, 19, 20);
      context.fillStyle = "#7b9b9e";
      context.fillRect(104 + index * 31, 159, 13, 9);
    }
    context.fillStyle = "#b7793e";
    context.fillRect(178, 160, 35, 24);
    context.fillStyle = "#f3e8ce";
    context.fillRect(186, 168, 19, 16);
    context.fillStyle = "#557d6c";
    context.fillRect(188, 81, 18, 8);
    context.fillStyle = "#f8f2dc";
    context.font = "700 9px system-ui, sans-serif";
    context.textAlign = "center";
    context.fillText("ADA", 197, 88);
    context.textAlign = "left";

    context.fillStyle = "#779c80";
    context.fillRect(100, 199, 205, 5);
    context.fillStyle = "#e3d29c";
    context.fillRect(179, 185, 35, 20);
    context.fillStyle = "#d5c998";
    context.fillRect(113, 212, 27, 8);
    context.fillRect(258, 212, 27, 8);
  }

  function drawComputerLab(context) {
    const desks = [[612, 111], [708, 111], [804, 111]];
    desks.forEach(([x, y], index) => {
      rounded(context, x, y, 68, 40, 5, "#a78360", "#8a694d");
      context.fillStyle = "#465967";
      context.fillRect(x + 15, y - 17, 38, 22);
      context.fillStyle = index === 1 ? "#b4e2df" : "#abd2d8";
      context.fillRect(x + 18, y - 14, 32, 15);
      context.fillStyle = "#566f73";
      context.fillRect(x + 30, y + 3, 5, 6);
      context.fillStyle = "#d6c5a5";
      context.fillRect(x + 14, y + 7, 42, 3);
    });
    rounded(context, 600, 170, 284, 5, 2, "#c5ab86");
    for (let x = 624; x < 878; x += 34) {
      context.fillStyle = "#ac9270";
      context.fillRect(x, 174, 4, 17);
    }
  }

  function drawTree(context, item) {
    context.fillStyle = "rgba(41,76,58,.17)";
    context.beginPath();
    context.ellipse(item.x + 2, item.y + 15, 17, 7, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#735c47";
    context.fillRect(item.x - 3, item.y - 2, 7, 21);
    context.fillStyle = item.kind === "tree" ? "#4c8f68" : "#548c7a";
    context.beginPath();
    context.arc(item.x, item.y - 8, 15, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#79ad76";
    context.beginPath();
    context.arc(item.x - 5, item.y - 12, 7, 0, Math.PI * 2);
    context.fill();
  }

  function drawBench(context, item) {
    rounded(context, item.x - 24, item.y - 8, 48, 8, 3, "#a67e52", "#80613f");
    context.fillStyle = "#7d6548";
    context.fillRect(item.x - 18, item.y, 4, 10);
    context.fillRect(item.x + 14, item.y, 4, 10);
  }

  function drawStations(context, time, discovered, activeObject) {
    allObjects.forEach((object) => {
      const found = discovered.has(object.id);
      const isActive = activeObject && activeObject.id === object.id;
      const glow = isActive ? "#f5b44d" : found ? "#5d9c78" : locations.find((location) => location.id === object.locationId).color;
      const pulse = .9 + Math.sin(time / 330 + object.x) * .1;

      context.save();
      context.globalAlpha = .15 * pulse;
      context.fillStyle = glow;
      context.beginPath();
      context.ellipse(object.x, object.y, 30, 20, 0, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;

      switch (object.kind) {
        case "university":
          rounded(context, object.x - 16, object.y - 16, 32, 31, 6, "#fff8e4", glow);
          context.fillStyle = "#bd7e49";
          context.beginPath();
          context.moveTo(object.x - 10, object.y - 4);
          context.lineTo(object.x, object.y - 13);
          context.lineTo(object.x + 10, object.y - 4);
          context.fill();
          context.fillStyle = "#548b83";
          context.fillRect(object.x - 8, object.y - 3, 16, 13);
          context.fillStyle = "#eef0db";
          context.fillRect(object.x - 2, object.y + 2, 4, 8);
          break;
        case "desktop":
        case "computer":
          rounded(context, object.x - 18, object.y - 15, 36, 27, 5, "#465e68", glow);
          rounded(context, object.x - 13, object.y - 10, 26, 17, 2, "#b5dedc");
          context.fillStyle = "#3e7880";
          context.fillRect(object.x - 2, object.y + 7, 4, 6);
          context.fillRect(object.x - 10, object.y + 12, 20, 3);
          context.fillStyle = "#eef7e4";
          context.fillRect(object.x - 7, object.y - 5, 7, 2);
          context.fillRect(object.x - 7, object.y, 14, 2);
          break;
        case "circuit":
          rounded(context, object.x - 18, object.y - 15, 36, 30, 4, "#426e68", glow);
          context.strokeStyle = "#d4e5ac";
          context.lineWidth = 2;
          context.strokeRect(object.x - 7, object.y - 6, 14, 12);
          [[-13, -9], [13, -9], [-13, 10], [13, 10]].forEach(([dx, dy]) => {
            context.beginPath();
            context.moveTo(object.x + dx, object.y + dy);
            context.lineTo(object.x + dx / 2, object.y + dy / 2);
            context.stroke();
          });
          break;
        case "code":
          rounded(context, object.x - 19, object.y - 15, 38, 31, 5, "#52647b", glow);
          context.fillStyle = "#d3d9ef";
          context.fillRect(object.x - 12, object.y - 9, 24, 18);
          context.fillStyle = "#6b68a0";
          context.font = "700 13px ui-monospace, monospace";
          context.textAlign = "center";
          context.fillText("</>", object.x, object.y + 4);
          break;
        case "books":
          ["#5e8e78", "#cb9763", "#718aae"].forEach((color, index) => {
            context.fillStyle = color;
            context.fillRect(object.x - 17 + index * 11, object.y - 12 - (index % 2) * 4, 9, 26 + (index % 2) * 4);
            context.fillStyle = "rgba(255,255,255,.45)";
            context.fillRect(object.x - 15 + index * 11, object.y - 7 - (index % 2) * 4, 5, 2);
          });
          break;
        case "inop":
          rounded(context, object.x - 21, object.y - 16, 42, 30, 5, "#3d6370", glow);
          context.fillStyle = "#c8e9df";
          context.fillRect(object.x - 15, object.y - 10, 30, 18);
          context.fillStyle = "#4b8c83";
          context.fillRect(object.x - 11, object.y - 6, 7, 10);
          context.fillRect(object.x - 1, object.y - 7, 11, 3);
          context.fillRect(object.x - 1, object.y - 1, 13, 2);
          context.fillStyle = "#5b7376";
          context.fillRect(object.x - 16, object.y + 14, 32, 3);
          break;
        case "logic":
          rounded(context, object.x - 18, object.y - 15, 36, 30, 5, "#526a79", glow);
          context.fillStyle = "#e9f2d5";
          context.font = "700 9px ui-monospace, monospace";
          context.textAlign = "center";
          context.fillText("AND", object.x, object.y + 3);
          context.strokeStyle = "#e9f2d5";
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(object.x - 13, object.y - 7);
          context.lineTo(object.x - 5, object.y - 7);
          context.moveTo(object.x + 5, object.y - 7);
          context.lineTo(object.x + 13, object.y - 7);
          context.stroke();
          break;
        case "placeholder":
          rounded(context, object.x - 17, object.y - 15, 34, 30, 5, "#f5f0df", glow);
          context.strokeStyle = glow;
          context.lineWidth = 2;
          context.beginPath();
          context.moveTo(object.x - 8, object.y - 5);
          context.lineTo(object.x + 8, object.y - 5);
          context.moveTo(object.x, object.y - 12);
          context.lineTo(object.x, object.y + 3);
          context.stroke();
          break;
        case "hourOfCode":
        case "robotics": {
          rounded(context, object.x - 27, object.y - 20, 54, 40, 6, "#304954", glow);
          const image = coverImages.get(object.id);
          context.save();
          context.beginPath();
          context.roundRect(object.x - 24, object.y - 17, 48, 34, 3);
          context.clip();
          if (image && image.complete && image.naturalWidth > 0) {
            context.drawImage(image, object.x - 24, object.y - 15, 48, 30);
          } else {
            context.fillStyle = object.kind === "hourOfCode" ? "#16364d" : "#182f3b";
            context.fillRect(object.x - 24, object.y - 17, 48, 34);
            context.fillStyle = object.kind === "hourOfCode" ? "#6ee7d4" : "#ffc66d";
            context.font = "700 12px ui-monospace, monospace";
            context.textAlign = "center";
            context.fillText(object.kind === "hourOfCode" ? "</>" : "EV3", object.x, object.y + 4);
          }
          context.restore();
          break;
        }
        case "final":
          context.fillStyle = "#b6d6c4";
          context.beginPath();
          context.arc(object.x, object.y, 23 + Math.sin(time / 400) * 2, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = "#f6f0dc";
          context.beginPath();
          context.arc(object.x, object.y, 16, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = "#5b9c9b";
          context.font = "700 11px system-ui, sans-serif";
          context.textAlign = "center";
          context.fillText("IS", object.x, object.y + 4);
          break;
        default:
          break;
      }

      context.restore();
      label(context, object.label, object.x, object.y + 36, found ? "#3d7158" : "#3e5660", "rgba(255,255,255,.86)");
    });
  }

  function drawFinalGate(context, unlocked) {
    const gateFill = unlocked ? "#70a98c" : "#7e7870";
    context.fillStyle = "#a6c1af";
    context.fillRect(402, 228, 43, 19);
    context.fillRect(515, 228, 43, 19);
    if (unlocked) {
      context.strokeStyle = "#71a98b";
      context.lineWidth = 5;
      context.beginPath();
      context.moveTo(449, 247);
      context.lineTo(449, 234);
      context.quadraticCurveTo(449, 224, 461, 224);
      context.moveTo(511, 247);
      context.lineTo(511, 234);
      context.quadraticCurveTo(511, 224, 499, 224);
      context.stroke();
      label(context, "OPEN", 480, 222, "#3d775c", "rgba(241,255,242,.85)");
      return;
    }
    rounded(context, 447, 228, 66, 19, 5, gateFill, "#685f58");
    context.fillStyle = "#f5eedb";
    context.beginPath();
    context.arc(480, 236, 3, Math.PI, 0);
    context.lineTo(483, 241);
    context.lineTo(477, 241);
    context.fill();
    label(context, "4 PLACES TO OPEN", 480, 218, "#675a4f", "rgba(255,255,255,.9)");
  }

  function drawWorld(context, player, time, state) {
    context.clearRect(0, 0, WORLD.width, WORLD.height);
    drawBackground(context);
    drawUniversity(context);
    drawComputerLab(context);
    scenery.forEach((item) => item.kind === "bench" ? drawBench(context, item) : drawTree(context, item));
    obstacles.slice(1, 5).forEach((desk) => {
      rounded(context, desk.x, desk.y, desk.w, desk.h, 5, "#a78360", "#8a694d");
    });
    const activeObject = state.nearby;
    drawStations(context, time, state.discoveredObjects, activeObject);
    drawFinalGate(context, state.finalUnlocked);
    context.fillStyle = "#415b5b";
    context.font = "600 10px system-ui, sans-serif";
    context.textAlign = "center";
    context.fillText("COURTYARD", 480, 309);
    context.textAlign = "left";
    player.moving = state.moving;
    window.IzzatPlayer.drawPlayer(context, player, time);

    if (activeObject && state.mode === "playing") {
      context.strokeStyle = "#efad52";
      context.lineWidth = 2;
      context.setLineDash([4, 4]);
      context.beginPath();
      context.arc(activeObject.x, activeObject.y, 28, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
    }
  }

  function drawMiniMap(context, player, discovered, finalUnlocked) {
    const width = 180;
    const height = 100;
    context.clearRect(0, 0, width, height);
    rounded(context, 0, 0, width, height, 9, "#f6f2e7", "#c5d3c7");
    context.fillStyle = "#d8d1b4";
    context.fillRect(83, 8, 14, 84);
    context.fillRect(8, 43, 164, 14);
    const marks = [
      { id: "ada", x: 16, y: 12, w: 63, h: 26, fill: "#91bdaa" },
      { id: "holberton", x: 101, y: 12, w: 63, h: 26, fill: "#d1ad7d" },
      { id: "skills", x: 16, y: 62, w: 63, h: 26, fill: "#aea0cd" },
      { id: "projects", x: 101, y: 62, w: 63, h: 26, fill: "#80bcca" },
      { id: "final", x: 84, y: 11, w: 12, h: 27, fill: finalUnlocked ? "#67aa82" : "#9c9688" }
    ];
    marks.forEach((mark) => {
      rounded(context, mark.x, mark.y, mark.w, mark.h, 4, discovered.has(mark.id) ? "#78ad8e" : mark.fill);
    });
    const dotX = 8 + player.x / WORLD.width * 164;
    const dotY = 8 + player.y / WORLD.height * 84;
    context.fillStyle = "#bd633e";
    context.strokeStyle = "#fffdf2";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(dotX, dotY, 4, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }

  function getLocationAt(x, y) {
    const final = locations.find((location) => location.id === "final");
    if (x >= final.area.x && x <= final.area.x + final.area.w && y >= final.area.y && y <= final.area.y + final.area.h) return final;
    const found = locations.find((location) => {
      if (location.id === "final") return false;
      const area = location.area;
      return x >= area.x && x <= area.x + area.w && y >= area.y && y <= area.y + area.h;
    });
    return found || { id: "courtyard", title: "Central Courtyard", shortTitle: "Courtyard" };
  }

  window.IzzatWorld = { drawWorld, drawMiniMap, getLocationAt };
})();
