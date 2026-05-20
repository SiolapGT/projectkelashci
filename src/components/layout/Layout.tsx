import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";

const NO_BOTTOM_NAV_ROUTES = ["/login", "/register", "/forgot-password"];

export function Layout() {
  const location = useLocation();
  const showBottomNav = !NO_BOTTOM_NAV_ROUTES.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-background relative selection:bg-primary-container selection:text-on-primary-container">
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto">
        <Outlet />
      </main>
      {showBottomNav && (
        <>
          <div className="h-[80px]" /> {/* Spacer for bottom nav */}
          <BottomNav />
        </>
      )}
    </div>
  );
}
