import { TopBar } from "@/components/layout/TopBar";

export function PrivacySecurityScreen() {
  return (
    <div className="flex-1 flex flex-col pb-6 bg-background">
      <TopBar title="Privasi & Keamanan" showBack />
      
      <main className="flex-1 px-5 pt-6 pb-10 flex flex-col max-w-md mx-auto w-full">
        <section className="mb-10 text-center">
          <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-primary-container/10 text-primary mb-3">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield_lock</span>
          </div>
          <p className="text-[16px] text-on-surface-variant">
            Keamanan dan privasi data Anda adalah prioritas utama kami. Kami menggunakan teknologi terkini untuk memastikan informasi finansial Anda tetap aman dan terlindungi.
          </p>
        </section>

        <section className="flex flex-col gap-4 mb-10">
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-secondary-container/20 text-secondary">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-on-surface mb-1">Enkripsi Data</h3>
                <p className="text-[12px] font-normal text-outline">Seluruh data Anda dienkripsi dengan standar keamanan tingkat bank (AES-256) saat disimpan dan dikirim.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary-container/10 text-primary">
                <span className="material-symbols-outlined">visibility_off</span>
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-on-surface mb-1">Kontrol Privasi</h3>
                <p className="text-[12px] font-normal text-outline">Anda memegang kendali penuh. Kami tidak pernah membagikan data Anda kepada pihak ketiga tanpa izin eksplisit dari Anda.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-tertiary-container/10 text-tertiary">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-on-surface mb-1">Keamanan Akun</h3>
                <p className="text-[12px] font-normal text-outline">Dilengkapi dengan Autentikasi Dua Faktor (2FA) dan peringatan login untuk mencegah akses tidak sah.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-lg border border-outline-variant mb-10 overflow-hidden">
          <ul className="divide-y divide-surface-variant">
            <li>
              <a href="#" className="flex justify-between items-center p-5 hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline">policy</span>
                  <span className="text-[14px] font-medium text-on-surface">Kebijakan Privasi Lengkap</span>
                </div>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex justify-between items-center p-5 hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline">gavel</span>
                  <span className="text-[14px] font-medium text-on-surface">Syarat Layanan</span>
                </div>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </a>
            </li>
          </ul>
        </section>

        <section className="bg-primary/5 rounded-lg p-5 border border-primary/10 text-center">
          <h3 className="text-[14px] font-medium text-primary mb-2">Punya pertanyaan tentang privasi?</h3>
          <p className="text-[12px] font-normal text-on-surface-variant mb-4">Tim dukungan kami siap membantu Anda memahami bagaimana kami melindungi data Anda.</p>
          <button className="bg-primary text-on-primary text-[14px] font-medium py-2 px-6 rounded-full hover:bg-primary-container transition-colors shadow-sm">
            Hubungi Kami
          </button>
        </section>
      </main>
    </div>
  );
}
