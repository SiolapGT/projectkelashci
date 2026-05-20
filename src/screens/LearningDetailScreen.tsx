import { TopBar } from "@/components/layout/TopBar";

export function LearningDetailScreen() {
  return (
    <div className="flex-1 flex flex-col bg-surface pb-6 relative min-h-screen">
      <TopBar title="Detail Materi" showBack />

      <main className="flex-1 w-full max-w-md mx-auto relative -mt-16 pt-16 z-0">
        {/* Video Player */}
        <section className="w-full aspect-video bg-surface-container-high relative flex items-center justify-center overflow-hidden">
          <img
            src="data:image/jpeg;base64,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"
            alt="Thumbnail"
            className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
          />
          <button className="relative z-10 w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center border border-outline-variant hover:scale-105 transition-transform">
            <span
              className="material-symbols-outlined text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_arrow
            </span>
          </button>
        </section>

        <div className="px-5 pt-6 pb-10">
          <header className="mb-6">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="text-[28px] font-bold text-on-surface leading-[36px] tracking-tight">
                Kebutuhan vs Keinginan: Fondasi Keuangan
              </h2>
              <button className="text-on-surface-variant hover:text-primary transition-colors mt-1">
                <span className="material-symbols-outlined">
                  bookmark_border
                </span>
              </button>
            </div>

            <div className="flex items-center gap-4 text-on-surface-variant text-[14px] font-medium">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xl">
                  schedule
                </span>
                <span>8 min read</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xl">
                  school
                </span>
                <span>Beginner</span>
              </div>
            </div>
          </header>

          <aside className="bg-primary-fixed-dim/20 border border-primary-fixed rounded-lg p-4 mb-6 flex gap-4 items-start">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-primary">
                tips_and_updates
              </span>
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-primary mb-1">
                Expert Tip
              </h3>
              <p className="text-[16px] text-on-surface-variant">
                Sebelum membeli sesuatu yang tidak ada di daftar belanja, tunggu
                24 jam. Seringkali, keinginan impulsif akan mereda setelah waktu
                berlalu.
              </p>
            </div>
          </aside>

          <article className="space-y-6">
            <section>
              <h3 className="text-[22px] font-semibold text-on-surface mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-lg shadow-sm">
                  1
                </span>
                Apa itu Kebutuhan?
              </h3>
              <p className="text-[16px] text-on-surface-variant leading-relaxed mb-4">
                Kebutuhan adalah hal-hal esensial yang diperlukan untuk bertahan
                hidup dan menjalankan aktivitas sehari-hari. Tanpa hal-hal ini,
                kesejahteraan mendasar kita akan terganggu.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-container mt-0.5">
                    check_circle
                  </span>
                  <span className="text-[16px] text-on-surface-variant">
                    Makanan bernutrisi sehari-hari.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-container mt-0.5">
                    check_circle
                  </span>
                  <span className="text-[16px] text-on-surface-variant">
                    Tempat tinggal dan utilitas dasar (listrik, air).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-container mt-0.5">
                    check_circle
                  </span>
                  <span className="text-[16px] text-on-surface-variant">
                    Pakaian yang layak untuk bekerja atau beraktivitas.
                  </span>
                </li>
              </ul>
            </section>

            <hr className="border-surface-container-highest" />

            <section>
              <h3 className="text-[22px] font-semibold text-on-surface mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center text-lg shadow-sm">
                  2
                </span>
                Apa itu Keinginan?
              </h3>
              <p className="text-[16px] text-on-surface-variant leading-relaxed">
                Keinginan adalah hal-hal yang meningkatkan kualitas hidup atau
                memberikan kesenangan, tetapi tidak krusial untuk kelangsungan
                hidup. Meskipun sah-sah saja memiliki keinginan,
                memprioritaskannya di atas kebutuhan dapat menyebabkan masalah
                keuangan.
              </p>
            </section>
          </article>

          <div className="mt-10 flex justify-center">
            <button className="bg-primary text-on-primary text-[14px] font-medium px-8 py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors shadow-sm flex items-center gap-2">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check
              </span>
              Tandai Selesai
            </button>
          </div>
        </div>

        <section className="bg-surface-container-low py-6">
          <div className="px-5">
            <h3 className="text-[22px] font-semibold text-on-surface mb-4">
              Materi Terkait
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar -mx-5 px-5">
              <a
                href="#"
                className="snap-start shrink-0 w-64 bg-surface-container-lowest rounded-lg p-4 border border-outline-variant hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">
                    account_balance
                  </span>
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-on-surface mb-1">
                    Dasar Penganggaran
                  </h4>
                  <p className="text-[12px] font-semibold text-on-surface-variant font-normal">
                    Metode 50/30/20 untuk pemula.
                  </p>
                </div>
              </a>
              <a
                href="#"
                className="snap-start shrink-0 w-64 bg-surface-container-lowest rounded-lg p-4 border border-outline-variant hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">
                    trending_up
                  </span>
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-on-surface mb-1">
                    Dana Darurat
                  </h4>
                  <p className="text-[12px] font-semibold text-on-surface-variant font-normal">
                    Mengapa Anda membutuhkannya.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
