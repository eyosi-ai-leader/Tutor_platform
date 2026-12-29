import Link from "next/link";
import T from "@/components/ui/T";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
    <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
      <div className="flex items-center gap-gutter-xl">
        <Link href="/" className="flex items-center gap-gutter-sm">
          <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-headline text-title-lg">Z</span>
          <span className="font-headline text-headline-md text-light-on-surface">Zema</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          <Link href="/mentors" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
            <span><T k="navFind" /></span>
          </Link>
          <Link href="/group-salons" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
            <span><T k="navSalons" /></span>
          </Link>
          <Link href="/level-test" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
            <span><T k="navLevel" /></span>
          </Link>
          <Link href="/become-a-mentor" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
            <span><T k="navApply" /></span>
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-gutter-md">
        {/* 4-Language Switcher */}
        <LanguageSwitcher />

        <Link href="/mentors" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container">
          <span><T k="ctaBook" /></span>
        </Link>
      </div>
    </div>
  </header>
  );
}
