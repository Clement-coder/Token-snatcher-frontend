import * as Phaser from 'phaser';

/**
 * Plays a smooth pop-in spawn animation on a container.
 * Scales from 0→1 with a slight overshoot and fades alpha 0→1.
 * Uses Phaser's built-in tween system (GPU-composited, no layout cost).
 */
export function playSpawnAnimation(
  scene: Phaser.Scene,
  target: Phaser.GameObjects.Container,
): void {
  target.setScale(0);
  target.setAlpha(0);

  scene.tweens.add({
    targets: target,
    scale: { from: 0, to: 1 },
    alpha: { from: 0, to: 1 },
    duration: 220,
    ease: 'Back.Out',   // built-in easing — overshoot gives a satisfying "pop"
    onComplete: () => target.setAlpha(1), // ensure full opacity after tween
  });
}
