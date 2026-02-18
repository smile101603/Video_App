import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
        <AlertCircle size={28} className="text-destructive" />
      </div>
      <p className="text-base font-semibold text-foreground mb-1">Algo salió mal</p>
      <p className="text-sm text-muted-foreground mb-6">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary flex items-center gap-2 text-sm">
          <RefreshCw size={16} />
          Reintentar
        </button>
      )}
    </div>
  );
}
