import * as React from "react";
import { useNavigate, Link } from "react-router-dom";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function TopBar({ title, showBack, rightAction }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant flex justify-between items-center w-full px-5 h-16 shrink-0">
      {showBack ? (
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors active:scale-95"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      ) : (
        <button className="text-primary hover:bg-surface-container-low transition-colors p-2 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>account_balance_wallet</span>
        </button>
      )}

      <h1 className="flex-1 text-center text-[22px] font-semibold leading-[28px] text-primary tracking-tight">
        {title}
      </h1>

      {rightAction ? (
        <div className="w-10 h-10 flex items-center justify-center">{rightAction}</div>
      ) : (
        showBack ? (
          <div className="w-10" /> 
        ) : (
          <Link to="/notifications" className="text-primary hover:bg-surface-container-low transition-colors p-2 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
          </Link>
        )
      )}
    </header>
  );
}
