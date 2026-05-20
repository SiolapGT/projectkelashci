import { TopBar } from "@/components/layout/TopBar";

export function DashboardScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 py-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        {/* Budget Section */}
        <section className="flex flex-col items-center text-center gap-3 mt-4">
          <h2 className="text-[14px] font-medium text-on-surface-variant">Sisa Budget Bulan Ini</h2>
          <div className="text-[28px] font-bold text-on-surface">Rp 3.500.000</div>
          
          <div className="w-full mt-2">
            <div className="flex justify-between text-[12px] font-semibold text-on-surface-variant mb-1">
              <span>Terpakai 65%</span>
              <span>Sisa 35%</span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full w-[65%]"></div>
            </div>
          </div>
        </section>

        {/* Central Action */}
        <section>
          <button className="w-full bg-primary-container text-on-primary-container py-4 px-6 rounded-full flex items-center justify-center gap-3 hover:bg-primary hover:text-on-primary transition-all border border-outline-variant active:scale-95">
            <span className="material-symbols-outlined text-2xl">shopping_cart_checkout</span>
            <span className="text-[18px] font-semibold">Cek Sebelum Beli</span>
          </button>
        </section>

        {/* Ringkasan Pengeluaran */}
        <section>
          <h3 className="text-[14px] font-semibold text-on-surface mb-3">Ringkasan Pengeluaran</h3>
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x no-scrollbar -mx-5 px-5">
            {[
              { title: "Makanan", icon: "restaurant", color: "text-primary", bg: "bg-primary", amount: "Rp 1.5M / 2M", pct: "75%" },
              { title: "Transportasi", icon: "directions_car", color: "text-tertiary", bg: "bg-tertiary", amount: "Rp 400k / 500k", pct: "80%" },
              { title: "Hiburan", icon: "movie", color: "text-secondary", bg: "bg-secondary", amount: "Rp 200k / 500k", pct: "40%" },
            ].map((item, i) => (
              <div key={i} className="min-w-[140px] bg-surface-container-lowest rounded-lg p-4 border border-outline-variant snap-start shrink-0">
                <span className={`material-symbols-outlined ${item.color} mb-2`}>{item.icon}</span>
                <div className="text-[14px] font-semibold text-on-surface">{item.title}</div>
                <div className="text-[12px] font-semibold text-on-surface-variant mb-3 mt-1">{item.amount}</div>
                <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                  <div className={`h-full ${item.bg} rounded-full`} style={{ width: item.pct }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target Keuangan */}
        <section>
          <h3 className="text-[14px] font-semibold text-on-surface mb-3">Target Keuangan</h3>
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary">savings</span>
                <span className="text-[14px] font-semibold">Dana Darurat</span>
              </div>
              <span className="text-[12px] font-semibold text-primary">40%</span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden mb-2">
              <div className="h-full bg-primary rounded-full w-[40%]"></div>
            </div>
            <div className="text-[12px] font-semibold text-on-surface-variant mt-2">
              Terkumpul Rp 4.000.000 dari Rp 10.000.000
            </div>
          </div>
        </section>

        {/* Tips */}
        <section>
          <div className="bg-secondary-container rounded-lg p-4 flex gap-4 items-start border border-outline-variant">
            <div className="w-10 h-10 bg-surface-container-lowest rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container">lightbulb</span>
            </div>
            <div>
              <h4 className="text-[14px] font-semibold text-on-secondary-container mb-1">Tips Hari Ini</h4>
              <p className="text-[12px] font-semibold text-on-secondary-container opacity-90 leading-relaxed">
                Membawa bekal makan siang ke kantor bisa menghemat pengeluaran bulananmu hingga Rp 1.000.000 lho!
              </p>
            </div>
          </div>
        </section>

        {/* Widgets */}
        <section className="grid grid-cols-1 gap-4">
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex items-center gap-4">
            <div className="w-16 h-16 bg-[#E6F4EA] rounded-full flex items-center justify-center text-3xl shrink-0">💰</div>
            <div>
              <h3 className="text-[22px] font-semibold text-[#137333] mb-1">Kondisimu Aman!</h3>
              <p className="text-[16px] text-on-surface-variant">Pengeluaranmu masih terkendali minggu ini.</p>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex gap-4">
            <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center text-on-secondary-container shrink-0 mt-1">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div>
              <h4 className="text-[14px] font-semibold text-on-surface mb-2">Insight Mingguan</h4>
              <p className="text-[16px] text-on-surface-variant">Pengeluaran minggu ini naik 15% dibanding minggu lalu. Yuk, lebih hemat!</p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
