window.MetroRunnerDrawing = (() => {
  const sc = (z) => 1 / (1 + z * 3);
  const sy = (z) => 190 + 390 * sc(z);
  const sx = (lane, z) => 210 + lane * 125 * sc(z);

  function rounded(ctx, color, px, py, w, h, r) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(px, py, w, h, r);
    ctx.fill();
  }

  function dot(ctx, color, px, py, rx, ry = rx) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function polygon(ctx, color, points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.fill();
  }

  function drawScenery(ctx, state) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, "#2b1e6b");
    gradient.addColorStop(.6, "#c2559a");
    gradient.addColorStop(1, "#ffb37a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 420, 640);
    dot(ctx, "#ffe29a", 210, 215, 52);

    for (let i = 0; i < 12; i++) {
      const h = 40 + (i * 53 % 90);
      rounded(ctx, "#3d2a6e", i * 38 - 8, 262 - h, 32, h, 3);
      ctx.fillStyle = "#ffd98a";
      for (let y = 270 - h; y < 250; y += 16) {
        if ((i + y) % 3) ctx.fillRect(i * 38, y, 5, 7);
      }
    }
    ctx.fillStyle = "#2a2148";
    ctx.fillRect(0, 255, 420, 385);
    polygon(ctx, "#4b4468", [sx(-1.7,4),sy(4),sx(1.7,4),sy(4),sx(1.7,-.2),sy(-.2),sx(-1.7,-.2),sy(-.2)]);

    for (let z = 4 - state.distance % .2; z > -.15; z -= .2) {
      for (const lane of [-1, 0, 1]) {
        const k = sc(z);
        rounded(ctx, "#7a5a55", sx(lane,z) - 44 * k, sy(z), 88 * k, 9 * k, 2);
      }
    }
    for (const lane of [-1,0,1]) {
      for (const rail of [-.28,.28]) {
        polygon(ctx, "#d9d6ea", [sx(lane + rail,4),sy(4),sx(lane + rail,-.2)-4,sy(-.2),sx(lane + rail,-.2)+4,sy(-.2)]);
      }
    }
    for (let z = 3.2 - state.distance % .8; z > .02; z -= .8) {
      for (const side of [-1,1]) {
        const px = sx(side * 2,z), k = sc(z);
        ctx.fillStyle = "#1d1842";
        ctx.fillRect(px - 4*k, sy(z)-230*k, 8*k,230*k);
        dot(ctx, "#ffe9a8", px, sy(z)-230*k,11*k);
      }
    }
  }

  function drawItem(ctx, item, state) {
    ctx.save();
    ctx.translate(sx(item.lane,item.z), sy(item.z));
    const k = sc(item.z);
    ctx.scale(k,k);
    ctx.globalAlpha = Math.min(1,(2-item.z)*4);
    if (item.type === "coin") {
      const width = .25 + .75 * Math.abs(Math.sin(state.time/220));
      const y = -55 + Math.sin(state.time/200)*6;
      dot(ctx, "#000a",0,0,28,8);
      dot(ctx, "#ffc93c44",0,y,48);
      dot(ctx, "#d98e04",0,y,32*width,32);
      dot(ctx, "#ffd84d",0,y,25*width,25);
      ctx.fillStyle = "#d98e04";
      ctx.font = "bold 30px system-ui";
      ctx.textAlign = "center";
      if (width>.6) ctx.fillText("★",0,y+11);
    } else if (item.type === "bar") {
      ctx.fillStyle = "#d9d6ea";
      ctx.fillRect(-48,-40,9,40);
      ctx.fillRect(39,-40,9,40);
      rounded(ctx, "#fff",-58,-52,116,30,6);
      for (let s=-50;s<45;s+=28) polygon(ctx, "#ff4d6d",[s,-52,s+14,-52,s+4,-22,s-10,-22]);
    } else {
      dot(ctx, "#0008",0,0,66,10);
      rounded(ctx, "#1f6f8b",-58,-190,116,186,22);
      rounded(ctx, "#2ec4b6",-52,-184,104,170,18);
      rounded(ctx, "#16213e",-40,-160,80,62,10);
      polygon(ctx, "#ffffff33",[-30,-160,-6,-160,-34,-100,-40,-100,-40,-135]);
      rounded(ctx, "#ffc93c",-52,-82,104,12,3);
      for (const side of [-1,1]) {
        dot(ctx, "#fff6c2",side*32,-44,12);
        dot(ctx, "#fff6c233",side*32,-44,24);
      }
      rounded(ctx, "#16213e",-28,-190,56,14,4);
    }
    ctx.restore();
  }

  function drawRunner(ctx, state) {
    const air = state.jump > 0 ? Math.sin((.75-state.jump)/.75*Math.PI) : 0;
    const walk = state.running && !air ? Math.sin(state.time/65) : air*.6;
    const px = sx(state.position,0);
    const base = sy(0);
    dot(ctx, "#0007",px,base+3,32-air*14,9-air*4);
    ctx.save();
    ctx.translate(px,base-air*110);
    ctx.rotate((state.lane-state.position)*.22);
    ctx.lineCap = "round";
    const limb = (color,a,b,d,e,width) => {
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(d,e);ctx.stroke();
    };
    for (const side of [-1,1]) {
      const lift=Math.max(0,side*walk)*20;
      limb("#24305e",side*9,-42,side*12,-9-lift,14);
      rounded(ctx, "#fff",side*12-10,-12-lift,20,11,5);
    }
    for (const side of [-1,1]) limb("#e8663d",side*19,-78,side*34,-52+side*walk*16,11);
    rounded(ctx, "#ff8c42",-22,-90,44,52,14);
    rounded(ctx, "#3a2d80",-16,-82,32,36,9);
    rounded(ctx, "#6c4cf1",-10,-68,20,15,4);
    dot(ctx, "#f2c29b",0,-106,17);
    dot(ctx, "#2d1b14",0,-111,18,15);
    rounded(ctx, "#ff4d6d",-18,-124,36,11,6);
    ctx.restore();
  }

  function drawHud(ctx,state) {
    rounded(ctx, "#140f2dbb",12,12,150,38,19);
    for (let i=0;i<5;i++) dot(ctx,i<state.coins?"#ffc93c":"#ffffff33",34+i*27,31,9);
    rounded(ctx, "#140f2dbb",308,12,100,38,19);
    ctx.fillStyle="#fff";
    ctx.font="bold 17px system-ui";
    ctx.textAlign="right";
    ctx.fillText(Math.floor(state.distance*25)+" m",394,37);
  }

  function draw(ctx, state) {
    ctx.clearRect(0,0,420,640);
    ctx.save();
    if (state.shake>0) ctx.translate((Math.random()-0.5)*14,(Math.random()-0.5)*14);
    drawScenery(ctx,state);
    const sorted=[...state.items].sort((a,b)=>b.z-a.z);
    sorted.filter(item=>item.z>0).forEach(item=>drawItem(ctx,item,state));
    drawRunner(ctx,state);
    sorted.filter(item=>item.z<=0).forEach(item=>drawItem(ctx,item,state));
    for (const burst of state.bursts) {
      dot(ctx,burst.color,burst.x,burst.y,Math.max(0,burst.life*6));
    }
    ctx.restore();
    drawHud(ctx,state);
  }

  return { draw, sx, sy, sc };
})();
