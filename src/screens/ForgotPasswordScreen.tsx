import { Link } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";

export function ForgotPasswordScreen() {
  return (
    <div className="flex-1 flex flex-col bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <TopBar title="Lupa Kata Sandi" showBack />
      
      <main className="flex-1 px-5 mt-6 flex flex-col max-w-md mx-auto w-full">
        {/* Soft Visual Anchor */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-primary-fixed rounded-full flex items-center justify-center border border-outline-variant">
            <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock_reset</span>
          </div>
        </div>

        {/* Supportive Instruction Text */}
        <p className="text-[16px] leading-[24px] text-on-surface-variant text-center mb-10 px-2">
          Masukkan email yang terdaftar untuk menerima instruksi pemulihan kata sandi.
        </p>

        {/* Form Area */}
        <form className="flex flex-col flex-1" onSubmit={e => e.preventDefault()}>
          <div className="relative bg-surface-container-low rounded-lg px-4 py-4 flex items-center focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface transition-all duration-200 group">
            <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors">mail</span>
            <input 
              type="email" 
              id="email-input" 
              className="w-full bg-transparent border-none outline-none text-on-surface placeholder:text-outline ml-3 text-[16px] p-0 focus:ring-0" 
              placeholder="Alamat Email" 
              required 
            />
          </div>

          <div className="flex-1 min-h-[40px]"></div>

          {/* Actions Area */}
          <div className="mt-auto mb-10 flex flex-col gap-3 pt-6">
            <button type="submit" className="w-full bg-primary text-on-primary text-[14px] font-medium py-4 rounded-full border border-outline-variant hover:bg-surface-tint active:scale-[0.98] transition-all duration-200">
              Kirim Instruksi
            </button>
            <Link to="/login" className="w-full text-primary text-[14px] font-medium py-4 text-center rounded-full hover:bg-primary-fixed/30 active:bg-primary-fixed/50 transition-colors duration-200">
              Kembali ke Login
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
