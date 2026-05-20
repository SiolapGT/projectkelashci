import { TopBar } from "@/components/layout/TopBar";

export function SimulationImpactScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        {/* Header */}
        <section className="flex flex-col gap-2 text-center md:text-left">
          <h2 className="text-[28px] font-bold text-on-surface leading-[36px] tracking-tight">Simulation Impact</h2>
          <p className="text-[16px] text-on-surface-variant">Review the long-term potential of your decision.</p>
        </section>

        {/* Value Benefit */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-fixed/10 rounded-full -mr-10 -mt-10 blur-2xl pointer-events-none"></div>
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
            </div>
            <div>
              <h3 className="text-[22px] font-semibold text-on-surface mb-2">Good Investment</h3>
              <p className="text-[16px] text-on-surface-variant leading-relaxed">
                Barang ini memiliki ROI Tinggi karena masuk kategori Produktif.
              </p>
            </div>
          </div>
        </section>

        {/* Chart */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col gap-6">
          <h3 className="text-[22px] font-semibold text-on-surface text-center">Wealth Projection</h3>
          <div className="flex justify-around items-end h-48 pt-4 pb-2 border-b border-surface-variant">
            {/* Bar 1 */}
            <div className="flex flex-col items-center gap-2 group w-full relative">
              <span className="text-[12px] font-semibold text-on-surface-variant absolute -top-6">Rp 2M</span>
              <div className="w-16 h-[30%] bg-surface-variant rounded-t-lg transition-all duration-300 group-hover:bg-outline-variant flex items-end justify-center pb-2"></div>
            </div>
            
            {/* Bar 2 */}
            <div className="flex flex-col items-center gap-2 group w-full relative">
              <span className="text-[12px] font-bold text-tertiary absolute -top-6">Rp 8.5M</span>
              <div className="w-16 h-[85%] bg-tertiary-fixed rounded-t-lg transition-all duration-300 group-hover:bg-tertiary-fixed-dim flex items-end justify-center pb-2 border border-outline-variant"></div>
            </div>
          </div>
          
          <div className="flex justify-around items-center pt-2">
            <span className="text-[14px] font-medium text-on-surface-variant w-1/2 text-center px-2">Total Tabungan:<br />Jika Beli Sekarang</span>
            <span className="text-[14px] font-bold text-on-surface w-1/2 text-center px-2">Total Tabungan:<br />Jika Menabung</span>
          </div>
        </section>

        {/* Savings List */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col gap-3">
          <h3 className="text-[22px] font-semibold text-on-surface mb-4">Potential Savings Over Time</h3>
          <div className="flex flex-col gap-4">
            
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-lg">calendar_month</span>
                </div>
                <span className="text-[16px] text-on-surface font-medium">1 Month</span>
              </div>
              <span className="text-[14px] font-bold text-secondary">+ Rp 1.500.000</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-lg">calendar_month</span>
                </div>
                <span className="text-[16px] text-on-surface font-medium">3 Months</span>
              </div>
              <span className="text-[14px] font-bold text-secondary">+ Rp 4.650.000</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-on-secondary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>savings</span>
                </div>
                <span className="text-[16px] text-on-surface font-medium">6 Months</span>
              </div>
              <span className="text-[14px] font-bold text-tertiary-container">+ Rp 9.500.000</span>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
