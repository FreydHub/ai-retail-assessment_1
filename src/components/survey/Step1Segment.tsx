"use client";

import { Store } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RETAIL_SEGMENTS } from "@/lib/survey-constants";

interface Step1SegmentProps {
  value: string;
  onChange: (val: string) => void;
  segmentOther: string;
  onSegmentOtherChange: (val: string) => void;
}

export function Step1Segment({
  value,
  onChange,
  segmentOther,
  onSegmentOtherChange,
}: Step1SegmentProps) {
  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <Store className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Сегмент ритейла</h2>
        </div>
        <p className="text-muted-foreground">
          Выберите основной сегмент вашего бизнеса
        </p>
      </div>

      <RadioGroup value={value} onValueChange={onChange} className="grid gap-3">
        {RETAIL_SEGMENTS.map((segment) => {
          const id = `segment-${segment.replace(/[^a-zA-Zа-яА-Я0-9]/g, "-")}`;
          const isSelected = value === segment;

          return (
            <div key={segment}>
              <Label htmlFor={id} className="cursor-pointer">
                <div
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <RadioGroupItem
                    value={segment}
                    id={id}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium">{segment}</span>
                </div>
              </Label>
            </div>
          );
        })}
      </RadioGroup>

      {value === "Другое" && (
        <div className="mt-4 animate-fade-in-up">
          <Input
            placeholder="Укажите ваш сегмент"
            value={segmentOther}
            onChange={(e) => onSegmentOtherChange(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}
