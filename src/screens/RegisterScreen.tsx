import { Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";

export function RegisterScreen() {
  return (
    <div className="flex-1 flex flex-col bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <TopBar title="Daftar Akun" showBack />
      
      <main className="flex-1 px-5 pt-4 pb-10 flex flex-col w-full max-w-md mx-auto">
        {/* Welcome Section */}
        <div className="mb-[24px] text-center">
          <h2 className="text-[28px] font-bold leading-[36px] tracking-tight text-on-surface mb-2">Mulai Perjalanan Finansialmu</h2>
          <p className="text-[16px] leading-[24px] text-on-surface-variant">Buat akun untuk mulai mengelola keuangan dengan lebih bijak.</p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium leading-[20px] text-on-surface">Nama Lengkap</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">person</span>
              <input 
                type="text" 
                className="w-full bg-surface-container-low border-0 rounded-lg py-3.5 pl-11 pr-4 text-[16px] text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary focus:bg-surface transition-all shadow-sm" 
                placeholder="Masukkan nama lengkap" 
                required 
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium leading-[20px] text-on-surface">Email</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">mail</span>
              <input 
                type="email" 
                className="w-full bg-surface-container-low border-0 rounded-lg py-3.5 pl-11 pr-4 text-[16px] text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary focus:bg-surface transition-all shadow-sm" 
                placeholder="contoh@email.com" 
                required 
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium leading-[20px] text-on-surface">Password</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">lock</span>
              <input 
                type="password" 
                className="w-full bg-surface-container-low border-0 rounded-lg py-3.5 pl-11 pr-12 text-[16px] text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary focus:bg-surface transition-all shadow-sm" 
                placeholder="Minimal 8 karakter" 
                required 
              />
              <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50">
                <span className="material-symbols-outlined text-[20px]">visibility_off</span>
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3 mt-2">
            <div className="flex items-center h-6">
              <input 
                type="checkbox" 
                id="terms" 
                className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-surface bg-surface-container-lowest cursor-pointer transition-colors" 
                required 
              />
            </div>
            <label htmlFor="terms" className="text-[16px] leading-[24px] text-on-surface-variant cursor-pointer">
              Saya setuju dengan <a href="#" className="text-primary text-[14px] font-medium hover:underline focus:outline-none focus:underline">Syarat & Ketentuan</a>
            </label>
          </div>

          <Link to="/dashboard" className="mt-4 w-full block text-center bg-primary text-on-primary py-3.5 px-6 rounded-full text-[14px] font-medium hover:bg-on-primary-fixed-variant focus:outline-none focus:ring-4 focus:ring-primary/30 transition-all border border-outline-variant active:scale-[0.98]">
            Daftar Sekarang
          </Link>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-outline-variant/60"></div>
          <span className="text-[12px] font-semibold text-outline">Atau daftar dengan</span>
          <div className="flex-1 h-px bg-outline-variant/60"></div>
        </div>

        {/* Social */}
        <button type="button" className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant rounded-full py-3 px-6 hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary transition-colors text-on-surface text-[14px] font-medium shadow-sm active:scale-[0.98]">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
          </svg>
          Google
        </button>

        <div className="mt-8 text-center pb-4">
          <p className="text-[16px] text-on-surface-variant">
            Sudah punya akun? <Link to="/login" className="text-primary text-[14px] font-medium hover:text-on-primary-fixed-variant hover:underline focus:outline-none focus:underline transition-colors">Masuk</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
