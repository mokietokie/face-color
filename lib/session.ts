import { AnalysisResult } from "@/lib/color-types";

const CAPTURE_KEY = "moodtone:capture";
const RESULT_KEY = "moodtone:result";
const PORTRAIT_OPT_IN_KEY = "moodtone:portrait-opt-in";

export function saveCapturedImage(image: string) {
  sessionStorage.setItem(CAPTURE_KEY, image);
}

export function getCapturedImage() {
  return sessionStorage.getItem(CAPTURE_KEY) ?? undefined;
}

export function savePortraitOptIn(enabled: boolean) {
  sessionStorage.setItem(PORTRAIT_OPT_IN_KEY, enabled ? "true" : "false");
}

export function getPortraitOptIn() {
  return sessionStorage.getItem(PORTRAIT_OPT_IN_KEY) === "true";
}

export function saveAnalysisResult(result: AnalysisResult) {
  sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function getAnalysisResult() {
  const raw = sessionStorage.getItem(RESULT_KEY);
  if (!raw) return undefined;
  try {
    return JSON.parse(raw) as AnalysisResult;
  } catch {
    return undefined;
  }
}
