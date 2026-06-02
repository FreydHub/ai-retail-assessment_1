"use client";

import { MapPin } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { GEOGRAPHY_OPTIONS } from "@/lib/survey-constants";

interface Step3GeographyProps {
  value: string;
  onChange: (val: string) => void;
  detail: string;
  onDetailChange: (val: string) => void;
  isValid: boolean;
}

export function Step3Geography({
  value,
  onChange,
  detail,
  onDetailChange,
}: Step3GeographyProps) {
  const selectedOption = GEOGRAPHY_OPTIONS.find((opt) => opt.value === value);

  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">География присутствия</h2>
        </div>
        <p className="text-muted-foreground">
          Где работает ваш бизнес?
        </p>
      </div>

      <RadioGroup value={value} onValueChange={onChange} className="grid gap-3">
        {GEOGRAPHY_OPTIONS.map((option) => {
          const id = `geography-${option.value.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
          const isSelected = value === option.value;

          return (
            <div key={option.value}>
              <Label htmlFor={id} className="cursor-pointer">
                <div
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={id}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium">{option.value}</span>
                </div>
              </Label>
            </div>
          );
        })}
      </RadioGroup>

      {value && value !== "Офлайн-точек нет" && selectedOption?.placeholder && (
        <div className="mt-4 animate-fade-in-up">
          <Input
            placeholder={selectedOption.placeholder}
            value={detail}
            onChange={(e) => onDetailChange(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}
