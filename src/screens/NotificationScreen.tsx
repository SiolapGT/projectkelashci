import { TopBar } from "@/components/layout/TopBar";

export function NotificationScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <header className="flex justify-between items-center w-full px-5 h-16 border border-outline-variant bg-surface sticky top-0 z-50 shrink-0">
        <button onClick={() => window.history.back()} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors text-primary active:scale-95 duration-200">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-[22px] font-semibold text-primary">Notifikasi</h1>
        <div className="w-10 h-10 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined">done_all</span>
        </div>
      </header>
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        <section className="flex flex-col gap-3">
          <h2 className="text-[14px] font-medium text-on-surface-variant px-1">Terbaru</h2>
          <div className="flex flex-col gap-2">
            
            <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex gap-4 items-start relative cursor-pointer active:scale-95 transition-transform duration-200">
              <div className="w-2 h-2 rounded-full bg-primary absolute top-4 right-4"></div>
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-[14px] font-medium text-on-surface pr-6">Analisis Baru Tersedia</h3>
                <p className="text-[16px] text-on-surface-variant">Laporan pengeluaran mingguan Anda sudah siap. Lihat di mana Anda bisa berhemat minggu ini.</p>
                <span className="text-[12px] font-semibold text-outline mt-1">2 jam yang lalu</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex gap-4 items-start relative cursor-pointer active:scale-95 transition-transform duration-200">
              <div className="w-2 h-2 rounded-full bg-primary absolute top-4 right-4"></div>
              <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-[14px] font-medium text-on-surface pr-6">Limit Kategori Hampir Tercapai</h3>
                <p className="text-[16px] text-on-surface-variant">Pengeluaran untuk kategori "Makanan" telah mencapai 90% dari limit bulanan yang Anda tetapkan.</p>
                <span className="text-[12px] font-semibold text-outline mt-1">5 jam yang lalu</span>
              </div>
            </div>

          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[14px] font-medium text-on-surface-variant px-1">Sebelumnya</h2>
          <div className="flex flex-col gap-2 opacity-80 hover:opacity-100 transition-opacity">
            
            <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex gap-4 items-start cursor-pointer active:scale-95 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-[14px] font-medium text-on-surface">Transaksi Berhasil</h3>
                <p className="text-[16px] text-on-surface-variant">Pembayaran berlangganan Spotify sebesar Rp 54.900 telah berhasil diproses.</p>
                <span className="text-[12px] font-semibold text-outline mt-1">Kemarin, 14:30</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex gap-4 items-start cursor-pointer active:scale-95 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">school</span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-[14px] font-medium text-on-surface">Modul Baru Terbuka</h3>
                <p className="text-[16px] text-on-surface-variant">Modul pembelajaran "Dasar Investasi Reksadana" kini tersedia di menu Learning.</p>
                <span className="text-[12px] font-semibold text-outline mt-1">2 hari yang lalu</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex gap-4 items-start cursor-pointer active:scale-95 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">savings</span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-[14px] font-medium text-on-surface">Target Wishlist Tercapai!</h3>
                <p className="text-[16px] text-on-surface-variant">Selamat! Anda telah mengumpulkan dana yang cukup untuk "Sepatu Lari Baru".</p>
                <span className="text-[12px] font-semibold text-outline mt-1">1 minggu yang lalu</span>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
