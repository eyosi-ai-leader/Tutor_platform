

export default function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
    <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <span className="font-headline text-title-lg text-light-on-surface">Zema</span>
        <span className="font-body text-body-md text-light-on-surface-variant">Child-safe verified · Escrow-protected lessons</span>
      </div>
      <div className="flex items-center gap-gutter-lg">
        <span className="font-label text-label-md text-light-on-surface-variant">Telebirr</span>
        <span className="font-label text-label-md text-light-on-surface-variant">Chapa</span>
        <span className="font-label text-label-md text-light-on-surface-variant">Visa / Mastercard</span>
      </div>
    </div>
  </footer>
  );
}
