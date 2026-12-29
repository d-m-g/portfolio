import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Details from "./work/Details.jsx";
import Mosaic from "./work/Mosaic.jsx";
import { Caption, meta, REDUCE, useMedia } from "./work/shared.jsx";
import { earlier, projects } from "../data/projects.js";

function Earlier() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h3 className="mb-6 font-heading text-2xl font-extrabold tracking-tight text-foreground">Also built</h3>
      <ul className="border-t border-border">
        {earlier.map((p) => {
          const Tag = p.live ? "a" : "div";
          return (
            <Reveal as="li" key={p.title} className="border-b border-border">
              <Tag
                {...(p.live && { href: p.live, target: "_blank", rel: "noreferrer" })}
                className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline"
              >
                <span className="font-heading text-lg font-bold text-foreground">
                  {p.title}
                  {p.live && <ArrowUpRight className="ml-1 inline h-4 w-4 text-faint transition-colors duration-200 group-hover:text-accent" strokeWidth={2} />}
                </span>
                <span className="font-body text-sm leading-relaxed text-muted">{p.blurb}</span>
                <span className="font-body text-sm text-faint">{meta(p)}</span>
              </Tag>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

/** The heading, the mosaic, what the open project is in short, and the popup with the rest. */
function Work() {
  const [open, setOpen] = useState(0);
  const [more, setMore] = useState(false);
  const [near, setNear] = useState(false);
  const reduce = useMedia(REDUCE);
  const project = projects[open];
  return (
    <motion.div onViewportEnter={() => setNear(true)} onViewportLeave={() => setNear(false)} className="py-24 sm:py-32">
      <SectionHeading eyebrow="Selected work" title="Things I've built" className="mx-auto mb-10 max-w-6xl px-6" />
      <Mosaic open={open} setOpen={setOpen} onMore={() => setMore(true)} lifted={more} near={near && !more} />
      <div id="work-panel" role="tabpanel" aria-labelledby={`work-${project.clip}`} className="mx-auto mt-8 min-h-64 max-w-5xl px-6 md:min-h-40">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.clip}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Caption project={project} onMore={() => setMore(true)} />
          </motion.div>
        </AnimatePresence>
      </div>
      {more && <Details open={open} setOpen={setOpen} onClose={() => setMore(false)} />}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="work-calm">
      <Work />
      <Earlier />
    </section>
  );
}
