# Skybound Adventure: Game Design Document

## Overview

A classic 2D side-scrolling platformer built as a single-page web application using HTML5 Canvas and vanilla JavaScript. No external dependencies, engines, or frameworks.

## Core Mechanics

### Player Physics
- **Gravity**: 0.55 px/frame²
- **Max fall speed**: 14 px/frame
- **Move speed**: 4.5 px/frame
- **Jump velocity**: -10 px/frame (single jump reaches ~95px height)
- **Double jump velocity**: -8.5 px/frame (total ~155px)
- **Jump buffer**: 8 frames — press jump slightly before landing to buffer
- **Coyote time**: 6 frames — can jump slightly after walking off an edge
- **Variable jump height**: releasing jump early cuts velocity by 15%/frame

### Collision System
- AABB (Axis-Aligned Bounding Box) for all entity collisions
- Tile-based collision for world geometry — resolves collisions in X then Y with sub-tile stepping (4px increments)
- Solid tiles: ground (1), stone platform (2), brick (3)

### Camera
- Smooth follow camera with 0.1 interpolation factor
- Clamped to level boundaries
- Parallax background with 2 layers (mountains at 0.15x, hills at 0.3x scroll rate)

## Entities

### Player
- 24x40px hitbox
- 3 health points with 90 frames (1.5s) invincibility after damage
- Respawns at last activated checkpoint on death
- Procedurally drawn with body, skin, shoes, and eye animation

### Ground Enemy
- 32x32px, patrols between min/max x boundaries
- Edge detection — reverses at platform edges
- Edge/wall detection using tile collision lookahead
- Stomping: player must be falling (vy > 0) and land on top half

### Flying Enemy
- 28x24px, sinusoidal vertical movement
- Wing animation on beat
- Stompable from above like ground enemies

### Boss (Volcano Guardian)
- 64x64px, 5 HP
- Patrols within arena bounds
- Bounces when landing (vy = -6)
- Stomping requires 5 hits to defeat
- Invincibility frames between stomps (60 frames)
- Visual health bar after first hit

### Moving Platforms
- Horizontal sine-wave oscillation
- Player lands on top when y - vy + h <= platform.y + 6
- Resets double jump on landing

### Collectibles
- Coins: 16x24px, +10 points, golden oval with highlight, scale oscillation bob
- Crystals: 20x28px, +50 points, glowing cyan diamond, shadow blur effect
- Hidden items (future): +100 points, revealed on proximity

## Audio System

All sounds synthesized via Web Audio API oscillators and noise:

| Sound | Technique |
|-------|-----------|
| Jump | Two-tone square wave (400→600Hz, 120ms) |
| Double jump | Three ascending square tones |
| Coin | Two-tone chime (988→1319Hz) |
| Crystal | Three-tone triangle arpeggio |
| Hit | Noise burst + low sawtooth |
| Stomp | Falling two-tone square |
| Level complete | Four-tone ascending triangle |
| Victory | Seven-note fanfare |

## Level Design

### Level 1 — Grasslands
- **Theme**: Bright sky, green hills, mountain backdrop
- **Ground**: rows 8-11 solid, 6 two-tile gaps
- **Length**: 120 tiles (5760px)
- **Features**: Tutorial section, basic enemies, coins on platforms, introduction to checkpoints
- **Platforms**: 16 stone platforms at rows 5-8, 6 brick blocks at row 4-5
- **Enemies**: 6 ground enemies
- **Collectibles**: 43 coins, 2 crystals
- **Goal**: Reach the star marker at x=115

### Level 2 — Cave System
- **Theme**: Dark blue/purple cave colors
- **Ground**: rows 9-11 solid, 10 two-tile gaps
- **Platforms**: 20 stone platforms at rows 5-7
- **Moving platforms**: 4 horizontal oscillating platforms
- **Enemies**: 6 ground enemies, 4 flying enemies
- **Collectibles**: 36 coins, 3 crystals
- **Goal**: Reach the star marker at x=115

### Level 3 — Volcano Fortress
- **Theme**: Deep red/black volcanic rock
- **Ground**: rows 9-11 solid, 9 two-tile gaps
- **Platforms**: 18 stone platforms at rows 5-7
- **Moving platforms**: 3 horizontal oscillating platforms
- **Enemies**: 6 ground enemies, 3 flying enemies
- **Boss**: Volcano Guardian at x=105 area (5 HP)
- **Collectibles**: 32 coins, 2 crystals
- **Goal**: Defeat the boss to win

## Scoring

| Action | Points |
|--------|--------|
| Coin | 10 |
| Crystal | 50 |
| Enemy stomp | 20 |
| Level completion | 500 |
| Boss defeat | 200 |

## UI States

1. **Main Menu**: Title screen with start button, high score display, controls reference
2. **Playing**: Active gameplay with HUD (hearts, score, coin count, level name)
3. **Paused**: Overlay with resume/restart/menu options
4. **Game Over**: Final score display, retry/menu options
5. **Level Complete**: Score summary, next level prompt
6. **Victory**: Final score with high score, play again option

## Save System

Uses localStorage with key `skybound_save`:
- High score (persistent)
- Completed levels tracking
- Settings (SFX/music toggle — future)

## Performance Targets

- 60 FPS on modern browsers
- Efficient collision with spatial partitioning via stepped movement
- No memory leaks — particle system self-cleans
- Canvas renders at native 960x540 resolution

## Known Limitations

- No mobile touch controls (keyboard only)
- No background music (only SFX via Web Audio)
- Procedural graphics are simple geometric shapes (not sprite-based)
- Level editing requires modifying source code
