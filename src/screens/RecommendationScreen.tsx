import { Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";

export function RecommendationScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        {/* Decision Card */}
        <section className="bg-surface-variant rounded-lg p-5 flex flex-col items-center justify-center text-center border border-outline-variant gap-3">
          <div className="text-[64px] leading-none mb-2">🤔</div>
          <h1 className="text-[28px] font-bold text-on-surface">Pertimbangkan Kembali</h1>
          <p className="text-[16px] text-on-surface-variant px-4">
            Harga barang ini melebihi 30% dari sisa budget bulananmu.
          </p>
        </section>

        {/* Impact Simulation */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-semibold text-on-surface px-1">Simulasi Impact</h2>
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col gap-6">
            
            {/* Current */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-[14px] font-medium text-on-surface-variant">Budget Sekarang</span>
                <span className="text-[16px] text-primary font-semibold">Rp 4.500.000</span>
              </div>
              <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full w-full"></div>
              </div>
            </div>

            {/* After */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-[14px] font-medium text-on-surface-variant">Setelah Beli</span>
                <span className="text-[16px] text-on-surface font-semibold">Rp 2.900.000</span>
              </div>
              <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden flex">
                <div className="bg-tertiary-container h-full rounded-l-full" style={{ width: "64%" }}></div>
                <div className="bg-error-container h-full" style={{ width: "36%" }}></div>
              </div>
            </div>
            
          </div>
        </section>

        {/* Alternative */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-semibold text-on-surface px-1">Opsi Alternatif</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/simulation" className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col items-center text-center gap-3 hover:bg-surface-container-low transition-colors active:scale-95 duration-200 border border-transparent hover:border-outline-variant">
              <div className="bg-secondary-container text-on-secondary-container p-3 rounded-full">
                <span className="material-symbols-outlined">calendar_clock</span>
              </div>
              <span className="text-[14px] font-medium text-on-surface">Tunda 2 minggu</span>
            </Link>

            <Link to="/wishlist" className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col items-center text-center gap-3 hover:bg-surface-container-low transition-colors active:scale-95 duration-200 border border-transparent hover:border-outline-variant">
              <div className="bg-primary-fixed text-on-primary-fixed p-3 rounded-full">
                <span className="material-symbols-outlined">list_alt</span>
              </div>
              <span className="text-[14px] font-medium text-on-surface">Masukkan ke Wishlist</span>
            </Link>
          </div>
        </section>

        {/* Learning Insight */}
        <section className="bg-primary-fixed rounded-lg p-5 border border-outline-variant flex gap-4 items-start">
          <div className="bg-surface-container-lowest text-primary p-2 rounded-full shadow-sm flex-shrink-0">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-[14px] font-bold text-on-primary-fixed-variant">Opportunity Cost</h3>
            <p className="text-[16px] text-on-surface-variant text-sm">
              Membeli barang ini sekarang berarti mengurangi porsi tabungan daruratmu bulan ini.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
