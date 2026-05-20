import { TopBar } from "@/components/layout/TopBar";

export function WishlistScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        <section className="flex flex-col gap-2 text-center md:text-left">
          <h2 className="text-[28px] font-bold text-on-surface leading-[36px] tracking-tight">Deferred Purchases</h2>
          <p className="text-[16px] text-on-surface-variant">Mindful spending starts with patience. Track your goals and reconsider if you truly need them.</p>
        </section>

        {/* Mindful Checkin */}
        <section className="bg-surface-container border border-outline-variant rounded-lg p-6 border border-outline-variant relative overflow-hidden flex flex-col justify-between gap-6">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container rounded-full blur-3xl opacity-40"></div>
          
          <div className="flex items-start gap-4 relative z-10">
            <div className="bg-surface-container-lowest p-3 rounded-full flex-shrink-0 shadow-sm border border-outline-variant text-xl flex items-center justify-center">
              🌱💰
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-[22px] font-semibold text-on-surface">Mindful Check-in</h3>
              <p className="text-[16px] text-on-surface-variant">Apakah kamu masih membutuhkan <strong>Sepatu Baru</strong>?</p>
            </div>
          </div>
          
          <div className="flex gap-3 relative z-10 w-full">
            <button className="bg-primary text-on-primary px-6 py-3 rounded-full text-[14px] font-medium flex-1 shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap">Ya, masih perlu</button>
            <button className="bg-transparent border border-outline text-on-surface-variant px-6 py-3 rounded-full text-[14px] font-medium flex-1 hover:bg-surface-variant transition-colors whitespace-nowrap">Batal beli</button>
          </div>
        </section>

        {/* Goals List */}
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[22px] font-semibold text-on-surface">Your Goals</h3>
            <button className="text-primary text-[14px] font-medium hover:underline flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">add</span> Add Item
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 border border-outline-variant flex flex-col gap-5 hover:border border-outline-variant transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="bg-secondary-container/50 text-on-secondary-container p-3 rounded-lg flex items-center justify-center transition-colors group-hover:bg-secondary-container">
                  <span className="material-symbols-outlined">directions_run</span>
                </div>
                <span className="text-[12px] font-semibold px-3 py-1 bg-surface-container text-on-surface-variant rounded-full border border-outline-variant">Active</span>
              </div>
              
              <div>
                <h4 className="text-[22px] font-semibold text-on-surface">Sepatu Baru</h4>
                <p className="text-[16px] text-on-surface-variant mt-1">Rp 1.500.000</p>
              </div>

              <div className="flex flex-col gap-3 mt-auto bg-surface-container-low p-4 rounded-lg">
                <div className="flex justify-between text-[14px] font-medium text-on-surface">
                  <span className="text-on-surface-variant">Target Saving</span>
                  <span className="font-semibold">Rp 1.000.000</span>
                </div>
                <div className="h-2.5 w-full bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "66%" }}></div>
                </div>
                <p className="text-[12px] font-semibold text-on-surface-variant text-right">66% Achieved</p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 border border-outline-variant flex flex-col gap-5 hover:border border-outline-variant transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="bg-tertiary-container/20 text-tertiary-container p-3 rounded-lg flex items-center justify-center transition-colors group-hover:bg-tertiary-container/30">
                  <span className="material-symbols-outlined">keyboard</span>
                </div>
                <span className="text-[12px] font-semibold px-3 py-1 bg-surface-container text-on-surface-variant rounded-full border border-outline-variant">Active</span>
              </div>
              
              <div>
                <h4 className="text-[22px] font-semibold text-on-surface">Keyboard Mechanical</h4>
                <p className="text-[16px] text-on-surface-variant mt-1">Rp 2.000.000</p>
              </div>

              <div className="flex flex-col gap-3 mt-auto bg-surface-container-low p-4 rounded-lg">
                <div className="flex justify-between text-[14px] font-medium text-on-surface">
                  <span className="text-on-surface-variant">Target Saving</span>
                  <span className="font-semibold">Rp 500.000</span>
                </div>
                <div className="h-2.5 w-full bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary rounded-full" style={{ width: "25%" }}></div>
                </div>
                <p className="text-[12px] font-semibold text-on-surface-variant text-right">25% Achieved</p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
