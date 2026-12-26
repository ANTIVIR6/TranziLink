export function LandingFooter() {
  return (
    <footer className="bg-brand-navy text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-brand-orange rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white">directions_boat</span>
          </div>
          <span className="font-display text-xl font-bold">TranziLink · Mauritanie & Sénégal</span>
        </div>
        <p className="text-primary-90 text-sm font-mono">
          Nouakchott · Dakar · Casablanca · Guangzhou
        </p>
      </div>
    </footer>
  );
}
