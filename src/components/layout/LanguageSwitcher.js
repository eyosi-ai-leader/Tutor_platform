"use client";

import { useLanguage } from "./LanguageProvider";

const languages = [["en", "EN"], ["am", "አማ"], ["so", "SO"], ["ar", "AR"]];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div role="group" aria-label="Interface language" className="inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant">
      {languages.map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-3 py-1 rounded-full font-label text-label-md transition-colors duration-state-change ${
            lang === code ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-on-surface"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
