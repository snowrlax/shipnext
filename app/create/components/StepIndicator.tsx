interface StepIndicatorProps {
  currentStep: 1 | 2;
}

const STEPS = [
  { number: 1, label: "About Your Product" },
  { number: 2, label: "Style Direction" },
] as const;

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      {STEPS.map((step, i) => {
        const isActive = currentStep >= step.number;
        const isLast = i === STEPS.length - 1;

        return (
          <div key={step.number} className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  isActive ? "bg-primary" : "bg-base-300"
                }`}
              />
              <span
                className={`text-xs transition-colors ${
                  isActive
                    ? "text-base-content font-medium"
                    : "text-base-content/40"
                }`}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div
                className={`w-12 h-px transition-colors ${
                  currentStep > step.number ? "bg-primary" : "bg-base-300"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
