(() => {
  const WORLD = { width: 960, height: 600, playerWidth: 18, playerHeight: 22, speed: 220 };

  function createPlayer(spawn) {
    return { x: spawn.x, y: spawn.y, facingX: 1, facingY: 0, walkTime: 0 };
  }

  function overlapsWall(x, y, walls) {
    const halfWidth = WORLD.playerWidth / 2;
    const halfHeight = WORLD.playerHeight / 2;
    if (x - halfWidth < 27 || x + halfWidth > WORLD.width - 27) return true;
    if (y - halfHeight < 62 || y + halfHeight > WORLD.height - 28) return true;
    return walls.some((wall) =>
      x + halfWidth > wall.x &&
      x - halfWidth < wall.x + wall.w &&
      y + halfHeight > wall.y &&
      y - halfHeight < wall.y + wall.h
    );
  }

  function movePlayer(player, direction, delta, walls) {
    let dx = direction.x;
    let dy = direction.y;
    const magnitude = Math.hypot(dx, dy);
    if (magnitude > 0) {
      dx /= magnitude;
      dy /= magnitude;
      player.facingX = dx;
      player.facingY = dy;
      player.walkTime += delta;
    }
    const step = WORLD.speed * delta;
    const nextX = player.x + dx * step;
    if (!overlapsWall(nextX, player.y, walls)) player.x = nextX;
    const nextY = player.y + dy * step;
    if (!overlapsWall(player.x, nextY, walls)) player.y = nextY;
  }

  function drawPlayer(context, player, time) {
    const bob = Math.sin(player.walkTime * 15) * 1.4;
    context.save();
    context.translate(Math.round(player.x), Math.round(player.y));
    context.fillStyle = "rgba(1, 5, 14, .5)";
    context.beginPath();
    context.ellipse(0, 10, 12, 4, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#101b36";
    context.fillRect(-8, -2 + bob, 16, 13);
    context.fillStyle = "#61ddeb";
    context.fillRect(-7, -1 + bob, 14, 8);
    context.fillStyle = "#9c87ff";
    context.fillRect(-6, 7 + bob, 5, 5);
    context.fillRect(2, 7 + bob, 5, 5);
    context.fillStyle = "#e0b99a";
    context.fillRect(-6, -12 + bob, 12, 11);
    context.fillStyle = "#25395b";
    context.fillRect(-7, -15 + bob, 14, 5);
    context.fillRect(-7, -11 + bob, 3, 5);
    const eyeX = player.facingX >= 0 ? 2 : -4;
    context.fillStyle = "#17233d";
    context.fillRect(eyeX, -8 + bob, 2, 2);
    context.fillStyle = `rgba(118, 230, 242, ${.25 + .12 * Math.sin(time / 300)})`;
    context.fillRect(-9, -15 + bob, 18, 30);
    context.restore();
  }

  window.IzzatGamePlayer = { WORLD, createPlayer, movePlayer, drawPlayer };
})();
