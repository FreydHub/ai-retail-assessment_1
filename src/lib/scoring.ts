import {
  SurveyAnswers,
  ProductScore,
  ReadinessResult,
  CommercialResult,
} from "./survey-types";
import { INTEREST_TO_TASK_MAP } from "./survey-constants";
import {
  getMatchingMatrixRows,
  getSolutionStatus,
  MATRIX_DATA,
} from "./matrix-data";

export function calculateReadiness(answers: SurveyAnswers): ReadinessResult {
  const clarity = calculateClarity(answers.selectedTasks.length);
  const solutions = calculateSolutions(answers.selectedTasks);
  const scale = calculateScale(answers);
  const interests = calculateInterests(answers);

  const totalScore = clarity + solutions + scale + interests;

  let level: string;
  let levelColor: string;

  if (totalScore >= 75) {
    level = "Высокая готовность";
    levelColor = "text-green-600";
  } else if (totalScore >= 55) {
    level = "Хорошая готовность";
    levelColor = "text-blue-600";
  } else if (totalScore >= 35) {
    level = "Средняя готовность";
    levelColor = "text-yellow-600";
  } else {
    level = "Низкая готовность";
    levelColor = "text-red-600";
  }

  const explanations = generateExplanations(clarity, solutions, scale, answers);

  return {
    totalScore,
    level,
    levelColor,
    dimensions: {
      clarity,
      solutions,
      scale,
      interests,
    },
    explanations,
  };
}

function calculateClarity(taskCount: number): number {
  if (taskCount >= 1 && taskCount <= 3) return 25;
  if (taskCount >= 4 && taskCount <= 6) return 20;
  if (taskCount >= 7 && taskCount <= 10) return 14;
  return 8;
}

function calculateSolutions(selectedTasks: string[]): number {
  const matchingRows = getMatchingMatrixRows(selectedTasks);
  if (matchingRows.length === 0) return 0;

  let maxOriginalScore = 0;
  for (const row of matchingRows) {
    const status = getSolutionStatus(row.priority);
    if (status.score > maxOriginalScore) {
      maxOriginalScore = status.score;
    }
  }

  return Math.round((maxOriginalScore / 30) * 50);
}

function calculateScale(answers: SurveyAnswers): number {
  let pointsScore = 0;
  if (["21–100 точек", "101–500 точек", "Более 500 точек"].includes(answers.offlinePoints)) {
    pointsScore = 7;
  } else if (["6–20 точек"].includes(answers.offlinePoints)) {
    pointsScore = 5;
  } else if (["1–5 точек"].includes(answers.offlinePoints)) {
    pointsScore = 3;
  } else {
    pointsScore = 1;
  }

  let turnoverScore = 0;
  if (
    [
      "1-5 млрд рублей",
      "5-10 млрд рублей",
      "10-50 млрд рублей",
      "Более 50 млрд рублей",
    ].includes(answers.annualTurnover)
  ) {
    turnoverScore = 5;
  } else if (
    ["500 млн - 1 млрд рублей", "50-500 млн рублей"].includes(answers.annualTurnover)
  ) {
    turnoverScore = 3;
  } else {
    turnoverScore = 2;
  }

  let geoScore = 0;
  if (["Федеральная сеть", "Международное присутствие"].includes(answers.geography)) {
    geoScore = 3;
  } else if (["Несколько регионов", "Один регион"].includes(answers.geography)) {
    geoScore = 2;
  } else {
    geoScore = 1;
  }

  return pointsScore + turnoverScore + geoScore;
}

function calculateInterests(answers: SurveyAnswers): number {
  if (answers.presentationInterests.length === 0) return 0;

  const taskSet = new Set(answers.selectedTasks);
  for (const interest of answers.presentationInterests) {
    if (interest === "Другое") continue;
    const mappedTasks = INTEREST_TO_TASK_MAP[interest];
    if (!mappedTasks || mappedTasks.length === 0) {
      // "Омниканальная аналитика" always counts as a match
      return 10;
    }
    for (const task of mappedTasks) {
      if (taskSet.has(task)) {
        return 10;
      }
    }
  }

  return 6;
}

