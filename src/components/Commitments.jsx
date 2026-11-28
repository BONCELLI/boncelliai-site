import { useState } from "react";
import { BadgeCheck, BookOpenText, KeyRound, BellRing } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Same order as `commitments.items` in translations.js.
const ICONS = [BadgeCheck, KeyRound, BookOpenText, BellRing];

export default function Commitments({ index }) {
  const { t } = useLanguage();
  // Clicked card lifts and glows; clicking it again lets it settle back.
  const [selected, setSelected] = useState(null);
  const toggle = (i) => setSelected((current) => (current === i ? null : i));

  return (
    <section aria-labelledby="commitments-title" className="border-y border-navy-100 bg-bone py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="commitments-title"
            index={index}
            align="left"
            eyebrow={t.commitments.eyebrow}
            title={t.commitments.title}
            subtitle={t.commitments.subtitle}
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {t.commitments.items.map((item, index) => {
            const Icon = ICONS[index];
            const active = index === selected;
            return (
              // data-reveal stays on this wrapper with a fixed className: the
              // scroll observer adds .is-visible to it, which a re-render of a
              // dynamic className would remove (the card would vanish).
              <li key={item.title} data-reveal style={{ "--reveal-delay": `${(index % 2) * 90}ms` }} className="flex">
                <div
                  data-spotlight
                  tabIndex={0}
                  aria-current={active ? "true" : undefined}
                  onClick={() => toggle(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(index);
                    }
                  }}
                  className={`spotlight on-dark group relative w-full cursor-pointer overflow-hidden rounded-3xl border bg-navy-900 p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out active:scale-[0.98] sm:p-8 ${
                    active
                      ? "z-10 -translate-y-2 scale-[1.03] border-accent/60 shadow-glow"
                      : "border-white/10 shadow-card hover:-translate-y-1 hover:border-white/25"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-hero-glow transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                      active ? "bg-accent text-white" : "bg-white/[0.06] text-accent-soft group-hover:bg-white/10"
                    }`}
                  >
                    <Icon size={21} />
                  </span>
                  <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-white">{item.title}</h3>
                  <p className="relative mt-2 text-[0.95rem] leading-relaxed text-navy-200">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
