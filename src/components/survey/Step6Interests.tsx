"use client";

import { Lightbulb } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { PRESENTATION_INTERESTS } from "@/lib/survey-constants";

interface Step6InterestsProps {
  interests: string[];
  onInterestsChange: (interests: string[]) => void;
  interestsOther: string;
  onInterestsOtherChange: (val: string) => void;
}

const OTHER_KEY = "Другое";

export default function Step6Interests({
  interests,
  onInterestsChange,
  interestsOther,
  onInterestsOtherChange,
}: Step6InterestsProps) {
  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      onInterestsChange(interests.filter((i) => i !== interest));
    } else {
      onInterestsChange([...interests, interest]);
    }
  };

  const isOtherChecked = interests.includes(OTHER_KEY);

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Lightbulb className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Что вас интересует?</h2>
          <p className="text-sm text-muted-foreground">
            Какие ИИ-решения вы хотели бы рассмотреть?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {PRESENTATION_INTERESTS.map((interest) => {
          const checked = interests.includes(interest);
          return (
            <div key={interest}>
              <div
                className={`p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-3 ${
                  checked
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/30"
                }`}
                onClick={() => toggleInterest(interest)}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={(val) => {
                    if (val === true) {
                      onInterestsChange([...interests, interest]);
                    } else {
                      onInterestsChange(interests.filter((i) => i !== interest));
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="text-sm">{interest}</span>
              </div>

              {interest === OTHER_KEY && isOtherChecked && (
                <Input
                  value={interestsOther}
                  onChange={(e) => onInterestsOtherChange(e.target.value)}
                  placeholder="Укажите ваш вариант..."
                  className="mt-2"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
