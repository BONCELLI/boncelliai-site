import { Mail, MapPin, Linkedin, Instagram } from "lucide-react";
import { LANGUAGES, useLanguage } from "../i18n/LanguageContext.jsx";
import { pagePath } from "../lib/routes.js";
import { siteConfig } from "../siteConfig.js";
import Logo from "./Logo.jsx";

// [page, #hash] pairs; labels come from t.pages.nav.
const LINKS = [["home"], ["solutions"], ["apps"], ["tools"], ["offers"], ["about"], ["contact"], ["offers", "#faq", "faq"]];
const NAMES = { fr: "Français", en: "English" };

export default function Footer() {
  const { t, language, page, path } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-navy-950 pb-28 pt-16 text-navy-300 lg:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <a href={path("home")} className="inline-block rounded-lg">
              <Logo dark tagline={t.hero.eyebrow} />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{t.footer.tagline}</p>
            <p className="mt-4 flex items-center gap-2 text-xs text-navy-400">
              <MapPin size={14} aria-hidden="true" className="shrink-0" />
              {t.footer.location}
            </p>
          </div>

          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white">
              {t.footer.linksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-1">
              {LINKS.map(([key, hash = "", label = key]) => (
                <li key={label}>
                  <a
                    href={path(key, hash)}
                    aria-current={!hash && key === page ? "page" : undefined}
                    className={`inline-block py-1.5 text-sm transition-colors duration-200 hover:text-white ${
                      !hash && key === page ? "text-white" : ""
                    }`}
                  >
                    {t.pages.nav[label]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white">{t.footer.contactTitle}</h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-block break-all py-1.5 text-sm transition-colors duration-200 hover:text-white"
            >
              {siteConfig.email}
            </a>
            <div className="mt-3 flex items-center gap-2">
              <SocialIcon href={`mailto:${siteConfig.email}`} label="Email">
                <Mail size={17} />
              </SocialIcon>
              {siteConfig.linkedinUrl && (
                <SocialIcon href={siteConfig.linkedinUrl} label="LinkedIn">
                  <Linkedin size={17} />
                </SocialIcon>
              )}
              {siteConfig.instagramUrl && (
                <SocialIcon href={siteConfig.instagramUrl} label="Instagram">
                  <Instagram size={17} />
                </SocialIcon>
              )}
            </div>
          </div>

          <nav aria-labelledby="footer-lang">
            <h2 id="footer-lang" className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white">
              {t.languageSwitcher.label}
            </h2>
            <ul className="mt-4 space-y-1">
              {LANGUAGES.map((lang) => (
                <li key={lang}>
                  <a
                    href={pagePath(lang, page)}
                    hrefLang={lang}
                    lang={lang}
                    aria-current={lang === language ? "page" : undefined}
                    className={`inline-block py-1.5 text-sm transition-colors duration-200 hover:text-white ${
                      lang === language ? "text-white" : ""
                    }`}
                  >
                    {NAMES[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          {/* Year is baked in at build time; the client may be in a newer year. */}
          <p suppressHydrationWarning>
            © {year} {siteConfig.brandName}. {t.footer.rights}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-navy-300 transition-colors duration-200 hover:border-accent/50 hover:text-white"
    >
      {children}
    </a>
  );
}
