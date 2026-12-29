import { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { projects } from "../../data/projects.js";
import { Clip, Links, meta, REDUCE, useMedia } from "./shared.jsx";

const source = (clip) => document.querySelector(`[data-cover="${clip}"]`);

/** The preview flies from the shelf into the popup, or `back`. The rest fades in around it. */
function fly(dialog, clip, back) {
  const timing = back
    ? { duration: 420, easing: "cubic-bezier(.3,0,.1,1)", fill: "both" }
    : { duration: 650, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" };
  const run = (el, away, more) => {
    const here = Object.fromEntries(Object.keys(away).map((k) => [k, { opacity: 1, transform: "none", clipPath: "inset(0px 0px round 12px)" }[k]]));
    return el.animate(back ? [here, away] : [away, here], { ...timing, ...more });
  };

  const media = dialog.querySelector("[data-media]");
  media.getAnimations().forEach((a) => a.cancel());
  const to = media.getBoundingClientRect();
  const el = source(clip);
  const from = el.getBoundingClientRect();
  const scale = from.height / to.height;
  const x = from.left + from.width / 2 - to.left - to.width / 2;
  const y = from.top + from.height / 2 - to.top - to.height / 2;
  // Mosaic scales and cuts its previews; the cut is in the preview's own pixels, so bring it to ours.
  const [top, side] = (el.style.clipPath.match(/[\d.]+(?=px)/g) ?? [0, 0]).map((v) => (v * to.width) / (el.offsetWidth || to.width));
  const cut = Math.max(0, (to.width - from.width / scale) / 2) + side;

  dialog.querySelectorAll("[data-fade]").forEach((f) => run(f, { opacity: 0 }));
  dialog.querySelectorAll("[data-rise]").forEach((r, i) =>
    run(r, { opacity: 0, transform: "translateY(18px)" }, back ? { duration: 180 } : { delay: 120 + i * 50 }),
  );
  return run(media, { transform: `translate(${x}px, ${y}px) scale(${scale})`, clipPath: `inset(${top}px ${cut}px round 12px)` });
}

const round =
  "grid h-10 w-10 cursor-pointer place-items-center rounded-full! border border-border text-muted transition-colors duration-200 hover:border-faint hover:text-foreground";

/** More about one project. Arrow keys go to the next one, and the shelf behind follows. */
export default function Details({ open, setOpen, onClose }) {
  const ref = useRef(null);
  const leaving = useRef(false);
  const moved = useRef(false);
  const reduce = useMedia(REDUCE);
  const project = projects[open];

  useLayoutEffect(() => {
    const dialog = ref.current;
    const page = document.documentElement;
    const bar = innerWidth - page.clientWidth; // the room of the scrollbar that is about to go
    dialog.showModal();
    dialog.querySelector("[data-close]").focus();
    page.style.overflow = "hidden";
    page.style.paddingRight = `${bar}px`;

    // Go on from the very picture that was playing on the shelf.
    const was = source(project.clip).querySelector("video");
    const video = dialog.querySelector("video");
    if (was.readyState >= 2) {
      const still = Object.assign(document.createElement("canvas"), { width: 1600, height: 1000 });
      still.getContext("2d").drawImage(was, 0, 0, 1600, 1000);
      video.poster = still.toDataURL("image/jpeg", 0.85);
      video.addEventListener("loadedmetadata", () => (video.currentTime = was.currentTime), { once: true });
    }
    if (!reduce) fly(dialog, project.clip, false);
    return () => {
      page.style.overflow = page.style.paddingRight = "";
      dialog.close();
    };
    // Only when it opens: going to another project doesn't open it again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (by) => {
    if (leaving.current) return;
    moved.current = true;
    setOpen((open + by + projects.length) % projects.length);
    ref.current.scrollTo({ top: 0 });
  };
  const close = () => {
    if (leaving.current) return;
    leaving.current = true;
    if (reduce) return onClose();
    const was = source(project.clip).querySelector("video");
    const now = ref.current.querySelector("video").currentTime;
    if (was.readyState && now) was.currentTime = now;
    fly(ref.current, project.clip, true).finished.then(onClose, onClose);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="details-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => !ref.current?.open && onClose()} // a browser may insist on a second Escape
      onKeyDown={(e) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (by) go(by);
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overflow-x-hidden overscroll-contain bg-transparent text-foreground backdrop:bg-transparent"
    >
      <div data-fade className="fixed inset-0 bg-ink/85" />
      <div onClick={(e) => e.target === e.currentTarget && close()} className="relative flex min-h-full items-start justify-center sm:px-6 sm:py-[6svh]">
        <article className="relative min-h-dvh w-full max-w-6xl p-5 sm:min-h-0 sm:p-8">
          <div data-fade className="absolute inset-0 border-border bg-surface sm:rounded-2xl sm:border" />

          <div data-fade className="relative mb-5 flex items-center gap-2">
            <p className="mr-auto font-body text-sm tabular-nums text-faint" aria-live="polite">
              {open + 1} of {projects.length}
            </p>
            <button type="button" aria-label="Previous project" onClick={() => go(-1)} className={round}>
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next project" onClick={() => go(1)} className={round}>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Close" data-close onClick={close} className={`${round} ml-2`}>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div key={project.clip} className={`relative grid gap-x-10 gap-y-7 lg:min-h-[31rem] lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[auto_1fr] ${moved.current ? "work-in" : ""}`}>
            <div data-media className="relative z-10 self-start overflow-hidden rounded-xl">
              <Clip project={project} playing />
            </div>

            <div className="lg:row-span-2">
              <div data-rise>
                <h3 id="details-title" className="font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 font-body text-sm text-faint">{meta(project)}</p>
              </div>
              <p data-rise className="mt-5 font-body text-base leading-relaxed text-foreground">
                {project.blurb}
              </p>
              <div data-rise className="mt-6">
                <h4 className="font-heading text-base font-bold text-foreground">How it works</h4>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-muted sm:text-base">{project.how}</p>
              </div>
              <div data-rise className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <Links project={project} />
                <span className="font-body text-sm text-faint">{project.tags.join(", ")}</span>
              </div>
            </div>

            <dl data-rise className="lg:-mt-3">
              {project.facts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-border py-2.5 last:border-0">
                  <dt className="font-body text-sm text-muted">{label}</dt>
                  <dd className="text-right font-heading text-base font-bold text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </dialog>
  );
}
