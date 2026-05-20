import { Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";

export function ProfileScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6">
      <TopBar title="Finwise" />

      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        {/* Profile Header */}
        <section className="flex flex-col items-center text-center gap-3">
          <div className="relative w-24 h-24 rounded-full bg-surface-container-high shadow-sm border-4 border-surface-container-lowest overflow-hidden">
            <img
              src="data:image/jpeg;base64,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"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-[22px] font-semibold text-on-surface">
              Park Jihyo
            </h2>
            <div className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[14px] font-medium shadow-sm">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                health_and_safety
              </span>
              <span>Status Finansial: Aman</span>
            </div>
          </div>
        </section>

        {/* Input Data */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col gap-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <h3 className="text-[18px] font-semibold text-on-surface">
              Data Keuangan
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface-variant ml-1">
                Penghasilan Bulanan
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]">
                  Rp
                </span>
                <input
                  type="text"
                  className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-tertiary-container focus:bg-surface-container-lowest transition-colors rounded-t-lg pl-12 pr-4 py-3 text-[16px] text-on-surface outline-none"
                  defaultValue="12.000.000"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface-variant ml-1">
                Target Tabungan
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]">
                  Rp
                </span>
                <input
                  type="text"
                  className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-tertiary-container focus:bg-surface-container-lowest transition-colors rounded-t-lg pl-12 pr-4 py-3 text-[16px] text-on-surface outline-none"
                  defaultValue="3.500.000"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface-variant ml-1">
                Pengeluaran Rutin
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]">
                  Rp
                </span>
                <input
                  type="text"
                  className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-tertiary-container focus:bg-surface-container-lowest transition-colors rounded-t-lg pl-12 pr-4 py-3 text-[16px] text-on-surface outline-none"
                  defaultValue="6.000.000"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Settings */}
        <section className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant flex flex-col gap-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
              <span className="material-symbols-outlined">settings</span>
            </div>
            <h3 className="text-[18px] font-semibold text-on-surface">
              Pengaturan
            </h3>
          </div>

          <ul className="flex flex-col gap-2">
            <li className="flex items-center justify-between py-3 hover:bg-surface-container-lowest transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:bg-primary-fixed group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">monitoring</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium text-on-surface">
                    Risk Preference
                  </span>
                  <span className="text-[14px] text-on-surface-variant">
                    Conservative
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline-variant">
                chevron_right
              </span>
            </li>

            <li className="flex items-center justify-between py-3 hover:bg-surface-container-lowest transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:bg-primary-fixed group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">
                    notifications_active
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium text-on-surface">
                    Notifikasi & Pengingat
                  </span>
                  <span className="text-[14px] text-on-surface-variant">
                    Wishlist & Tagihan
                  </span>
                </div>
              </div>
              <div className="w-12 h-6 rounded-full bg-primary relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-on-primary shadow-sm"></div>
              </div>
            </li>

            <li className="flex items-center justify-between py-3 hover:bg-surface-container-lowest transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:bg-primary-fixed group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">
                    shield_person
                  </span>
                </div>
                <div className="flex flex-col">
                  <Link
                    to="/privacy"
                    className="text-[14px] font-medium text-on-surface hover:underline"
                  >
                    Privasi & Keamanan
                  </Link>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline-variant">
                chevron_right
              </span>
            </li>
          </ul>
        </section>

        {/* Logout */}
        <div className="flex justify-center mt-4">
          <Link
            to="/login"
            className="text-[14px] font-medium text-error border border-error bg-transparent px-6 py-3 rounded-full hover:bg-error-container transition-colors w-full text-center md:w-auto"
          >
            Keluar Akun
          </Link>
        </div>
      </main>
    </div>
  );
}
