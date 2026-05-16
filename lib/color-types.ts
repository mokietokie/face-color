export type ColorTypeId = "spring-glow" | "summer-mist" | "autumn-muse" | "winter-icon";

export type ColorToken = {
  name: string;
  koreanName: string;
  hex: string;
  role: "BEST FACE" | "TOP" | "POINT" | "BASE" | "DARK";
  description: string;
  commerceTags: string[];
};

export type AnalysisResult = {
  analysisId: string;
  typeId: ColorTypeId;
  confidence: number;
  title: string;
  subtitle: string;
  summary: string;
  palette: ColorToken[];
  scores: {
    cool: number;
    warm: number;
    bright: number;
    muted: number;
    contrast: number;
  };
  observations: string[];
  recommendations: {
    lips: string[];
    outfits: string[];
    avoid: string[];
  };
  qualityWarnings: string[];
  capturedImage?: string;
  portraitUrl?: string;
};

export const summerMistResult: AnalysisResult = {
  analysisId: "demo-summer-mist",
  typeId: "summer-mist",
  confidence: 0.92,
  title: "Summer Mist",
  subtitle: "맑고 은은한 로즈빛이 얼굴을 깨끗하게 밝혀주는 타입이에요.",
  summary:
    "강한 대비보다 부드러운 명도, 노란기보다 차분한 장밋빛이 잘 어울립니다. 오늘의 사진에서는 피부 밝기와 채도 밸런스가 라벤더, 소프트 블루, 로즈 핑크 계열과 가장 자연스럽게 맞았어요.",
  palette: [
    {
      name: "Rose Veil",
      koreanName: "로즈 베일",
      hex: "#D9B5C7",
      role: "BEST FACE",
      description: "립과 블러셔의 기준색. 첫 구매 추천으로 가장 설명하기 쉬운 컬러입니다.",
      commerceTags: ["lip", "blush", "gift"]
    },
    {
      name: "Soft Blue",
      koreanName: "소프트 블루",
      hex: "#C8D9F2",
      role: "TOP",
      description: "셔츠와 니트처럼 얼굴 가까이에 오는 상의 추천색",
      commerceTags: ["top", "shirt", "knit"]
    },
    {
      name: "Lavender Gray",
      koreanName: "라벤더 그레이",
      hex: "#B7A8CF",
      role: "POINT",
      description: "가방, 네일, 액세서리로 쓰기 좋은 포인트 컬러",
      commerceTags: ["accessory", "nail", "bag"]
    },
    {
      name: "Milk Rose",
      koreanName: "밀크 로즈",
      hex: "#E8D9DF",
      role: "BASE",
      description: "데일리 메이크업과 이너웨어에 안정적인 베이스 컬러",
      commerceTags: ["base", "inner", "daily"]
    },
    {
      name: "Mist Charcoal",
      koreanName: "미스트 차콜",
      hex: "#AEB8C8",
      role: "DARK",
      description: "블랙이 무거울 때 대신 쓰기 좋은 차분한 딥 컬러",
      commerceTags: ["outer", "dark", "formal"]
    }
  ],
  scores: {
    cool: 78,
    warm: 22,
    bright: 84,
    muted: 63,
    contrast: 42
  },
  observations: [
    "노란기보다 로즈빛이 안정적으로 보여요.",
    "쨍한 원색보다 흐린 색이 자연스러워요.",
    "큰 면적은 밝고 차분한 색이 좋아요."
  ],
  recommendations: {
    lips: ["쿨 로즈", "뮤트 핑크", "라즈베리 MLBB"],
    outfits: ["하늘색 셔츠", "연회색 니트", "라벤더 가디건"],
    avoid: ["머스타드", "카키", "브릭 오렌지"]
  },
  qualityWarnings: []
};

export const analysisStages = [
  "얼굴 영역을 확인하고 있어요",
  "조명과 색온도를 정리하고 있어요",
  "로즈 계열 반응을 비교하고 있어요",
  "블루와 라벤더 팔레트를 대보는 중이에요",
  "명도와 대비감을 계산하고 있어요",
  "결과 카드를 완성하고 있어요"
];

export const portraitRenderStages = [
  ...analysisStages,
  "퍼스널컬러 배경을 고르고 있어요",
  "원본 사진을 그대로 결과 카드에 배치하고 있어요"
];

export function createMockResult(capturedImage?: string): AnalysisResult {
  return {
    ...summerMistResult,
    analysisId: `analysis-${Date.now()}`,
    capturedImage
  };
}
