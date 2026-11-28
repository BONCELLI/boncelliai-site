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
    const id = setTimeout(() => setSettled(true), LINE_MS + 700);
    return () => clearTimeout(id);
  }, [on]);

  // Moment the line reaches each marker (start, middle, end of the line).
  const reachDelay = (i) => (steps.length > 1 ? (i / (steps.length - 1)) * LINE_MS : 0);

  return (
    <section id="process" aria-labelledby="process-title" className="border-y border-navy-100 bg-bone py-24 sm:py-32">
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
              from the centre of marker 1 to the centre of marker 3
              (column 3 starts at 66.67% + 2/3 of the 2rem gap). */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[calc(1.4rem-1px)] top-6 w-0.5 md:bottom-auto md:right-[calc(33.333%-2.733rem)] md:top-[calc(1.4rem-1px)] md:h-0.5 md:w-auto"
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
            const delay = `${reachDelay(i)}ms`;
            return (
              <li key={step.title} data-reveal style={{ "--reveal-delay": `${i * 120}ms` }} className="group relative pl-16 md:pl-0">
                <span aria-hidden="true" className="absolute left-0 top-0 flex h-11 w-11 md:relative">
                  {/* Ripple when the line arrives. */}
                  {on && (
                    <span
                      className="absolute inset-0 rounded-full bg-accent/40 opacity-0"
                      style={{ animation: `ping 1.2s cubic-bezier(0,0,0.2,1) ${delay} 2` }}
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
                <p
                  className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors duration-500 md:mt-8 ${
                    on ? "bg-accent/15 text-accent-dark" : "bg-accent/5 text-navy-400"
                  }`}
                  style={{ transitionDelay: on && !settled ? delay : "0ms" }}
                >
                  {step.duration}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-navy-900">{step.title}</h3>
                <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-navy-500">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
