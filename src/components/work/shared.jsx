import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowUpRight, Code, Plus } from "lucide-react";

/** Live media query, so a layout can change when the window does. */
export function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", notify);
      return () => m.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
  );
}

export const REDUCE = "(prefers-reduced-motion: reduce)";

/**
 * The moving preview. Nothing but the poster is fetched until it first plays,
 * and only what is being looked at plays. Reduced motion keeps the poster.
 */
export function Clip({ project, playing, className = "" }) {
  const ref = useRef(null);
  const reduce = useMedia(REDUCE);

  useEffect(() => {
    const v = ref.current;
    if (playing && !reduce) v.play().catch(() => {}); // a phone saving power says no
    else v.pause();
  }, [playing, reduce]);

  return (
    <video
      ref={ref}
      src={`/work/${project.clip}.mp4`}
      poster={`/work/${project.clip}.webp`}
      width="1600"
      height="1000"
      preload="none"
      muted
      loop
      playsInline
      aria-label={`Preview of ${project.title}`}
      className={`block aspect-[16/10] w-full object-cover ${project.light ? "brightness-[.62]" : ""} ${className}`}
    />
  );
}

/** "Junction 2026" already says the year. */
export const meta = ({ context, year }) => (context.includes(year) ? context : `${context} · ${year}`);

export function Links({ project }) {
  const { title, live, repo } = project;
  const link =
    "inline-flex items-center gap-1.5 py-1 font-body text-sm transition-colors duration-200";
  if (!live && !repo) return <span className="py-1 font-body text-sm text-faint">Demo on request</span>;
  return (
    <>
      {live && (
        <a href={live} target="_blank" rel="noreferrer" aria-label={`Open ${title}`} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-body text-sm font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5">
          Open
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </a>
      )}
      {repo && (
        <a href={repo} target="_blank" rel="noreferrer" aria-label={`${title} source code`} className={`${link} text-muted hover:text-foreground`}>
          <Code className="h-4 w-4" strokeWidth={2} />
          Code
        </a>
      )}
    </>
  );
}

/** Title on the left, the story on the right; stacked on a phone. */
export function Caption({ project, onMore }) {
  return (
    <div className="grid gap-x-10 gap-y-3 md:grid-cols-[2fr_3fr]">
      <div>
        <h3 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 font-body text-sm text-faint">
          {meta(project)}
        </p>
      </div>
      <div>
        <p className="max-w-[58ch] font-body text-sm leading-relaxed text-muted sm:text-base">
          {project.blurb}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5">
          <Links project={project} />
          <button type="button" aria-haspopup="dialog" onClick={onMore} className="inline-flex cursor-pointer items-center gap-1.5 py-1 font-body text-sm text-foreground transition-colors duration-200 hover:text-accent">
            <Plus className="h-4 w-4" strokeWidth={2} />
            More about it
          </button>
          <span className="font-body text-sm text-faint">{project.tags.join(", ")}</span>
        </div>
      </div>
    </div>
  );
}
