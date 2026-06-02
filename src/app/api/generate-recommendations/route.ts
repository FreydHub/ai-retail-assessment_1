import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { answers, productScores, readinessScore, readinessLevel, clarity, solutions, scale, interests } = body;

    const zai = await ZAI.create();

    const systemPrompt = `Ты — эксперт по ИИ-трансформации ритейла. На основе ответов пользователя из опроса готовности ритейла к ИИ, сгенерируй персонализированные рекомендации для 4 продуктов.

Формат ответа — ТОЛЬКО JSON массив (без markdown, без обёрток \`\`\`json):
[
  {"name": "Название продукта", "description": "Краткое описание продукта для этого пользователя", "effect": "Ожидаемый эффект для конкретно этого бизнеса", "action": "Конкретный следующий шаг"}
]

Продукты:
1. "Диагностика и сессия по ИИ-трансформации"
2. "Разработка ИИ-агентов"
3. "Корпоративное обучение команде ИИ"
4. "Комплексный проект цифровой трансформации"

Контекст ответов:
- Сегмент: ${answers.retailSegment || "не указан"}
- Точки: ${answers.offlinePoints || "не указано"}
- Оборот: ${answers.annualTurnover || "не указан"}
- Модель продаж: ${answers.salesModel || "не указана"}
- География: ${answers.geography || "не указана"}
- Планы развития: ${answers.developmentPlans || "не указаны"}
- Выбранные задачи (${answers.selectedTasks?.length || 0}): ${answers.selectedTasks?.slice(0, 10).join(", ") || "нет"}
- Интересы: ${answers.presentationInterests?.slice(0, 5).join(", ") || "нет"}
- Внешние данные (${answers.externalDataInterests?.length || 0}): ${answers.externalDataInterests?.slice(0, 5).join(", ") || "нет"}
- Индекс готовности: ${readinessScore}/100 (${readinessLevel})
- Чёткость: ${clarity}/25, Решения: ${solutions}/50, Масштаб: ${scale}/15, Интересы: ${interests}/10

Генерируй рекомендации на русском языке. Описание и эффект — максимум 1-2 предложения. Action — конкретный призыв к действию.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: systemPrompt },
        { role: "user", content: "Сгенерируй JSON с рекомендациями для 4 продуктов на основе контекста." },
      ],
      thinking: { type: "disabled" },
    });

    const content = completion.choices[0]?.message?.content || "";

    // Try to parse JSON from the response
    let recommendations: Array<{
      name: string;
      description?: string;
      effect?: string;
      action?: string;
    }> = [];

    // Try direct parse first
    try {
      recommendations = JSON.parse(content);
    } catch {
      // Try extracting JSON from markdown code block
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          recommendations = JSON.parse(jsonMatch[0]);
        } catch {
          // Could not parse, return fallback
        }
      }
    }

    if (!Array.isArray(recommendations)) {
      recommendations = [];
    }

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error("AI recommendations error:", error);
    return NextResponse.json({ recommendations: [] }, { status: 500 });
  }
}
