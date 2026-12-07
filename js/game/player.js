(() => {
  const { WORLD } = window.IzzatWorldData;

  function createPlayer() {
    return { x: 480, y: 300, facingX: 0, facingY: 1, walkTime: 0 };
  }

  function collidesAt(x, y, walls, gateLocked) {
    const halfWidth = WORLD.playerWidth / 2;
    const halfHeight = WORLD.playerHeight / 2;
    const bounds = WORLD.bounds;
    if (x - halfWidth < bounds.left || x + halfWidth > bounds.right) return true;
    if (y - halfHeight < bounds.top || y + halfHeight > bounds.bottom) return true;
    const hit = walls.some((wall) =>
      x + halfWidth > wall.x &&
      x - halfWidth < wall.x + wall.w &&
      y + halfHeight > wall.y &&
      y - halfHeight < wall.y + wall.h
    );
    if (hit) return true;
    return gateLocked &&
      x + halfWidth > 445 &&
      x - halfWidth < 515 &&
      y + halfHeight > 230 &&
      y - halfHeight < 245;
  }

  function movePlayer(player, direction, delta, walls, gateLocked) {
    let dx = direction.x;
    let dy = direction.y;
    const magnitude = Math.hypot(dx, dy);
    player.moving = magnitude > 0;
    if (magnitude > 0) {
      dx /= magnitude;
      dy /= magnitude;
      player.facingX = dx;
      player.facingY = dy;
      player.walkTime += delta;
    }

    const step = WORLD.speed * delta;
    const nextX = player.x + dx * step;
    if (!collidesAt(nextX, player.y, walls, gateLocked)) player.x = nextX;
    const nextY = player.y + dy * step;
    if (!collidesAt(player.x, nextY, walls, gateLocked)) player.y = nextY;
  }

  function drawPlayer(context, player, time) {
    const moving = player.moving;
    const stride = moving ? Math.sin(player.walkTime * 13) * 2 : 0;
    const bob = moving ? Math.abs(Math.sin(player.walkTime * 13)) * 1.2 : 0;
    const facing = player.facingX < -.25 ? -1 : 1;

    context.save();
    context.translate(Math.round(player.x), Math.round(player.y));
    context.fillStyle = "rgba(12, 28, 38, .24)";
    context.beginPath();
    context.ellipse(0, 9, 12, 5, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#29465b";
    context.fillRect(-6, 2 + bob + stride, 4, 8);
    context.fillRect(2, 2 + bob - stride, 4, 8);
    context.fillStyle = "#f4c38f";
    context.fillRect(-7, -13 + bob, 14, 14);
    context.fillStyle = "#26354b";
    context.fillRect(-8, -15 + bob, 16, 5);
    context.fillRect(-8, -11 + bob, 3, 5);
    context.fillStyle = "#e9f8f6";
    context.fillRect(-8, -1 + bob, 16, 12);
    context.fillStyle = "#31aeb8";
    context.fillRect(-7, 0 + bob, 14, 8);
    context.fillStyle = "#f2c08a";
    context.fillRect(facing > 0 ? 2 : -4, -8 + bob, 2, 2);

    context.globalAlpha = .3 + .08 * Math.sin(time / 180);
    context.strokeStyle = "#fff3c9";
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(0, -2 + bob, 11, 16, 0, 0, Math.PI * 2);
    context.stroke();
    context.restore();

  }

  window.IzzatPlayer = { createPlayer, movePlayer, drawPlayer, collidesAt };
})();
