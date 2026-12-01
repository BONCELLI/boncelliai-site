import { useRef } from "react";
import { Globe2, Languages, Sparkles, Wrench } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { LogoMark } from "./Logo.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Same order as `about.highlights` in translations.
const HIGHLIGHT_ICONS = [Sparkles, Wrench, Languages, Globe2];

// Brand-coloured glow that follows the mouse across the card (no tilt or
// deformation). Writes --mx/--my in px; touch devices never set them.
function useGlow() {
  const ref = useRef(null);
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return { ref, onPointerMove };
}

export default function About({ index }) {
  const { t } = useLanguage();
  const [name, rawRole = ""] = t.about.title.split(" — ");
  const role = rawRole.charAt(0).toUpperCase() + rawRole.slice(1);
  const glow = useGlow();

  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading id="about-title" index={index} align="left" eyebrow={t.about.eyebrow} title={t.about.title} />
          <div data-reveal className="mt-7 space-y-4 text-base leading-relaxed text-navy-600 sm:text-lg">
            <p>{t.about.paragraph1}</p>
            <p>{t.about.paragraph2}</p>
          </div>
        </div>

        <aside data-reveal style={{ "--reveal-delay": "120ms" }} aria-label={name} className="relative">
          {/* Stacked layers behind the card for depth. */}
          <div aria-hidden="true" className="absolute inset-x-6 -bottom-4 top-6 rounded-3xl bg-accent/15 [transform:rotate(3deg)]" />
          <div aria-hidden="true" className="absolute inset-x-3 -bottom-2 top-3 rounded-3xl border border-navy-100 bg-bone [transform:rotate(-1.5deg)]" />

          <div
            ref={glow.ref}
            onPointerMove={glow.onPointerMove}
            className="group/card relative rounded-3xl bg-gradient-to-br from-accent/70 via-navy-200 to-accent-soft/60 p-px shadow-glow"
          >
            {/* Border light: a brighter rim where the mouse is. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-50"
              style={{
                background:
                  "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), #8477ff, #34d399 45%, transparent 75%)",
              }}
            />
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-white">
              {/* Dark, textured shading in the BoncelliAI palette that trails the mouse. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover/card:opacity-100"
                style={{
                  background:
                    "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(91,75,255,0.12), rgba(52,211,153,0.04) 40%, transparent 70%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover/card:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(132,119,255,0.18), rgba(52,211,153,0.06) 50%, transparent 75%)",
                }}
              />
              <div
                aria-hidden="true"
                className="noise pointer-events-none absolute inset-0 z-10 !opacity-0 transition-opacity duration-500 group-hover/card:!opacity-[0.04]"
                style={{
                  maskImage: "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), black, transparent 70%)",
                  WebkitMaskImage: "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), black, transparent 70%)",
                }}
              />
              {/* Header: drifting colour blobs, grid and film grain. */}
              <div className="on-dark relative isolate overflow-hidden bg-navy-900 px-7 pb-7 pt-6">
                <div aria-hidden="true" className="absolute -right-10 -top-16 -z-10 h-44 w-44 animate-aurora rounded-full bg-accent/40 blur-3xl" />
                <div aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 h-40 w-40 animate-aurora-alt rounded-full bg-signal/25 blur-3xl" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_80%_90%_at_100%_0%,black,transparent)]"
                />
                <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 -z-10" />

                <div className="flex items-center gap-4">
                  <span className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-4 animate-spin-slow bg-[conic-gradient(from_0deg,#5b4bff,#34d399,#b4abff,#5b4bff)]"
                    />
                    <span className="relative flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-[0.9rem] bg-navy-900">
                      <LogoMark className="h-8 w-8 text-paper" />
                    </span>
                  </span>
                  <div>
                    <p className="font-heading text-xl font-semibold text-white">{name}</p>
                    <p className="text-sm text-navy-300">{role}</p>
                  </div>
                </div>

                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-navy-100">
                  <span className="relative flex h-2 w-2">
                    <span aria-hidden="true" className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {t.hero.badge}
                </p>
              </div>

              {/* Highlights: icon tiles, tool chips, hover lift per row. */}
              <dl className="space-y-1.5 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(91,75,255,0.06),transparent_60%)] p-4">
                {t.about.highlights.map((item, i) => {
                  const Icon = HIGHLIGHT_ICONS[i] || Sparkles;
                  const chips = item.value.split(", ");
                  return (
                    <div
                      key={item.label}
                      data-reveal
                      style={{ "--reveal-delay": `${250 + i * 110}ms` }}
                      className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-200 hover:bg-bone"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white"
                      >
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <dt className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-navy-400">{item.label}</dt>
                        <dd className="mt-1 flex flex-wrap gap-1.5">
                          {chips.length > 1 ? (
                            chips.map((chip) => (
                              // The outer span stays still as the hover target, so the tilt can't make it flicker.
                              <span key={chip} className="group/chip relative hover:z-[1]">
                                <span className="block cursor-default rounded-full border border-navy-100 bg-white px-2.5 py-0.5 text-xs font-semibold text-navy-800 shadow-sm transition-all duration-300 group-hover/chip:-rotate-6 group-hover/chip:scale-110 group-hover/chip:border-accent group-hover/chip:bg-accent group-hover/chip:text-white">
                                  {chip}
                                </span>
                              </span>
                            ))
                          ) : (
                            <span className="text-sm font-semibold text-navy-900">{item.value}</span>
                          )}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