function generateExplanations(
  clarity: number,
  solutions: number,
  scale: number,
  answers: SurveyAnswers
): { clarity: string; solutions: string; scale: string; externalData: string } {
  let clarityText: string;
  if (clarity === 25) {
    clarityText = "Бизнес-задача чётко сформулирована и сфокусирована";
  } else if (clarity === 0) {
    clarityText = "Бизнес-задача пока не определена";
  } else {
    clarityText = "Бизнес-задачу можно сузить для более точного решения";
  }

  let solutionsText: string;
  if (solutions >= 42) {
    solutionsText = "Есть готовые ИИ-решения для ваших задач";
  } else if (solutions >= 33) {
    solutionsText = "ИИ-решения можно адаптировать под ваши потребности";
  } else if (solutions >= 17) {
    solutionsText = "Решения потребуют дополнительной проработки";
  } else {
    solutionsText = "Готовые решения не найдены, необходима кастомная разработка";
  }

  let scaleText: string;
  if (scale >= 12) {
    scaleText = "Значительный эффект от внедрения благодаря масштабу бизнеса";
  } else if (scale >= 8) {
    scaleText = "Ощутимый эффект от внедрения, подходящий масштаб для пилота";
  } else {
    scaleText = "Пилотный проект может быть полезен для оценки потенциала";
  }

  let externalDataText = "";
  if (answers.externalDataInterests.length >= 5) {
    externalDataText =
      "Широкий интерес к внешним данным указывает на зрелый подход к принятию решений и высокий потенциал ИИ-инструментов.";
  }

  return {
    clarity: clarityText,
    solutions: solutionsText,
    scale: scaleText,
    externalData: externalDataText,
  };
}

export function calculateProductScores(answers: SurveyAnswers): ProductScore[] {
  const taskCount = answers.selectedTasks.length;
  const extDataCount = answers.externalDataInterests.length;
  const interestCount = answers.presentationInterests.length;

  // Product 1: Диагностика и сессия по ИИ-трансформации
  let p1 = 0;
  if (taskCount >= 8) p1 += 35;
  else if (taskCount >= 5) p1 += 25;
  else if (taskCount >= 3) p1 += 15;
  else p1 += 5;
  p1 += Math.min(extDataCount * 4, 20);
  if (["21–100 точек", "101–500 точек", "Более 500 точек"].includes(answers.offlinePoints))
    p1 += 20;
  else if (["6–20 точек"].includes(answers.offlinePoints)) p1 += 15;
  else p1 += 8;
  if (["Федеральная сеть", "Международное присутствие"].includes(answers.geography)) p1 += 15;
  else if (["Несколько регионов"].includes(answers.geography)) p1 += 10;
  else p1 += 5;
  if (interestCount >= 5) p1 += 10;
  else if (interestCount >= 3) p1 += 5;
  p1 = Math.min(p1, 100);

  // Product 2: Разработка ИИ-агентов
  let p2 = 0;
  if (taskCount >= 1 && taskCount <= 3) p2 += 35;
  else if (taskCount >= 4 && taskCount <= 6) p2 += 25;
  else p2 += 15;
  if (
    [
      "Преимущественно онлайн, офлайн есть как дополнительный канал",
      "Только онлайн",
    ].includes(answers.salesModel)
  )
    p2 += 20;
  else p2 += 10;
  if (
    [
      "Активно открывать новые офлайн-точки",
      "Усиливать онлайн-продажи без активного развития офлайн-сети",
    ].includes(answers.developmentPlans)
  )
    p2 += 20;
  else p2 += 8;
  if (interestCount >= 2 && interestCount <= 4) p2 += 15;
  else if (interestCount >= 5) p2 += 10;
  else p2 += 5;
  p2 = Math.min(p2, 100);

  // Product 3: Корпоративное обучение команде ИИ
  let p3 = 0;
  if (interestCount >= 5) p3 += 25;
  else if (interestCount >= 3) p3 += 18;
  else p3 += 10;
  if (taskCount >= 1 && taskCount <= 3) p3 += 30;
  else if (taskCount >= 4 && taskCount <= 6) p3 += 22;
  else if (taskCount >= 7) p3 += 15;
  else p3 += 5;
  if (["Нет офлайн-точек", "1–5 точек"].includes(answers.offlinePoints)) p3 += 25;
  else if (["6–20 точек"].includes(answers.offlinePoints)) p3 += 20;
  else p3 += 10;
  p3 += Math.min(extDataCount * 4, 20);
  p3 = Math.min(p3, 100);

  // Product 4: Комплексный проект цифровой трансформации
  let p4 = 0;
  if (["101–500 точек", "Более 500 точек"].includes(answers.offlinePoints)) p4 += 25;
  else if (["21–100 точек"].includes(answers.offlinePoints)) p4 += 15;
  else p4 += 5;
  if (
    [
      "1-5 млрд рублей",
      "5-10 млрд рублей",
      "10-50 млрд рублей",
      "Более 50 млрд рублей",
    ].includes(answers.annualTurnover)
  )
    p4 += 15;
  else if (["500 млн - 1 млрд рублей"].includes(answers.annualTurnover)) p4 += 10;
  else p4 += 3;
  if (
    [
      "Активно открывать новые офлайн-точки",
      "Одновременно развивать офлайн-точки и онлайн-продажи",
    ].includes(answers.developmentPlans)
  )
    p4 += 25;
  else p4 += 8;
  if (taskCount >= 6) p4 += 15;
  else if (taskCount >= 3) p4 += 8;
  else p4 += 3;
  p4 += Math.min(extDataCount * 3, 15);
  p4 = Math.min(p4, 100);

  return [
    {
      name: "Диагностика и сессия по ИИ-трансформации",
      score: p1,
      description: "Персонализированная диагностика готовности компании к внедрению ИИ с экспертом",
      effect: "Определите приоритетные направления и получите конкретный план действий",
      action: "Запишитесь на бесплатную диагностическую сессию с нашим экспертом",
    },
    {
      name: "Разработка ИИ-агентов",
      score: p2,
      description: "Создание специализированных ИИ-агентов для автоматизации ключевых процессов",
      effect: "Автоматизация до 40% рутинных аналитических задач",
      action: "Обсудите создание ИИ-агента для ваших задач",
    },
    {
      name: "Корпоративное обучение команде ИИ",
      score: p3,
      description: "Программа обучения команды работе с ИИ-инструментами и их интеграции в процессы",
      effect: "Повышение эффективности команды на 30% за счёт освоения ИИ",
      action: "Получите программу обучения, адаптированную под ваш бизнес",
    },
    {
      name: "Комплексный проект цифровой трансформации",
      score: p4,
      description: "Полный цикл цифровой трансформации компании с внедрением ИИ-решений",
      effect: "Трансформация бизнес-процессов и значительный рост эффективности",
      action: "Запланируйте стратегическую сессию по цифровой трансформации",
    },
  ];
}

