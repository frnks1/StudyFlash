import { ReactNode } from "react";
import { MobileNav } from "./MobileNav";

interface MobileLayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export function MobileLayout({ children, showNav = true }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
      <main className={showNav ? "pb-20" : ""}>{children}</main>
      {showNav && <MobileNav />}
    </div>
  );
}
