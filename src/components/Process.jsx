import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionHeading from "./SectionHeading.jsx";

const LINE_MS = 1800; // time for the line to draw from step 1 to step 3

// Three steps joined by a "signal line". When the timeline scrolls into view
// the line draws itself, each number lights up as the line reaches it, then a
// small pulse keeps travelling along the line.
export default function Process({ index }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  // Once the entrance has played, drop the staggered delays so hover reacts instantly.
  const [settled, setSettled] = useState(false);
  const steps = t.process.steps;

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setOn(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return undefined;
    const id = setTimeout(() => setSettled(true), LINE_MS + 1400);
    return () => clearTimeout(id);
  }, [on]);

  // Moment the line reaches each marker (start, middle, end of the line).
  const reachDelay = (i) => (steps.length > 1 ? (i / (steps.length - 1)) * LINE_MS : 0);

  return (
    <section id="process" aria-labelledby="process-title" className="relative isolate overflow-hidden border-y border-navy-100 bg-bone py-24 sm:py-32">
      {/* Texture: ink grid, film grain and two slow-drifting brand-colour blobs. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-ink bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,black,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 animate-aurora rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 animate-aurora-alt rounded-full bg-signal/15 blur-3xl" />
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 -z-10 !opacity-[0.12]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="process-title"
          index={index}
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Track (faint) + drawn line + travelling pulse. On desktop it runs
              from the centre of column 1 to the centre of column 3, where the
              markers sit (column width = (100% - 2 gaps of 2rem) / 3). */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[calc(1.4rem-1px)] top-6 w-0.5 md:bottom-auto md:left-[calc(16.667%-0.667rem)] md:right-[calc(16.667%-0.667rem)] md:top-[calc(1.4rem-1px)] md:h-0.5 md:w-auto"
          >
            <span className="absolute inset-0 bg-navy-200/70" />
            <span
              className={`absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent-light to-signal ease-out md:origin-left md:bg-gradient-to-r ${
                on ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"
              }`}
              style={{ transitionProperty: "transform", transitionDuration: `${LINE_MS}ms` }}
            />
            {on && (
              <>
                <span
                  className="absolute -left-[3px] h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_4px_rgba(91,75,255,0.55)] md:hidden"
                  style={{ animation: `process-travel-y 3.2s ease-in-out ${LINE_MS}ms infinite both` }}
                />
                <span
                  className="absolute -top-[3px] hidden h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_4px_rgba(91,75,255,0.55)] md:block"
                  style={{ animation: `process-travel-x 3.2s ease-in-out ${LINE_MS}ms infinite both` }}
                />
              </>
            )}
          </span>

          {steps.map((step, i) => {
            const reach = reachDelay(i);
            const delay = `${reach}ms`;
            return (
              <li key={step.title} className="group relative pl-16 md:pl-0">
                {/* Marker: elastic pop when the line reaches it. */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 z-10 flex h-11 w-11 md:relative md:mx-auto ${on ? "" : "process-pending"}`}
                  style={on ? { animation: `marker-pop 0.9s cubic-bezier(0.34,1.56,0.64,1) ${delay} both` } : undefined}
                >
                  {on && (
                    <span
                      className="absolute inset-0 rounded-full bg-accent/40 opacity-0"
                      style={{ animation: `ping 1.2s cubic-bezier(0,0,0.2,1) ${reach + 250}ms 2` }}
                    />
                  )}
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border font-mono text-sm font-medium transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] ${
                      on
                        ? "scale-110 border-accent bg-accent text-white shadow-[0_0_0_6px_#f3f1ea,0_10px_24px_-6px_rgba(91,75,255,0.7)]"
                        : "scale-90 border-accent/30 bg-bone text-accent-dark shadow-[0_0_0_6px_#f3f1ea]"
                    }`}
                    style={{ transitionDelay: on && !settled ? delay : "0ms" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>

                {/* Card: bounces up into place just after its marker lights up. */}
                <div
                  data-spotlight
                  className={`spotlight on-dark relative overflow-hidden rounded-3xl border border-white/10 bg-navy-900 p-6 shadow-card transition-[box-shadow,border-color,transform] duration-300 group-hover:-translate-y-1.5 group-hover:border-accent/50 group-hover:shadow-glow md:mt-7 md:text-center ${
                    on ? "" : "process-pending"
                  }`}
                  style={on && !settled ? { animation: `bounce-in 1s cubic-bezier(0.34,1.56,0.64,1) ${reach + 120}ms both` } : undefined}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-grid bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow opacity-70" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-6 select-none font-heading text-[6.5rem] font-bold leading-none text-white/[0.05]"
                  >
                    {i + 1}
                  </span>
                  <p className="relative inline-flex items-center rounded-full bg-accent/20 px-3 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-accent-soft">
                    {step.duration}
                  </p>
                  <h3 className="relative mt-3 text-xl font-semibold tracking-tight text-white">{step.title}</h3>
                  <p className="relative mt-3 max-w-sm text-[0.95rem] leading-relaxed text-navy-300 md:mx-auto">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
