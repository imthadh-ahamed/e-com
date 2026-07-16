import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CheckoutStep } from "@/types/checkout";

const STEP_LABELS: Record<CheckoutStep, string> = {
  shipping: "Shipping",
  billing: "Billing",
  delivery: "Delivery",
  payment: "Payment",
  review: "Review",
};

interface CheckoutStepperProps {
  steps: readonly CheckoutStep[];
  currentStepIndex: number;
  onStepClick?: (index: number) => void;
}

export function CheckoutStepper({ steps, currentStepIndex, onStepClick }: CheckoutStepperProps) {
  return (
    <ol className="flex items-center gap-1 overflow-x-auto sm:gap-2">
      {steps.map((step, index) => {
        const isComplete = index < currentStepIndex;
        const isActive = index === currentStepIndex;
        return (
          <li key={step} className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              disabled={!onStepClick || index > currentStepIndex}
              onClick={() => onStepClick?.(index)}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                isActive && "bg-primary text-primary-foreground",
                isComplete && "text-primary",
                !isActive && !isComplete && "text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border text-xs",
                  isActive && "border-primary-foreground",
                  isComplete && "border-primary bg-primary text-primary-foreground",
                  !isActive && !isComplete && "border-muted-foreground/40"
                )}
              >
                {isComplete ? <Check className="size-3" /> : index + 1}
              </span>
              <span className="hidden sm:inline">{STEP_LABELS[step]}</span>
            </button>
            {index < steps.length - 1 && <span className="h-px w-4 bg-border sm:w-8" />}
          </li>
        );
      })}
    </ol>
  );
}
