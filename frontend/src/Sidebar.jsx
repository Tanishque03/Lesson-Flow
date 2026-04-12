import { NavLink, useLocation } from "react-router-dom";
import { routesConfig } from "./routes.config.jsx";

export default function Sidebar({ isOpen, onToggle }) {
  console.log("onToggle received:", typeof onToggle);
  const location = useLocation();

  const isActive = (route) => {
    if (route.path === "/") return location.pathname === "/";
    return location.pathname.startsWith(route.path);
  };

  return (
    <aside
      className={`
        flex flex-col h-screen
        bg-sidebar text-sidebar-foreground
        border-r border-sidebar-border
        transition-all duration-300 overflow-hidden shrink-0
        ${isOpen ? "w-56" : "w-14"}
      `}
    >
      {/* Logo */}
      <button
        onClick={onToggle}
        className="flex items-center gap-3 px-3 h-14 w-full border-b border-sidebar-border hover:bg-sidebar-accent transition-colors"
>
        <div className="w-7 h-7 min-w-[28px] shrink-0 bg-sidebar-primary rounded-lg flex items-center justify-center cursor-pointer">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" />
            <rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
            <rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
            <rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" opacity="0.3" />
          </svg>
        </div>
      {isOpen && (
        <span className="text-sm font-medium text-sidebar-foreground whitespace-nowrap">
          LessonFlow
        </span>
  )}
</button>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {routesConfig.map((route) => (
          <NavLink
            key={route.name}
            to={route.path}
            end={route.path === "/"}
            className={`
              flex items-center gap-2.5 px-2 py-2 rounded-md
              text-sm transition-colors
              ${isActive(route)
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }
            `}
          >
            <span className="min-w-4.5 flex items-center justify-center">
              {route.icon}
            </span>
            {isOpen && (
              <span className="flex-1 whitespace-nowrap">{route.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-sidebar-border p-2">
        <div className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-sidebar-accent cursor-pointer transition-colors">
          <div
            className="w-7 h-7 min-w-7 rounded-full flex items-center justify-center text-xs font-medium"
            style={{
              background: "var(--sidebar-primary)",
              color: "var(--sidebar-primary-foreground)",
            }}
          >
            AK
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-sidebar-foreground leading-tight truncate">
                Arjun Kumar
              </p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}