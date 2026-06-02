"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  Zap,
  Target,
  BarChart3,
  Lightbulb,
  Shield,
  Loader2,
  Database,
} from "lucide-react";
import type {
  ReadinessResult,
  ProductScore,
  MatrixRow,
} from "@/lib/survey-types";

interface ResultsPageProps {
  readiness: ReadinessResult;
  recommendations: MatrixRow[];
  productScores: ProductScore[];
  externalDataInterests: string[];
  aiLoading: boolean;
  aiError: boolean;
}

const priorityOrder: Record<string, number> = {
  "Очень высокий": 0,
  "Высокий": 1,
  "Средний / высокий": 2,
  "Средний": 3,
};

const priorityBadgeColor: Record<string, string> = {
  "Очень высокий": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Высокий": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "Средний / высокий": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "Средний": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
};

const levelBadgeColor: Record<string, string> = {
  "Высокая готовность": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Хорошая готовность": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "Средняя готовность": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "Низкая готовность": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

interface DimensionCard {
  label: string;
  value: number;
  max: number;
  icon: React.ReactNode;
}

export default function ResultsPage({
  readiness,
  recommendations,
  productScores,
  externalDataInterests,
  aiLoading,
  aiError,
}: ResultsPageProps) {
  const dimensions: DimensionCard[] = [
    {
      label: "Чёткость задачи",
      value: readiness.dimensions.clarity,
      max: 25,
      icon: <Zap className="h-4 w-4 text-purple-500" />,
    },
    {
      label: "Решения",
      value: readiness.dimensions.solutions,
      max: 50,
      icon: <Target className="h-4 w-4 text-purple-500" />,
    },
    {
      label: "Масштаб эффекта",
      value: readiness.dimensions.scale,
      max: 15,
      icon: <BarChart3 className="h-4 w-4 text-purple-500" />,
    },
    {
      label: "Интересы",
      value: readiness.dimensions.interests,
      max: 10,
      icon: <Lightbulb className="h-4 w-4 text-purple-500" />,
    },
  ];

  const sortedRecommendations = [...recommendations]
    .sort(
      (a, b) =>
        (priorityOrder[a.priority] ?? 99) - (priorityOrder[b.priority] ?? 99)
    )
    .slice(0, 5);

  const sortedProducts = [...productScores].sort(
    (a, b) => b.score - a.score
  );
  const topProducts = sortedProducts.slice(0, 2);
  const remainingProducts = sortedProducts.slice(2);

  const explanationsList = [
    readiness.explanations.clarity,
    readiness.explanations.solutions,
    readiness.explanations.scale,
    readiness.explanations.externalData,
  ].filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up space-y-6">
      {/* 1. Header Card */}
      <Card className="gradient-bg-purple text-white rounded-xl overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-6 w-6" />
            <CardTitle className="text-xl text-white">
              Индекс готовности к ИИ
            </CardTitle>
          </div>
          <Badge className={levelBadgeColor[readiness.level] ?? ""}>
            {readiness.level}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end gap-2">
            <span className="text-6xl font-bold">{readiness.totalScore}</span>
            <span className="text-2xl font-light mb-2 text-white/80">
              /100
            </span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white/90 rounded-full transition-all duration-700"
              style={{ width: `${readiness.totalScore}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* 2. Dimension Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {dimensions.map((dim) => (
          <Card key={dim.label} className="p-4">
            <div className="flex items-center gap-2 mb-2">
              {dim.icon}
              <span className="text-sm font-medium text-muted-foreground">
                {dim.label}
              </span>
            </div>
            <div className="text-2xl font-bold mb-2">
              {dim.value}
              <span className="text-sm font-normal text-muted-foreground">
                /{dim.max}
              </span>
            </div>
            <Progress
              value={(dim.value / dim.max) * 100}
              className="h-2"
            />
          </Card>
        ))}
      </div>

      {/* 3. Explanations Card */}
      {explanationsList.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Что означают результаты</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {explanationsList.map((text, i) => (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                {text}
              </p>
            ))}
          </CardContent>
        </Card>
      )}

      {/* 4. Recommendations Card */}
      {sortedRecommendations.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Рекомендуемые решения</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {sortedRecommendations.map((rec, i) => (
              <Card key={i} className="p-4 bg-muted/50 border">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="font-semibold text-sm">{rec.block}</span>
                  <Badge
                    className={
                      priorityBadgeColor[rec.priority] ?? ""
                    }
                    variant="outline"
                  >
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  {rec.scenario}
                </p>
                {rec.marketPractice && (
                  <p className="text-xs text-muted-foreground/70 italic">
                    {rec.marketPractice}
                  </p>
                )}
              </Card>
            ))}
          </CardContent>
        </Card>
      )}

      {/* 5. Product Recommendations Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">
              Рекомендованный следующий шаг
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {aiLoading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Loader2 className="h-4 w-4 animate-spin" />
              ИИ анализирует ваши ответы...
            </div>
          )}

          {topProducts.map((product) => (
            <Card key={product.name} className="p-4 border">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-semibold">{product.name}</span>
                <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                  AI
                </Badge>
              </div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Релевантность</span>
                  <span className="font-medium">{product.score}/100</span>
                </div>
                <Progress value={product.score} className="h-2" />
              </div>
              {aiLoading ? (
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
                  <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
                  <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                </div>
              ) : (
                <>
                  {product.description && (
                    <p className="text-sm text-muted-foreground mb-2">
                      {product.description}
                    </p>
                  )}
                  {product.effect && (
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium text-foreground">
                        Эффект:
                      </span>{" "}
                      {product.effect}
                    </p>
                  )}
                  {product.action && (
                    <p className="text-sm font-medium text-primary cursor-pointer">
                      {product.action} →
                    </p>
                  )}
                </>
              )}
            </Card>
          ))}

          {aiError && (
            <p className="text-sm text-muted-foreground italic">
              Не удалось получить детальный анализ от ИИ. Рекомендации
              основаны на базовой оценке.
            </p>
          )}

          {remainingProducts.length > 0 && (
            <div className="space-y-2 pt-2 border-t">
              <span className="text-sm font-medium text-muted-foreground">
                Другие рекомендации:
              </span>
              {remainingProducts.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span>{product.name}</span>
                  <Badge variant="secondary">{product.score}/100</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 6. External Data Card */}
      {externalDataInterests.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">
                Рекомендации по внешним данным
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Эти источники данных помогут улучшить анализ ИИ и повысить
              точность рекомендаций для вашего бизнеса.
            </p>
            <div className="flex flex-wrap gap-2">
              {externalDataInterests.map((interest) => (
                <Badge key={interest} variant="outline">
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
