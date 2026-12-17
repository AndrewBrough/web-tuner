/** Fraction of speed kept per millisecond while gliding. */
const FRICTION = 0.995;
/** Flicks slower than this (px/ms) don't glide; glides stop below it. */
const MIN_SPEED = 0.05;

/**
 * Momentum after a flick: keeps moving by a decaying velocity (px/ms)
 * each frame. Returns a function that stops the glide.
 */
export function startGlide(velocity: number, moveBy: (px: number) => void) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion || Math.abs(velocity) < MIN_SPEED) return () => {};

  let speed = velocity;
  let last = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const elapsed = now - last;
    last = now;
    speed *= FRICTION ** elapsed;
    if (Math.abs(speed) < MIN_SPEED) return;
    moveBy(speed * elapsed);
    frame = requestAnimationFrame(step);
  });

  return () => cancelAnimationFrame(frame);
}
