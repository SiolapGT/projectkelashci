import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { path: "/dashboard", label: "Home", icon: "home" },
  { path: "/analysis", label: "Analysis", icon: "analytics" },
  { path: "/wishlist", label: "Wishlist", icon: "list_alt" },
  { path: "/learning", label: "Learning", icon: "menu_book" },
  { path: "/profile", label: "Profile", icon: "person" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center py-3 pb-[env(safe-area-inset-bottom)] bg-surface border-t border-outline-variant">
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center py-1 transition-all flex-1 px-2 group cursor-pointer",
              isActive 
                ? "bg-primary-container text-on-primary-container rounded-full" 
                : "text-on-surface-variant hover:bg-surface-container-highest rounded-lg"
            )
          }
        >
          {({ isActive }) => (
            <>
              <span 
                className="material-symbols-outlined mb-1 group-active:scale-95 transition-transform duration-150"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="text-[12px] font-semibold leading-[16px]">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
