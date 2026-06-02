"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import IntroPage from "@/components/survey/IntroPage";
import ProgressBar from "@/components/survey/ProgressBar";
import { Step1Segment } from "@/components/survey/Step1Segment";
import { Step2Scale } from "@/components/survey/Step2Scale";
import { Step3Geography } from "@/components/survey/Step3Geography";
import { Step4Plans } from "@/components/survey/Step4Plans";
import Step5Tasks from "@/components/survey/Step5Tasks";
import Step6Interests from "@/components/survey/Step6Interests";
import Step7ExternalData from "@/components/survey/Step7ExternalData";
import Step8Contacts from "@/components/survey/Step8Contacts";
import ResultsPage from "@/components/survey/ResultsPage";
import {
  SurveyAnswers,
  ReadinessResult,
  ProductScore,
  MatrixRow,
} from "@/lib/survey-types";
import { calculateReadiness, calculateProductScores, calculateCommercial } from "@/lib/scoring";
import { getMatchingMatrixRows } from "@/lib/matrix-data";

type Phase = "intro" | "step1" | "step2" | "step3" | "step4" | "step5" | "step6" | "step7" | "step8" | "results";

const initialAnswers: SurveyAnswers = {
  companyName: "",
  role: "",
  roleOther: "",
  retailSegment: "",
  segmentOther: "",
  offlinePoints: "",
  annualTurnover: "",
  salesModel: "",
  geography: "",
  geographyDetail: "",
  developmentPlans: "",
  selectedTasks: [],
  tasksOther: {},
  presentationInterests: [],
  interestsOther: "",
  externalDataInterests: [],
  contactName: "",
  contactMethod: "",
  contactValue: "",
};

