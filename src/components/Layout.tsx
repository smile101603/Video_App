import { useState, ReactNode } from "react";
import { TopBar } from "./TopBar";
import { Drawer } from "./Drawer";
import { useApp } from "@/context/AppContext";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { config, isPremium } = useApp();

  return (
    <div className="screen-container max-w-lg mx-auto relative">
      <TopBar
        onMenuClick={() => setDrawerOpen(true)}
        appName={config?.appName ?? "LinguaClip"}
        isPremium={isPremium}
      />
      <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main className="pb-8">{children}</main>
    </div>
  );
}
