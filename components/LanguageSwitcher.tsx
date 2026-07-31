"use client";

import { Languages } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Language } from "@/lib/i18n";
import { LANGUAGE_COOKIE } from "@/lib/i18n";

export default function LanguageSwitcher({ lang }: { lang: Language }) {
  const router = useRouter();
  const nextLang = lang === "fr" ? "en" : "fr";

  function handleToggle() {
    document.cookie = `${LANGUAGE_COOKIE}=${nextLang}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-11 items-center gap-2 border border-lab-yellow/50 px-3 text-lab-yellow transition hover:bg-lab-yellow hover:text-lab-ink"
      aria-label={lang === "fr" ? "Passer en anglais" : "Switch to French"}
      title={lang === "fr" ? "English" : "Francais"}
    >
      <Languages className="h-4 w-4" />
      <span className="condensed-font text-sm tracking-[0.14em]">
        {lang === "fr" ? "EN" : "FR"}
      </span>
    </button>
  );
}
