var SB = window.SB || {};
SB.Player = {
  W: 24, H: 40,
  create(x, y) {
    return {
      type: 'player',
      x: x, y: y,
      w: this.W, h: this.H,
      vx: 0, vy: 0,
      speed: 4.5,
      jumpForce: -10,
      doubleJumpForce: -8.5,
      grounded: false,
      canDoubleJump: true,
      coyoteTime: 0,
      coyoteMax: 6,
      jumpHeld: false,
      jumpBuffer: 0,
      jumpBufferMax: 8,
      health: 3,
      maxHealth: 3,
      invincible: 0,
      alive: true,
      facing: 1,
      animT: 0,
      respawning: false,
      hasDoubleJump: true
    };
  },
  update(p, level, platforms, input) {
    if (!p.alive) return;
    if (p.invincible > 0) p.invincible--;
    p.jumpBuffer = Math.max(0, p.jumpBuffer - 1);
    p.animT += 0.06;
    if (p.grounded) {
      p.coyoteTime = p.coyoteMax;
      p.canDoubleJump = true;
    } else {
      p.coyoteTime = Math.max(0, p.coyoteTime - 1);
    }
    let moveX = 0;
    if (input.left()) moveX = -1;
    if (input.right()) moveX = 1;
    p.facing = moveX !== 0 ? moveX : p.facing;
    p.vx = moveX * p.speed;
    if (input.isPressed('Space') || input.isPressed('ArrowUp')) {
      p.jumpBuffer = p.jumpBufferMax;
    }
    if (p.jumpBuffer > 0) {
      if (p.coyoteTime > 0) {
        p.vy = p.jumpForce;
        p.grounded = false;
        p.coyoteTime = 0;
        p.jumpBuffer = 0;
        SB.Audio.jump();
      } else if (p.canDoubleJump && p.hasDoubleJump) {
        p.vy = p.doubleJumpForce;
        p.canDoubleJump = false;
        p.jumpBuffer = 0;
        SB.Audio.doubleJump();
      }
    }
    if (!input.jumpHeld() && p.vy < -3) {
      p.vy *= 0.85;
    }
    SB.Physics.applyGravity(p);
    SB.Physics.moveX(p, p.vx, level);
    SB.Physics.moveY(p, p.vy, level);
    if (p.grounded) p.vy = 0;
    if (p.hitCeil && p.vy < 0) {
      p.vy = 0;
    }
    for (const plat of platforms) {
      if (!plat.active) continue;
      const overlap = SB.Collision.aabb(p, plat);
      if (overlap && p.vy >= 0 && p.y + p.h - p.vy <= plat.y + 10) {
        p.y = plat.y - p.h;
        p.grounded = true;
        p.vy = 0;
        p.canDoubleJump = true;
        p.coyoteTime = p.coyoteMax;
      }
    }
    if (p.y > level.height * level.tsize + 64) {
      p.alive = false;
    }
  },
  takeDamage(p) {
    if (p.invincible > 0) return false;
    p.health--;
    p.invincible = 90;
    p.vy = -6;
    SB.Audio.hit();
    if (p.health <= 0) {
      p.alive = false;
    }
    return true;
  },
  draw(p, ctx, cam) {
    if (!p.alive) return;
    const sx = cam.screenX(p.x);
    const sy = cam.screenY(p.y);
    if (p.invincible > 0 && p.invincible % 6 < 3) return;
    const bodyColor = '#E53E3E';
    const skinColor = '#FFDAB9';
    const shoeColor = '#8B4513';
    const bobY = p.grounded ? Math.sin(p.animT * 8) * 1 : 0;
    const bodyY = sy + bobY;
    ctx.fillStyle = skinColor;
    ctx.fillRect(sx + 6, bodyY + 2, 12, 10);
    ctx.fillStyle = '#000';
    ctx.fillRect(sx + (p.facing > 0 ? 14 : 6), bodyY + 4, 3, 4);
    ctx.fillRect(sx + (p.facing > 0 ? 18 : 10), bodyY + 4, 3, 4);
    ctx.fillRect(sx + 8, bodyY + 8, 8, 2);
    ctx.fillStyle = bodyColor;
    ctx.fillRect(sx + 2, bodyY + 12, 20, 16);
    ctx.fillStyle = skinColor;
    ctx.fillRect(sx + (p.facing > 0 ? 18 : 0), bodyY + 14, 6, 8);
    ctx.fillRect(sx + (p.facing > 0 ? 0 : 18), bodyY + 14, 6, 8);
    ctx.fillStyle = shoeColor;
    const legOff = p.grounded ? Math.sin(p.animT * 8) * 2 : 0;
    ctx.fillRect(sx + 3, bodyY + 28 + legOff, 8, 10);
    ctx.fillRect(sx + 13, bodyY + 28 - legOff, 8, 10);
  },
  respawnPosition(p, checkpoint) {
    p.health = p.maxHealth;
    p.invincible = 120;
    p.vy = 0;
    p.vx = 0;
    p.alive = true;
    p.grounded = false;
    p.canDoubleJump = true;
    p.coyoteTime = 0;
    if (checkpoint) {
      p.x = checkpoint.x - 8;
      p.y = checkpoint.y - p.h - 8;
    }
  }
};
window.SB = SB;
