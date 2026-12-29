import { useEffect, useLayoutEffect, useRef } from "react";
import { projects } from "../../data/projects.js";
import { REDUCE, useMedia } from "./shared.jsx";

/**
 * Pointing, clicking and arrow keys for a set of previews of which one is open.
 * Give `row` and `rowProps` to what holds them and `tab(i)` to each.
 */
export function useTabs({ open, setOpen, onMore, down = () => 1 }) {
  const row = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const rowProps = {
    role: "tablist",
    "aria-label": "Projects",
    onPointerLeave: () => clearTimeout(timer.current),
    onKeyDown: (e) => {
      const n = projects.length;
      const to = { ArrowRight: open + 1, ArrowLeft: open - 1, ArrowDown: open + down(), ArrowUp: open - down(), Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const i = (to + n) % n;
      setOpen(i);
      row.current.children[i].focus({ preventScroll: true });
    },
  };

  const tab = (i) => ({
    type: "button",
    role: "tab",
    id: `work-${projects[i].clip}`,
    "aria-selected": i === open,
    "aria-controls": "work-panel",
    tabIndex: i === open ? 0 : -1,
    "data-cover": projects[i].clip,
    // A short wait, so crossing the row doesn't fling everything open.
    onPointerEnter: (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(i), 90);
    },
    // A finger can't point first, so its first tap only opens the preview.
    onClick: (e) => {
      clearTimeout(timer.current);
      setOpen(i);
      if (i === open || e.nativeEvent.pointerType !== "touch") onMore();
    },
  });

  return { row, rowProps, tab };
}

/** One step of a spring that never bounces, however long the step is. */
function spring(k, goal, speed, dt) {
  const away = k.x - goal;
  const push = (k.v + speed * away) * dt;
  const fade = Math.exp(-speed * dt);
  k.x = goal + (away + push) * fade;
  k.v = (k.v - speed * push) * fade;
  return Math.abs(k.x - goal) > 2e-4 || Math.abs(k.v) > 2e-3;
}

/**
 * How open each preview is, from 0 to 1. The springs share one speed, so the
 * amounts always add up to 1 and the whole keeps its size while it moves.
 * `draw(row, amounts)` may only touch transforms, clips and opacity: the page
 * is never laid out again.
 */
export function useSprings(row, open, draw) {
  const reduce = useMedia(REDUCE);
  const springs = useRef(null);
  useLayoutEffect(() => {
    const s = (springs.current ??= projects.map((_, i) => ({ x: +(i === open), v: 0 })));
    const paint = () => draw(row.current, s.map((k) => k.x));
    let last = performance.now();
    let id = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const moving = s.map((k, i) => spring(k, +(i === open), 8.5, dt)).some(Boolean);
      if (moving && !reduce) id = requestAnimationFrame(tick);
      else s.forEach((k, i) => Object.assign(k, { x: +(i === open), v: 0 }));
      paint();
    };
    tick(last);
    const size = new ResizeObserver(paint);
    size.observe(row.current);
    return () => {
      cancelAnimationFrame(id);
      size.disconnect();
    };
  }, [row, open, draw, reduce]);
}
