"use client";

import { Target } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { DEVELOPMENT_PLANS } from "@/lib/survey-constants";

interface Step4PlansProps {
  value: string;
  onChange: (val: string) => void;
}

export function Step4Plans({ value, onChange }: Step4PlansProps) {
  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Планы развития</h2>
        </div>
        <p className="text-muted-foreground">
          Как вы планируете развивать бизнес?
        </p>
      </div>

      <RadioGroup value={value} onValueChange={onChange} className="grid gap-3">
        {DEVELOPMENT_PLANS.map((plan) => {
          const id = `plan-${plan.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
          const isSelected = value === plan;

          return (
            <Label key={plan} htmlFor={id} className="cursor-pointer">
              <div
                className={`p-4 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <RadioGroupItem value={plan} id={id} className="sr-only" />
                <span className="text-sm font-medium">{plan}</span>
              </div>
            </Label>
          );
        })}
      </RadioGroup>
    </div>
  );
}
