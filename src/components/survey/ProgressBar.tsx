"use client";

import React from "react";
import {
  Store,
  BarChart3,
  MapPin,
  Target,
  Zap,
  Lightbulb,
  Database,
  UserCircle,
  Check,
} from "lucide-react";

interface StepDefinition {
  id: number;
  title: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const STEPS: StepDefinition[] = [
  { id: 1, title: "Сегмент", icon: Store },
  { id: 2, title: "Масштаб", icon: BarChart3 },
  { id: 3, title: "География", icon: MapPin },
  { id: 4, title: "Планы", icon: Target },
  { id: 5, title: "Задачи", icon: Zap },
  { id: 6, title: "Интересы", icon: Lightbulb },
  { id: 7, title: "Данные", icon: Database },
  { id: 8, title: "Контакты", icon: UserCircle },
];

interface ProgressBarProps {
  currentStep: number;
  totalSteps?: number;
}

export default function ProgressBar({
  currentStep,
  totalSteps = 8,
}: ProgressBarProps) {
  return (
    <div className="w-full px-2 py-4">
      {/* Progress percentage bar */}
      <div className="relative mb-2 h-1 w-full rounded-full bg-muted">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-green-500 transition-all duration-500 ease-out"
          style={{
            width: `${Math.max(((currentStep - 1) / (totalSteps - 1)) * 100, 0)}%`,
          }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex w-full items-start justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isFuture = step.id > currentStep;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.id}>
              {/* Connecting line */}
              {index > 0 && (
                <div className="relative mt-3 hidden flex-1 sm:block">
                  <div className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-muted" />
                  <div
                    className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-green-500 transition-all duration-500"
                    style={{
                      width: isCompleted || isCurrent ? "100%" : "0%",
                    }}
                  />
                </div>
              )}

              {/* Step circle */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-8 sm:w-8 ${
                    isCompleted
                      ? "border-green-500 bg-green-500 text-white"
                      : isCurrent
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/30 bg-background text-muted-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                </div>

                {/* Title — hidden on mobile */}
                <span
                  className={`hidden text-center text-xs sm:block ${
                    isCurrent
                      ? "font-bold text-primary"
                      : isCompleted
                        ? "text-green-600"
                        : "text-muted-foreground"
                  }`}
                >
                  {step.title}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
