export function LandingPlatforms() {
  return (
    <section className="border-y border-light-outline-variant bg-light-surface-container-low py-16">
      <div className="mx-auto max-w-7xl px-6 flex flex-col gap-8">
        <h2 className="font-display text-3xl font-extrabold text-light-on-surface">
          Compatibilité E-Commerce
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['Alibaba', '1688', 'AliExpress', 'Temu', 'SHEIN', 'Amazon'].map((brand) => (
            <div
              key={brand}
              className="flex flex-col items-center gap-3 rounded-xl border border-light-outline-variant bg-white p-6 shadow-sm"
            >
              <span className="font-bold text-brand-navy text-xl">{brand[0]}</span>
              <span className="font-bold text-sm text-light-on-surface">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
