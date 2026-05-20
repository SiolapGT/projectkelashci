import { Link } from "react-router-dom";

export function LoginScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-5">
      <main className="w-full max-w-md bg-surface-container-lowest rounded-lg border border-outline-variant p-[40px] flex flex-col gap-[24px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-[12px] text-center">
          <div className="bg-primary-container text-on-primary-container w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
          </div>
          <h1 className="text-[28px] font-bold leading-[36px] tracking-tight text-primary">Welcome Back!</h1>
          <p className="text-[16px] leading-[24px] text-on-surface-variant">Log in to continue managing your finances.</p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-[24px] mt-[12px]" onSubmit={e => e.preventDefault()}>
          <div className="flex flex-col gap-[8px]">
            <label className="text-[14px] font-medium leading-[20px] text-on-surface">Email Address</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
              <input 
                type="email" 
                className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-0 rounded px-10 py-3 text-[16px] text-on-surface placeholder:text-outline-variant transition-colors"
                placeholder="hello@example.com"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-[8px]">
            <div className="flex justify-between items-center">
              <label className="text-[14px] font-medium leading-[20px] text-on-surface">Password</label>
              <Link to="/forgot-password" className="text-[12px] font-semibold text-primary hover:text-primary-container transition-colors">Forgot Password?</Link>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
              <input 
                type="password" 
                className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-0 rounded px-10 py-3 text-[16px] text-on-surface placeholder:text-outline-variant transition-colors"
                placeholder="••••••••"
                required
              />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined">visibility_off</span>
              </button>
            </div>
          </div>

          <Link to="/dashboard" className="w-full bg-primary text-on-primary text-[14px] font-medium py-4 rounded-full mt-[12px] hover:bg-primary-container transition-colors shadow-sm active:scale-95 duration-150 text-center">
            Login
          </Link>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-[12px]">
          <div className="h-px bg-outline-variant flex-1"></div>
          <span className="text-[12px] font-semibold text-on-surface-variant">OR CONTINUE WITH</span>
          <div className="h-px bg-outline-variant flex-1"></div>
        </div>

        {/* Social */}
        <div className="flex gap-[16px]">
          <button className="flex-1 flex items-center justify-center gap-2 border border-outline-variant rounded-lg py-3 hover:bg-surface-container-low transition-colors text-on-surface text-[14px] font-medium">
            <svg fill="none" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.79 15.72 17.57V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"></path>
              <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.72 17.57C14.74 18.23 13.48 18.63 12 18.63C9.14 18.63 6.71 16.7 5.84 14.09H2.18V16.94C3.99 20.53 7.7 23 12 23Z" fill="#34A853"></path>
              <path d="M5.84 14.09C5.62 13.43 5.49 12.73 5.49 12C5.49 11.27 5.62 10.57 5.84 9.91V7.06H2.18C1.43 8.55 1 10.22 1 12C1 13.78 1.43 15.45 2.18 16.94L5.84 14.09Z" fill="#FBBC05"></path>
              <path d="M12 5.38C13.62 5.38 15.06 5.93 16.2 7.02L19.35 3.87C17.45 2.1 14.97 1 12 1C7.7 1 3.99 3.47 2.18 7.06L5.84 9.91C6.71 7.3 9.14 5.38 12 5.38Z" fill="#EA4335"></path>
            </svg>
            Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 border border-outline-variant rounded-lg py-3 hover:bg-surface-container-low transition-colors text-on-surface text-[14px] font-medium">
            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.152 9.076c-.05-3.328 2.721-4.945 2.846-5.023-1.545-2.256-3.95-2.56-4.802-2.603-2.04-.206-3.985 1.205-5.034 1.205-1.049 0-2.645-1.171-4.321-1.138-2.188.033-4.205 1.272-5.328 3.232-2.277 3.952-.581 9.805 1.637 13.018 1.082 1.571 2.348 3.328 4.021 3.262 1.595-.066 2.202-1.033 4.127-1.033 1.91 0 2.483 1.033 4.143 1.001 1.708-.033 2.813-1.605 3.877-3.163 1.233-1.802 1.74-3.548 1.765-3.639-.039-.016-3.398-1.303-3.447-5.183z"></path>
              <path d="M15.42 6.541c.883-1.066 1.478-2.553 1.316-4.041-1.288.052-2.836.858-3.743 1.916-.723.83-1.428 2.352-1.236 3.81 1.436.111 2.883-.717 3.663-1.685z"></path>
            </svg>
            Apple
          </button>
        </div>

        <div className="text-center mt-[12px]">
          <p className="text-[16px] text-on-surface-variant">
            Don't have an account? <Link to="/register" className="text-primary text-[14px] font-medium hover:underline">Sign Up</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
