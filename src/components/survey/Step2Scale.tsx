"use client";

import { BarChart3 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  OFFLINE_POINTS_OPTIONS,
  ANNUAL_TURNOVER_OPTIONS,
  SALES_MODEL_OPTIONS,
} from "@/lib/survey-constants";

interface Step2ScaleProps {
  offlinePoints: string;
  onOfflinePointsChange: (val: string) => void;
  annualTurnover: string;
  onAnnualTurnoverChange: (val: string) => void;
  salesModel: string;
  onSalesModelChange: (val: string) => void;
  isValid: boolean;
}

export function Step2Scale({
  offlinePoints,
  onOfflinePointsChange,
  annualTurnover,
  onAnnualTurnoverChange,
  salesModel,
  onSalesModelChange,
}: Step2ScaleProps) {
  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Масштаб и модель продаж</h2>
        </div>
        <p className="text-muted-foreground">
          Укажите масштаб вашего бизнеса
        </p>
      </div>

      <div className="space-y-8">
        {/* Количество офлайн-точек */}
        <div>
          <h3 className="text-base font-semibold mb-3">
            Количество офлайн-точек
          </h3>
          <RadioGroup
            value={offlinePoints}
            onValueChange={onOfflinePointsChange}
            className="grid gap-3"
          >
            {OFFLINE_POINTS_OPTIONS.map((option) => {
              const id = `offline-points-${option.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
              const isSelected = offlinePoints === option;

              return (
                <Label key={option} htmlFor={id} className="cursor-pointer">
                  <div
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem value={option} id={id} className="sr-only" />
                    <span className="text-sm font-medium">{option}</span>
                  </div>
                </Label>
              );
            })}
          </RadioGroup>
        </div>

        {/* Годовой оборот компании */}
        <div>
          <h3 className="text-base font-semibold mb-3">
            Годовой оборот компании
          </h3>
          <RadioGroup
            value={annualTurnover}
            onValueChange={onAnnualTurnoverChange}
            className="grid gap-3"
          >
            {ANNUAL_TURNOVER_OPTIONS.map((option) => {
              const id = `annual-turnover-${option.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
              const isSelected = annualTurnover === option;

              return (
                <Label key={option} htmlFor={id} className="cursor-pointer">
                  <div
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem value={option} id={id} className="sr-only" />
                    <span className="text-sm font-medium">{option}</span>
                  </div>
                </Label>
              );
            })}
          </RadioGroup>
        </div>

        {/* Модель продаж */}
        <div>
          <h3 className="text-base font-semibold mb-3">Модель продаж</h3>
          <RadioGroup
            value={salesModel}
            onValueChange={onSalesModelChange}
            className="grid gap-3"
          >
            {SALES_MODEL_OPTIONS.map((option) => {
              const id = `sales-model-${option.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
              const isSelected = salesModel === option;

              return (
                <Label key={option} htmlFor={id} className="cursor-pointer">
                  <div
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem value={option} id={id} className="sr-only" />
                    <span className="text-sm font-medium">{option}</span>
                  </div>
                </Label>
              );
            })}
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
