"use client";

import React from "react";
import { Brain, Target, Zap, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface IntroPageProps {
  onStart: () => void;
}

const features = [
  {
    icon: Brain,
    title: "Персональная оценка",
    description: "ИИ-анализ вашей готовности к технологиям",
  },
  {
    icon: Target,
    title: "Конкретные рекомендации",
    description: "План действий и решения для вашего бизнеса",
  },
  {
    icon: Zap,
    title: "Готовность за 5 минут",
    description: "Быстрая оценка без сложных форм",
  },
];

const expectations = [
  "8 шагов с вопросами о вашем бизнесе",
  "Оценка по 4 ключевым измерениям",
  "Персонализированные рекомендации по ИИ-решениям",
  "Подбор оптимальных продуктов и сервисов",
];

export default function IntroPage({ onStart }: IntroPageProps) {
  return (
    <div className="animate-fade-in-up mx-auto flex max-w-2xl flex-col items-center px-4 py-12">
      {/* Hero icon */}
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg">
        <Brain className="h-12 w-12 text-white" />
      </div>

      {/* Title */}
      <h1 className="gradient-text-purple mb-4 text-center text-3xl font-bold leading-tight sm:text-4xl">
        Оцените готовность вашего ритейла к ИИ
      </h1>

      {/* Subtitle */}
      <p className="mb-10 text-center text-base text-muted-foreground sm:text-lg">
        Ответьте на 8 вопросов и получите персонализированную оценку
        готовности вашего бизнеса к внедрению искусственного интеллекта
      </p>

      {/* Feature cards */}
      <div className="mb-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="border-border/50 bg-card/50 transition-shadow hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* What to expect section */}
      <div className="mb-10 w-full rounded-xl border border-border/50 bg-muted/30 px-6 py-6 sm:px-8 sm:py-8">
        <h2 className="mb-5 text-lg font-semibold">Что вас ждёт:</h2>
        <ul className="flex flex-col gap-3">
          {expectations.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Start button */}
      <Button size="lg" className="h-12 px-10 text-base font-semibold" onClick={onStart}>
        Начать оценку →
      </Button>
    </div>
  );
}
