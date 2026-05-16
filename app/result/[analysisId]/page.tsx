"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { ResultPage } from "@/components/ResultPage";
import { AnalysisResult, summerMistResult } from "@/lib/color-types";
import { getAnalysisResult } from "@/lib/session";

export default function ResultRoute() {
  const [result, setResult] = useState<AnalysisResult>(summerMistResult);

  useEffect(() => {
    const saved = getAnalysisResult();
    if (saved) setResult(saved);
  }, []);

  return (
    <>
      <AppHeader />
      <ResultPage result={result} />
    </>
  );
}
