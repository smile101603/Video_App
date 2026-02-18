interface StepDotsProps {
  totalSteps: number;
  currentStep: number; // 1-based; dots up to currentStep are filled
  labels?: string[];
}

export function StepDots({ totalSteps, currentStep, labels }: StepDotsProps) {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const stepNum = i + 1;
        const filled = stepNum <= currentStep;
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <div
              className={`step-dot w-4 h-4 ${
                filled ? "step-dot--active" : "step-dot--inactive"
              }`}
              title={labels?.[i]}
            />
            {labels && (
              <span
                className={`text-[10px] font-semibold ${
                  filled ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {labels[i]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
