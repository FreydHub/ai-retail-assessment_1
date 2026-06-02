"use client";

import { Database } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { EXTERNAL_DATA_CATEGORIES } from "@/lib/survey-constants";

interface Step7ExternalDataProps {
  selectedData: string[];
  onSelectedDataChange: (data: string[]) => void;
}

export default function Step7ExternalData({
  selectedData,
  onSelectedDataChange,
}: Step7ExternalDataProps) {
  const toggleItem = (item: string) => {
    if (selectedData.includes(item)) {
      onSelectedDataChange(selectedData.filter((d) => d !== item));
    } else {
      onSelectedDataChange([...selectedData, item]);
    }
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Database className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Внешние данные</h2>
          <p className="text-sm text-muted-foreground">
            Какие внешние данные вы готовы использовать? (выберите несколько)
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {EXTERNAL_DATA_CATEGORIES.map((category) => (
          <div key={category.id} className="space-y-3">
            <h3 className="category-header text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              {category.title}
            </h3>
            <div className="space-y-2">
              {category.items.map((item) => {
                const checked = selectedData.includes(item);
                return (
                  <div
                    key={item}
                    className={`p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-3 ${
                      checked
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                    onClick={() => toggleItem(item)}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(val) => {
                        if (val === true) {
                          onSelectedDataChange([...selectedData, item]);
                        } else {
                          onSelectedDataChange(
                            selectedData.filter((d) => d !== item)
                          );
                        }
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span className="text-sm">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
