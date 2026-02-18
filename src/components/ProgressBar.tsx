interface ProgressBarProps {
  value: number; // 0–100
  height?: "sm" | "md" | "lg";
  label?: string;
  sublabel?: string;
  showPercent?: boolean;
}

export function ProgressBar({
  value,
  height = "md",
  label,
  sublabel,
  showPercent = false,
}: ProgressBarProps) {
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-3.5" };

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-semibold text-foreground">{label}</span>}
          {showPercent && (
            <span className="text-sm font-bold text-primary">{Math.round(value)}%</span>
          )}
        </div>
      )}
      <div className={`progress-bar-track ${heights[height]}`}>
        <div
          className={`progress-bar-fill ${heights[height]}`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {sublabel && (
        <p className="text-xs text-muted-foreground mt-1.5">{sublabel}</p>
      )}
    </div>
  );
}
