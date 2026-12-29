import Link from "next/link";
import Image from "next/image";
import T from "@/components/ui/T";

export default function Hero() {
  return (
    <section className="max-w-[1280px] mx-auto px-page-margin py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-light-surface-variant text-light-on-surface">
            <span className="material-symbols-outlined text-[16px] text-light-secondary" aria-hidden="true">verified</span>
            <span className="font-label text-label-md"><T k="heroBadge" /></span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"><T k="heroTitle" /></h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"><T k="heroSub" /></p>

          {/* Instant Marketplace Search Bar */}
          <form action="/mentors" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
            <div className="flex-1 flex items-center gap-gutter-sm px-3">
              <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">translate</span>
              <select name="language" aria-label="Target language" className="w-full border-0 bg-transparent font-body text-body-md text-light-on-surface focus:ring-0">
                <option>Amharic (አማርኛ)</option>
                <option>Arabic (العربية — MSA, Gulf, Sudanese)</option>
                <option>Somali (Af-Soomaali)</option>
                <option>English (IELTS, Business)</option>
              </select>
            </div>
            <div className="hidden sm:block w-px h-7 bg-light-outline-variant"></div>
            <div className="flex-1 flex items-center gap-gutter-sm px-3">
              <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">group</span>
              <select name="group" aria-label="Learner group" className="w-full border-0 bg-transparent font-body text-body-md text-light-on-surface focus:ring-0">
                <option>Diaspora &amp; Heritage</option>
                <option>Learners in Ethiopia</option>
                <option>Foreigners &amp; Organizations</option>
              </select>
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
              <span><T k="heroSearch" /></span>
            </button>
          </form>

          {/* Key Trust Metrics */}
          <div className="grid grid-cols-3 gap-gutter-lg pt-gutter-sm border-t border-light-outline-variant">
            <div>
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums">140+</p>
              <p className="font-body text-body-md text-light-on-surface-variant">Vetted native tutors</p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums">4.96</p>
              <p className="font-body text-body-md text-light-on-surface-variant">Average lesson rating</p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums">3 Ways</p>
              <p className="font-body text-body-md text-light-on-surface-variant">Telebirr, Chapa &amp; Cards</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <Image src="/images/home/image_1.png" width={1200} height={920} priority alt="Sunlit luxury study room prepared for a live language mentorship session" className="w-full h-[460px] object-cover" />
            <div className="p-gutter-lg bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <Image src="/images/home/mentor-selamawit.jpg" width={48} height={48} alt="Selamawit Bekele" className="w-12 h-12 rounded-full object-cover border border-light-outline-variant" />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Selamawit Bekele · Featured Mentor</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">Diplomatic Amharic &amp; Ge&#39;ez Literacy · Addis Ababa</p>
                </div>
              </div>
              <Link href="/mentors" className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap">View Profile →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
