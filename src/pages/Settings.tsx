import { Layout } from "@/components/Layout";
import { useApp } from "@/context/AppContext";
import { Globe, Sun, ChevronRight, User, Info } from "lucide-react";

export default function Settings() {
  const { user, isPremium } = useApp();

  return (
    <Layout>
      <div className="px-4 py-5 animate-fade-in">
        <h1 className="text-2xl font-extrabold text-foreground mb-5">Configuración</h1>

        {/* User card */}
        {user && (
          <div
            className="bg-card rounded-2xl p-4 border border-border mb-5 flex items-center gap-3"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
              <User size={22} className="text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
            <span className={isPremium ? "badge-premium" : "badge-free"}>
              {isPremium ? "Premium" : "Gratis"}
            </span>
          </div>
        )}

        {/* Settings sections */}
        <div className="space-y-3">
          {/* Language section */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="px-4 py-2.5 border-b border-border">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Idioma de la app
              </p>
            </div>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Idioma</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Español</span>
                <ChevronRight size={16} className="text-muted-foreground opacity-40" />
              </div>
            </div>
            <div className="px-4 pb-3">
              <p className="text-xs text-muted-foreground pl-7">
                Solo Español disponible en esta versión.
              </p>
            </div>
          </div>

          {/* Theme section */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="px-4 py-2.5 border-b border-border">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Apariencia
              </p>
            </div>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Sun size={18} className="text-warning" />
                <span className="text-sm font-semibold text-foreground">Tema</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Claro</span>
                <ChevronRight size={16} className="text-muted-foreground opacity-40" />
              </div>
            </div>
            <div className="px-4 pb-3">
              <p className="text-xs text-muted-foreground pl-7">
                Modo oscuro disponible próximamente.
              </p>
            </div>
          </div>

          {/* App info */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="px-4 py-2.5 border-b border-border">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Sobre la app
              </p>
            </div>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <Info size={18} className="text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">LinguaClip</p>
                <p className="text-xs text-muted-foreground">Versión 1.0.0 · MVP</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
