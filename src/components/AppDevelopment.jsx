import { useState } from "react";
import { ArrowRight, Building2, Check, Rocket, UserRound } from "lucide-react";
import { AppWindow, Smartphone, LayoutDashboard, BrainCircuit, ShoppingBag, Server } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { requestPrefill } from "../lib/prefill.js";
import SectionHeading from "./SectionHeading.jsx";

// Index of "Création d'application" / "App development" in contactExtra.topics.
export const APP_TOPIC_INDEX = 4;

const AUDIENCE_ICONS = [Building2, UserRound, Rocket];
const KIND_ICONS = [AppWindow, Smartphone, LayoutDashboard, BrainCircuit, ShoppingBag, Server];

function prefillFor(t, title) {
  return () => requestPrefill({ topicIndex: APP_TOPIC_INDEX, message: t.apps.steps.prefill.replace("{title}", title) });
}

// Short app-development summary shown on the Solutions page, linking to the
// full Applications page and to the "Custom app" package.
export function AppTeaser({ index }) {
  const { t, path } = useLanguage();
  const s = t.apps.teaser;

  return (
    <section id="apps" aria-labelledby="apps-teaser-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="on-dark relative isolate grid gap-10 overflow-hidden rounded-[2rem] bg-navy-900 p-7 shadow-glow sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_90%_at_0%_0%,black,transparent)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
              {index && <span className="mr-2 text-navy-300">{index}</span>}
              {s.eyebrow}
            </p>
            <h2 id="apps-teaser-title" className="mt-4 text-section font-semibold text-white">
              {s.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-200">{s.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={path("apps")} className="btn-primary group">
                {s.cta}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={path("offers", "#offers")}
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/50"
              >
                {s.secondary}
              </a>
            </div>
          </div>
          <ul className="grid gap-3">
            {s.points.map((point, i) => {
              const Icon = KIND_ICONS[[0, 1, 3][i]];
              return (
                <li key={point} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-navy-100">
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                    <Icon size={18} />
                  </span>
                  {point}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Who the app service is for: businesses, individuals, any kind of project.
export function AppAudiences({ index }) {
  const { t, path } = useLanguage();
  const a = t.apps.audiences;
  // All cards start white; the clicked one turns dark and lifts (like Offers).
  const [selected, setSelected] = useState(null);

  return (
    <section id="audiences" aria-labelledby="audiences-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="audiences-title" index={index} eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

        <ul className="mt-16 grid gap-5 lg:grid-cols-3">
          {a.items.map((item, i) => {
            const Icon = AUDIENCE_ICONS[i];
            const featured = i === selected;
            return (
              // data-reveal stays on this wrapper with a fixed className: the
              // scroll observer adds .is-visible to it, which a re-render of a
              // dynamic className would remove (the card would vanish).
              <li key={item.title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` }} className="flex">
              <div
                data-spotlight
                aria-current={featured ? "true" : undefined}
                onClick={() => setSelected(i)}
                onFocusCapture={() => setSelected(i)}
                className={`spotlight group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border p-7 transition-[box-shadow,border-color,background-color,color,transform] duration-500 ease-out sm:p-9 ${
                  featured
                    ? "on-dark z-10 -translate-y-2 scale-[1.02] border-navy-800 bg-navy-900 text-white shadow-glow"
                    : "border-navy-100 bg-white shadow-card hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-grid bg-[size:40px_40px] transition-opacity duration-500 [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,black,transparent)] ${
                    featured ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-hero-glow transition-opacity duration-500 ${featured ? "opacity-100" : "opacity-0"}`}
                />
                <div className="relative flex items-start justify-between">
                  <span
                    aria-hidden="true"
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                      featured ? "bg-accent text-white" : "bg-navy-900 text-accent-soft group-hover:bg-accent group-hover:text-white"
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <span aria-hidden="true" className={`font-mono text-xs ${featured ? "text-navy-300" : "text-navy-400"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className={`relative mt-8 text-2xl font-semibold tracking-tight ${featured ? "text-white" : "text-navy-900"}`}>
                  {item.title}
                </h3>
                <p className={`relative mt-2 text-base ${featured ? "text-navy-200" : "text-navy-500"}`}>{item.tagline}</p>
                <ul className="relative mt-7 flex-1 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className={`flex items-start gap-3 text-sm ${featured ? "text-navy-100" : "text-navy-700"}`}>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          featured ? "bg-signal/20 text-emerald-300" : "bg-accent/10 text-accent-dark"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={path("contact")}
                  onClick={prefillFor(t, item.title)}
                  className={`group/cta relative mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                    featured
                      ? "bg-accent text-white shadow-[0_12px_32px_-12px_rgba(91,75,255,0.9)] hover:bg-accent-dark"
                      : "border border-navy-200 bg-white text-navy-900 hover:border-navy-900"
                  }`}
                >
                  {a.cta}
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover/cta:translate-x-1" />
                </a>
              </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// The kinds of apps built, plus the tech stack.
export function AppKinds({ index }) {
  const { t } = useLanguage();
  const k = t.apps.kinds;

  return (
    <section id="kinds" aria-labelledby="kinds-title" className="border-y border-navy-100 bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="kinds-title" index={index} eyebrow={k.eyebrow} title={k.title} subtitle={k.subtitle} />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {k.items.map((item, i) => {
            const Icon = KIND_ICONS[i];
            return (
              <li
                key={item.title}
                data-reveal
                data-spotlight
                style={{ "--reveal-delay": `${(i % 3) * 80}ms` }}
                className="spotlight on-dark group relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900 p-6 shadow-card transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow"
              >
                <span
                  aria-hidden="true"
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-accent-soft transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                >
                  <Icon size={19} />
                </span>
                <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-white">{item.title}</h3>
                <p className="relative mt-2 text-[0.95rem] leading-relaxed text-navy-300">{item.text}</p>
              </li>
            );
          })}
        </ul>

        <div data-reveal className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-navy-400">{k.stackTitle}</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {k.stack.map((tool) => (
              <li key={tool} className="rounded-full border border-navy-100 bg-white px-3.5 py-1.5 text-sm font-medium text-navy-700">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Four-step process and what every project includes.
export function AppSteps({ index }) {
  const { t } = useLanguage();
  const s = t.apps.steps;

  return (
    <section id="app-process" aria-labelledby="app-process-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="app-process-title" index={index} eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` }}
              className="on-dark relative rounded-2xl border border-white/10 bg-navy-900 p-6 shadow-card"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/50 bg-accent/15 font-mono text-sm font-medium text-accent-soft"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-accent-soft">{step.label}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-300">{step.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="on-dark mt-12 rounded-3xl border border-white/10 bg-navy-900 p-7 shadow-card sm:p-9">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy-300">{s.included}</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {s.includedItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-navy-100">
                <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/20 text-emerald-300">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