export default function SurveyPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<SurveyAnswers>(initialAnswers);
  const [readiness, setReadiness] = useState<ReadinessResult | null>(null);
  const [productScores, setProductScores] = useState<ProductScore[]>([]);
  const [recommendations, setRecommendations] = useState<MatrixRow[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const currentStep = phase.startsWith("step") ? parseInt(phase.replace("step", "")) : 0;

  const scrollToTop = useCallback(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Validation helpers
  const isStepValid = useCallback((): boolean => {
    switch (phase) {
      case "step1":
        return answers.retailSegment !== "" && !(answers.retailSegment === "Другое" && !answers.segmentOther.trim());
      case "step2":
        return answers.offlinePoints !== "" && answers.annualTurnover !== "" && answers.salesModel !== "";
      case "step3":
        if (answers.geography === "") return false;
        if (answers.geography !== "Офлайн-точек нет" && !answers.geographyDetail.trim()) return false;
        return true;
      case "step4":
        return answers.developmentPlans !== "";
      case "step5":
        return true; // Checkbox step — always can proceed
      case "step6":
        return true;
      case "step7":
        return true;
      case "step8":
        return (
          answers.contactName.length >= 2 &&
          !/\d/.test(answers.contactName) &&
          answers.contactMethod !== "" &&
          answers.contactValue.trim().length > 0
        );
      default:
        return true;
    }
  }, [phase, answers]);

  const goNext = useCallback(() => {
    if (phase === "step8") return;
    const nextPhase = `step${currentStep + 1}` as Phase;
    setPhase(nextPhase);
    scrollToTop();
  }, [phase, currentStep, scrollToTop]);

  const goBack = useCallback(() => {
    if (currentStep <= 1) return;
    const prevPhase = `step${currentStep - 1}` as Phase;
    setPhase(prevPhase);
    scrollToTop();
  }, [currentStep, scrollToTop]);

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);

    // Calculate results immediately
    const readinessResult = calculateReadiness(answers);
    const products = calculateProductScores(answers);
    const commercialResult = calculateCommercial(answers);
    const matchingRows = getMatchingMatrixRows(answers.selectedTasks);

    setReadiness(readinessResult);
    setProductScores(products);
    setRecommendations(matchingRows);
    setAiLoading(true);
    setAiError(false);

    // Build sheets payload
    const roleValue = answers.role === "Другое" ? answers.roleOther : answers.role;
    const segmentValue = answers.retailSegment === "Другое" ? answers.segmentOther : answers.retailSegment;

    const sortedProducts = [...products].sort((a, b) => b.score - a.score);
    const sheetsPayload = {
      contactName: answers.contactName,
      contactMethod: answers.contactMethod,
      contactValue: answers.contactValue,
      companyName: answers.companyName,
      role: roleValue,
      retailSegment: segmentValue,
      offlinePoints: answers.offlinePoints,
      annualTurnover: answers.annualTurnover,
      salesModel: answers.salesModel,
      geography: answers.geography,
      geographyDetail: answers.geographyDetail,
      developmentPlans: answers.developmentPlans,
      selectedTasks: answers.selectedTasks.join("; "),
      tasksOther: Object.values(answers.tasksOther).filter(Boolean).join("; "),
      presentationInterests: answers.presentationInterests.join("; "),
      interestsOther: answers.interestsOther,
      externalDataInterests: answers.externalDataInterests.join("; "),
      readinessScore: readinessResult.totalScore,
      readinessLevel: readinessResult.level,
      commercialScore: commercialResult.score,
      commercialLevel: commercialResult.level,
      topProduct: sortedProducts[0]?.name || "",
      topProductScore: sortedProducts[0]?.score || 0,
      secondProduct: sortedProducts[1]?.name || "",
      secondProductScore: sortedProducts[1]?.score || 0,
    };

    const aiPayload = {
      answers,
      productScores: products,
      readinessScore: readinessResult.totalScore,
      readinessLevel: readinessResult.level,
      clarity: readinessResult.dimensions.clarity,
      solutions: readinessResult.dimensions.solutions,
      scale: readinessResult.dimensions.scale,
      interests: readinessResult.dimensions.interests,
    };

    // Fire both requests in parallel
    const sheetsPromise = fetch("/api/sheets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sheetsPayload),
    }).catch(() => {});

    const aiPromise = fetch("/api/generate-recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aiPayload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.recommendations)) {
          setProductScores((prev) => {
            return prev.map((p) => {
              const match = data.recommendations.find(
                (r: { name: string; description?: string; effect?: string; action?: string }) =>
                  r.name === p.name && (r.description || r.effect || r.action)
              );
              if (match) {
                return {
                  ...p,
                  description: match.description || p.description,
                  effect: match.effect || p.effect,
                  action: match.action || p.action,
                };
              }
              return p;
            });
          });
        }
      })
      .catch(() => {
        setAiError(true);
      })
      .finally(() => {
        setAiLoading(false);
      });

    await Promise.all([sheetsPromise, aiPromise]);
    setSubmitting(false);
    setPhase("results");
    scrollToTop();
  }, [submitting, answers, scrollToTop]);

  return (
    <div ref={topRef} className="min-h-screen flex flex-col bg-background">
      <main className="flex-1">
        {phase === "intro" && (
          <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
            <IntroPage onStart={() => { setPhase("step1"); scrollToTop(); }} />
          </div>
        )}

        {phase !== "intro" && phase !== "results" && (
          <div className="max-w-2xl mx-auto px-4 py-6">
            <ProgressBar currentStep={currentStep} />
            <div className="mt-8 mb-6">
              {phase === "step1" && (
                <Step1Segment
                  value={answers.retailSegment}
                  onChange={(val) => setAnswers((a) => ({ ...a, retailSegment: val }))}
                  segmentOther={answers.segmentOther}
                  onSegmentOtherChange={(val) => setAnswers((a) => ({ ...a, segmentOther: val }))}
                />
              )}
              {phase === "step2" && (
                <Step2Scale
                  offlinePoints={answers.offlinePoints}
                  onOfflinePointsChange={(val) => setAnswers((a) => ({ ...a, offlinePoints: val }))}
                  annualTurnover={answers.annualTurnover}
                  onAnnualTurnoverChange={(val) => setAnswers((a) => ({ ...a, annualTurnover: val }))}
                  salesModel={answers.salesModel}
                  onSalesModelChange={(val) => setAnswers((a) => ({ ...a, salesModel: val }))}
                  isValid={isStepValid()}
                />
              )}
              {phase === "step3" && (
                <Step3Geography
                  value={answers.geography}
                  onChange={(val) => setAnswers((a) => ({ ...a, geography: val, geographyDetail: "" }))}
                  detail={answers.geographyDetail}
                  onDetailChange={(val) => setAnswers((a) => ({ ...a, geographyDetail: val }))}
                  isValid={isStepValid()}
                />
              )}
              {phase === "step4" && (
                <Step4Plans
                  value={answers.developmentPlans}
                  onChange={(val) => setAnswers((a) => ({ ...a, developmentPlans: val }))}
                />
              )}
              {phase === "step5" && (
                <Step5Tasks
                  selectedTasks={answers.selectedTasks}
                  onSelectedTasksChange={(tasks) => setAnswers((a) => ({ ...a, selectedTasks: tasks }))}
                  tasksOther={answers.tasksOther}
                  onTasksOtherChange={(others) => setAnswers((a) => ({ ...a, tasksOther: others }))}
                />
              )}
              {phase === "step6" && (
                <Step6Interests
                  interests={answers.presentationInterests}
                  onInterestsChange={(interests) => setAnswers((a) => ({ ...a, presentationInterests: interests }))}
                  interestsOther={answers.interestsOther}
                  onInterestsOtherChange={(val) => setAnswers((a) => ({ ...a, interestsOther: val }))}
                />
              )}
              {phase === "step7" && (
                <Step7ExternalData
                  selectedData={answers.externalDataInterests}
                  onSelectedDataChange={(data) => setAnswers((a) => ({ ...a, externalDataInterests: data }))}
                />
              )}
              {phase === "step8" && (
                <Step8Contacts
                  contactName={answers.contactName}
                  onContactNameChange={(val) => setAnswers((a) => ({ ...a, contactName: val }))}
                  contactMethod={answers.contactMethod}
                  onContactMethodChange={(val) => setAnswers((a) => ({ ...a, contactMethod: val, contactValue: "" }))}
                  contactValue={answers.contactValue}
                  onContactValueChange={(val) => setAnswers((a) => ({ ...a, contactValue: val }))}
                  companyName={answers.companyName}
                  onCompanyNameChange={(val) => setAnswers((a) => ({ ...a, companyName: val }))}
                  role={answers.role}
                  onRoleChange={(val) => setAnswers((a) => ({ ...a, role: val }))}
                  roleOther={answers.roleOther}
                  onRoleOtherChange={(val) => setAnswers((a) => ({ ...a, roleOther: val }))}
                  isValid={isStepValid()}
                />
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-4 pb-8">
              {currentStep > 1 ? (
                <Button variant="outline" onClick={goBack} className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Назад
                </Button>
              ) : (
                <div />
              )}

              {phase === "step8" ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!isStepValid() || submitting}
                  className="gap-2 min-w-[200px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Отправка...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Отправить и получить результаты
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={goNext} disabled={!isStepValid()} className="gap-2">
                  Далее
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        )}

        {phase === "results" && readiness && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <ResultsPage
              readiness={readiness}
              recommendations={recommendations}
              productScores={productScores}
              externalDataInterests={answers.externalDataInterests}
              aiLoading={aiLoading}
              aiError={aiError}
            />
          </div>
        )}
      </main>

      {/* Sticky footer */}
      <footer className="mt-auto py-4 text-center text-xs text-muted-foreground border-t">
        © {new Date().getFullYear()} AI Retail Readiness Assessment
      </footer>
    </div>
  );
}
