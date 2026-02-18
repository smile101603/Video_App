import { useState } from "react";
import { Layout } from "@/components/Layout";
import { createCheckoutSession } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { Check, Zap, Loader2, Lock, BookOpen, RotateCcw, Infinity } from "lucide-react";
import { toast } from "sonner";

export default function Paywall() {
  const { config } = useApp();
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const freeLessons = config?.freeLessonsLimit ?? 50;

  const benefits = [
    { icon: Infinity, text: "Acceso total a todas las lecciones" },
    { icon: BookOpen, text: "Vocabulario ilimitado sin restricciones" },
    { icon: RotateCcw, text: "Sistema de revisión SRS completo" },
    { icon: Zap, text: "Nuevas lecciones agregadas regularmente" },
  ];

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const { url } = await createCheckoutSession();
      setRedirecting(true);
      toast.info("Redirigiendo al pago…");
      // In production: window.location.href = url;
      setTimeout(() => {
        setRedirecting(false);
        setLoading(false);
        toast.success("(Demo) Pago simulado. El acceso se activa automáticamente tras confirmar el pago.");
      }, 2000);
    } catch {
      toast.error("Error al crear la sesión de pago.");
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="px-4 py-6 animate-fade-in max-w-sm mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <Lock size={26} className="text-primary" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground mb-2">
            Desbloquea el acceso completo
          </h1>
          <p className="text-sm text-muted-foreground">
            Las primeras <span className="font-bold text-foreground">{freeLessons} lecciones</span> son gratuitas.
            Para continuar más allá, necesitas Premium.
          </p>
        </div>

        {/* Plan card */}
        <div
          className="bg-card rounded-3xl p-6 border-2 border-primary/30 mb-5"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          {/* Badge */}
          <div className="flex items-center justify-between mb-4">
            <span className="badge-premium flex items-center gap-1.5 text-sm px-3 py-1.5">
              <Zap size={13} />
              Premium
            </span>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-foreground">Acceso total</p>
            </div>
          </div>

          {/* Benefits */}
          <ul className="space-y-3 mb-5">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon size={14} className="text-primary" />
                </div>
                <span className="text-sm text-foreground font-medium">{text}</span>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="border-t border-border my-4" />

          {/* Included */}
          <div className="space-y-2">
            {[
              "Todas las lecciones en video vertical",
              "Sistema de revisión espaciada (SRS)",
              "Progreso de vocabulario detallado",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check size={14} className="text-success shrink-0" />
                <span className="text-xs text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base mb-3"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              {redirecting ? "Redirigiendo a pago…" : "Procesando…"}
            </>
          ) : (
            <>
              <Zap size={18} />
              Desbloquear Premium
            </>
          )}
        </button>

        <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
          El acceso se activa automáticamente tras confirmar el pago.{"\n"}
          Pago procesado de forma segura por Stripe.
        </p>
      </div>
    </Layout>
  );
}