export function calculateCommercial(answers: SurveyAnswers): CommercialResult {
  const pointsMap: Record<string, number> = {
    "Нет офлайн-точек": 5,
    "1–5 точек": 10,
    "6–20 точек": 18,
    "21–100 точек": 25,
    "101–500 точек": 30,
    "Более 500 точек": 35,
  };

  const turnoverMap: Record<string, number> = {
    "До 50 млн рублей": 10,
    "50-500 млн рублей": 20,
    "500 млн - 1 млрд рублей": 28,
    "1-5 млрд рублей": 33,
    "5-10 млрд рублей": 35,
    "10-50 млрд рублей": 37,
    "Более 50 млрд рублей": 40,
  };

  const plansMap: Record<string, number> = {
    "Активно открывать новые офлайн-точки": 30,
    "Усиливать онлайн-продажи без активного развития офлайн-сети": 18,
    "Одновременно развивать офлайн-точки и онлайн-продажи": 28,
    "Сохранять текущую модель и повышать эффективности действующих каналов": 16,
    "Сокращать офлайн-присутствие и перераспределять фокус в онлайн": 12,
    "Сокращать сеть / бизнес-присутствие в целом": 5,
  };

  const score =
    (pointsMap[answers.offlinePoints] || 0) +
    (turnoverMap[answers.annualTurnover] || 0) +
    (plansMap[answers.developmentPlans] || 0);

  let level: string;
  if (score >= 80) level = "Высокий";
  else if (score >= 60) level = "Хороший";
  else if (score >= 40) level = "Средний";
  else level = "Низкий";

  return { score, level };
}
