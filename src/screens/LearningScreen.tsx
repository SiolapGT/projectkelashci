import { Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";

export function LearningScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        {/* Header */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[28px] font-bold text-on-surface leading-[36px] tracking-tight">Pusat Belajar</h2>
          <p className="text-[16px] text-on-surface-variant">Tingkatkan pemahaman finansialmu selangkah demi selangkah. Tanpa tekanan, hanya progres.</p>
        </section>

        {/* Tip */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant border border-surface-container flex flex-row items-start gap-4">
          <div className="bg-tertiary-fixed text-on-tertiary-fixed rounded-full p-3 flex-shrink-0 flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-[14px] font-medium text-tertiary">Tips Harian</h3>
            <p className="text-[16px] text-on-surface">"Sisihkan 20% penghasilanmu di awal bulan untuk dana darurat."</p>
          </div>
        </section>

        {/* List */}
        <section className="flex flex-col gap-6">
          <h3 className="text-[22px] font-semibold text-on-surface">Materi Pilihan</h3>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300">
              <div className="flex flex-col gap-3 mb-6">
                <div className="w-12 h-12 bg-primary-fixed text-on-primary-fixed rounded-full flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined">balance</span>
                </div>
                <h4 className="text-[18px] font-semibold text-on-surface">Kebutuhan vs Keinginan</h4>
                <p className="text-[16px] text-on-surface-variant line-clamp-2">Pahami perbedaan mendasar untuk mengontrol pengeluaran dengan lebih bijak.</p>
              </div>
              <Link to="/learning/1" className="w-full text-center bg-primary text-on-primary font-medium text-[14px] py-3 rounded-full hover:bg-primary-container transition-colors">
                Mulai Belajar
              </Link>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300">
              <div className="flex flex-col gap-3 mb-6">
                <div className="w-12 h-12 bg-secondary-fixed text-on-secondary-fixed rounded-full flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <h4 className="text-[18px] font-semibold text-on-surface">Mengenal ROI</h4>
                <p className="text-[16px] text-on-surface-variant line-clamp-2">Apa itu Return on Investment dan mengapa penting untuk pemula?</p>
              </div>
              <button className="w-full text-center bg-primary text-on-primary font-medium text-[14px] py-3 rounded-full hover:bg-primary-container transition-colors">
                Mulai Belajar
              </button>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300">
              <div className="flex flex-col gap-3 mb-6">
                <div className="w-12 h-12 bg-error-container text-on-error-container rounded-full flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined">shield</span>
                </div>
                <h4 className="text-[18px] font-semibold text-on-surface">Tips Anti-Impulsif</h4>
                <p className="text-[16px] text-on-surface-variant line-clamp-2">Strategi jitu menahan godaan belanja online yang tidak direncanakan.</p>
              </div>
              <button className="w-full text-center bg-primary text-on-primary font-medium text-[14px] py-3 rounded-full hover:bg-primary-container transition-colors">
                Mulai Belajar
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
