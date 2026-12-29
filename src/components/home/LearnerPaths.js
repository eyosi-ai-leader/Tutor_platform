import Link from "next/link";

export default function LearnerPaths() {
  return (
    <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
      <div className="max-w-[1280px] mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Tailored to how and where you learn</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">Select your community to see matching formats, pricing, and local payment methods.</p>
          </div>
          <Link href="/mentors" className="font-label text-label-lg text-light-primary hover:underline">Explore all tracks →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <Link href="/mentors" className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change">
            <div>
              <div className="flex items-center justify-between mb-gutter-md">
                <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-md">People in Ethiopia</span>
                <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">signal_cellular_alt</span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface mb-2">English &amp; Arabic for Career</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Affordable group salons, IELTS &amp; Gulf work Arabic, low-data audio classroom, and Telebirr or Chapa checkout.</p>
            </div>
            <p className="font-mono text-mono-md text-light-primary pt-gutter-sm border-t border-light-outline-variant tabular-nums">From 350 ETB / salon</p>
          </Link>

          <Link href="/mentors" className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change">
            <div>
              <div className="flex items-center justify-between mb-gutter-md">
                <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-md">Diaspora &amp; Families</span>
                <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">verified_user</span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface mb-2">Heritage Amharic &amp; Somali</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Weekend 1-on-1 sessions, parent-controlled child accounts, background-checked mentors, and weekly progress notes.</p>
            </div>
            <p className="font-mono text-mono-md text-light-primary pt-gutter-sm border-t border-light-outline-variant tabular-nums">From $14 / hr · Cards</p>
          </Link>

          <Link href="/mentors" className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change">
            <div>
              <div className="flex items-center justify-between mb-gutter-md">
                <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-md">Organizations &amp; Expats</span>
                <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">apartment</span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface mb-2">Survival &amp; Executive Teams</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Private and team courses in Amharic, Somali, or Arabic with attendance logs, completion certificates, and invoicing.</p>
            </div>
            <p className="font-mono text-mono-md text-light-primary pt-gutter-sm border-t border-light-outline-variant tabular-nums">Team Packages · Invoices</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
