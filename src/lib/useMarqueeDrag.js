import { useEffect, useRef } from "react";

const FRICTION_MS = 450; // higher = the throw glides longer
const MAX_SPEED = 4; // px per ms

// Lets visitors grab a CSS marquee row and throw it left or right. The CSS
// animation stays in charge: we only move its currentTime, so the loop has no
// end in either direction. playbackRate (not pause/play) stops it meanwhile,
// because pause() would permanently override the CSS hover pause.
// `direction` is the sign of the row's own travel: -1 = left, 1 = right.
export default function useMarqueeDrag(direction) {
  const ref = useRef(null);

  useEffect(() => {
    const track = ref.current;
    const frame = track?.parentElement;
    if (!frame?.setPointerCapture || !track.getAnimations) return undefined;

    let pointer = null;
    let lastX = 0;
    let lastT = 0;
    let speed = 0;
    let raf = 0;
    const animation = () => track.getAnimations()[0];

    const move = (dx) => {
      const anim = animation();
      if (!anim) return;
      const { duration } = anim.effect.getComputedTiming();
      const step = ((dx * direction) / (track.offsetWidth / 2)) * duration;
      anim.currentTime = (((anim.currentTime + step) % duration) + duration) % duration;
    };
    const setRate = (rate) => {
      const anim = animation();
      if (anim) anim.playbackRate = rate;
    };

    const down = (e) => {
      // No animation (reduced motion): the list is static, nothing to drag.
      if (pointer !== null || e.button !== 0 || !animation()) return;
      cancelAnimationFrame(raf);
      pointer = e.pointerId;
      lastX = e.clientX;
      lastT = e.timeStamp;
      speed = 0;
      setRate(0);
      frame.setPointerCapture(pointer);
      frame.dataset.dragging = "";
    };
    const drag = (e) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - lastX;
      const dt = Math.max(1, e.timeStamp - lastT);
      speed = 0.6 * (dx / dt) + 0.4 * speed;
      lastX = e.clientX;
      lastT = e.timeStamp;
      move(dx);
    };
    const up = (e) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      delete frame.dataset.dragging;
      // Held still before letting go: no throw.
      if (e.type !== "pointerup" || e.timeStamp - lastT > 80) speed = 0;
      speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed));
      let prev = performance.now();
      const glide = (now) => {
        const dt = Math.min(50, Math.max(0, now - prev));
        prev = now;
        if (Math.abs(speed) < 0.03) {
          setRate(1);
          return;
        }
        move(speed * dt);
        speed *= Math.exp(-dt / FRICTION_MS);
        raf = requestAnimationFrame(glide);
      };
      raf = requestAnimationFrame(glide);
    };

    const events = { pointerdown: down, pointermove: drag, pointerup: up, pointercancel: up, lostpointercapture: up };
    Object.entries(events).forEach(([name, fn]) => frame.addEventListener(name, fn));
    return () => {
      cancelAnimationFrame(raf);
      setRate(1);
      Object.entries(events).forEach(([name, fn]) => frame.removeEventListener(name, fn));
    };
  }, [direction]);

  return ref;
}
