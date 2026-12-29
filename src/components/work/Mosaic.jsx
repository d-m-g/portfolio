import { projects } from "../../data/projects.js";
import { Clip } from "./shared.jsx";
import { useSprings, useTabs } from "./shelf.js";

const GAP = 6;
const columns = (width) => (width < 640 ? 2 : 4);

function draw(grid, amounts) {
  const width = grid.clientWidth;
  const across = columns(width);
  const down = projects.length / across;
  const wide = width * (across === 2 ? 0.66 : 0.55); // the open one
  const slim = (width - wide) / (across - 1);
  const high = wide / 1.6;
  const low = slim / 1.6;
  grid.style.height = `${high + low * (down - 1)}px`;

  // How open each column and row is. Their sizes always add up to the same, so what you point at stays under the pointer.
  const size = (count, of, big, small) => {
    let edge = 0;
    return Array.from({ length: count }, (_, k) => {
      const a = amounts.reduce((sum, b, i) => sum + (of(i) === k ? b : 0), 0);
      const at = edge;
      edge += small + (big - small) * a;
      return [at, edge - at];
    });
  };
  const cols = size(across, (i) => i % across, wide, slim);
  const rows = size(down, (i) => Math.floor(i / across), high, low);

  amounts.forEach((a, i) => {
    const [x, w] = cols[i % across];
    const [y, h] = rows[Math.floor(i / across)];
    const tile = grid.children[i];
    const [frame, title] = tile.children;
    // The preview is always as big as the open one, only scaled to fill its tile and cut to it.
    const scale = Math.max(w / wide, h / high);
    frame.style.width = `${wide}px`;
    frame.style.transform = `translate3d(${x + w / 2 - wide / 2}px, ${y + h / 2 - high / 2}px, 0) scale(${scale})`;
    const cut = (all, seen) => ((all - (seen - GAP) / scale) / 2).toFixed(2);
    frame.style.clipPath = `inset(${cut(high, h)}px ${cut(wide, w)}px round ${8 / scale}px)`;
    frame.firstElementChild.style.opacity = 0.42 + 0.58 * a;
    title.style.transform = `translate3d(${x}px, ${y + h}px, 0) translateY(-100%)`;
    title.style.width = `${w}px`;
    const [fade, name] = title.children;
    fade.style.opacity = 1 - 0.15 * a; // the open preview shows through behind its name
    fade.style.maxHeight = `${h}px`; // a long name must not darken the tile above
    name.style.width = `${slim}px`; // or its lines would break anew on the way
  });
}

/** Everything at once. The tile you point at grows, and the rows and columns around it give way. */
export default function Mosaic({ open, setOpen, onMore, lifted, near }) {
  const { row, rowProps, tab } = useTabs({ open, setOpen, onMore, down: () => columns(row.current.clientWidth) });
  useSprings(row, open, draw);

  return (
    <div className="overflow-x-clip px-6">
      <div ref={row} {...rowProps} className="relative mx-auto max-w-[min(84rem,136svh)]">
        {projects.map((p, i) => {
          const { "data-cover": cover, ...props } = tab(i);
          return (
            <button key={p.clip} {...props} className={`group absolute left-0 top-0 h-0 w-0 cursor-pointer text-left outline-none ${lifted && i === open ? "invisible" : ""}`}>
              <span data-cover={cover} className="absolute left-0 top-0 block bg-ink">
                <Clip project={p} playing={near && i === open} />
                <span className="absolute inset-0 bg-accent opacity-0 group-focus-visible:opacity-20" />
              </span>
              <span className="pointer-events-none absolute left-0 top-0 block pt-10 font-heading text-sm font-bold leading-tight text-foreground transition-colors duration-300 group-hover:text-accent-soft sm:pt-14 sm:text-lg">
                <span className="absolute inset-x-0 bottom-0 h-full bg-linear-to-t from-ink from-25% to-transparent" />
                <span className="relative block p-3 sm:p-4">{p.title}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
