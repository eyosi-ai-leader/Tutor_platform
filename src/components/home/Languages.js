

export default function Languages() {
  return (
    <section className="max-w-[1280px] mx-auto px-page-margin py-section">
      <div className="mb-gutter-xl">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Four living languages, taught with cultural depth</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-lg items-stretch">
        <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <p className="font-headline text-headline-md text-light-primary mb-1">አማርኛ · Amharic</p>
            <p className="font-body text-body-md text-light-on-surface-variant">Ge&#39;ez fidel script, heritage conversation, and diplomatic fluency.</p>
          </div>
          <span className="font-label text-label-md text-light-secondary">42 mentors available</span>
        </div>
        <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <p className="font-headline text-headline-md text-light-primary mb-1">العربية · Arabic</p>
            <p className="font-body text-body-md text-light-on-surface-variant">Modern Standard, Gulf, Sudanese, Yemeni, and Quranic tracks.</p>
          </div>
          <span className="font-label text-label-md text-light-secondary">38 mentors available</span>
        </div>
        <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <p className="font-headline text-headline-md text-light-primary mb-1">Af-Soomaali · Somali</p>
            <p className="font-body text-body-md text-light-on-surface-variant">Family conversation, regional dialects, and field survival courses.</p>
          </div>
          <span className="font-label text-label-md text-light-secondary">24 mentors available</span>
        </div>
        <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <p className="font-headline text-headline-md text-light-primary mb-1">English</p>
            <p className="font-body text-body-md text-light-on-surface-variant">IELTS &amp; TOEFL preparation, business communication, and salons.</p>
          </div>
          <span className="font-label text-label-md text-light-secondary">36 mentors available</span>
        </div>
      </div>
    </section>
  );
}
