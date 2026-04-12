import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
// import { Menu } from "lucide-react";
import Sidebar from "./Sidebar.jsx";

function usePageTitle() {
  const { pathname } = useLocation();
  if (pathname === "/") return "Home";
  const segment = pathname.split("/").filter(Boolean).at(-1);
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

export default function Layout() {
  const [isOpen, setIsOpen] = useState(true);
  const pageTitle = usePageTitle();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar isOpen={isOpen} onToggle={() => setIsOpen((prev) => !prev)} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="h-14 min-h-14 bg-card border-b border-border flex items-center px-4 gap-3">
          <span className="text-sm font-medium text-foreground">{pageTitle}</span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}


{/* <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Menu size={18} />
          </button> */}