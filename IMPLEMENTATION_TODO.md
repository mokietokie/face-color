# MoodTone Implementation TODO

이 문서는 웹캠 기반 퍼스널컬러 진단 웹앱을 실제 구현할 때 사용할 작업 계획서입니다. 목표는 사용자가 웹캠으로 촬영한 사진을 기반으로 AI 진단을 수행하고, 진단 중에는 사람이 컬러 천을 얼굴에 대보는 듯한 진행 경험을 제공한 뒤, 공유 가능한 결과 페이지로 연결하는 것입니다.

## 1. 제품 목표

- 웹캠 촬영으로 10초 안에 퍼스널 무드 컬러 진단을 시작한다.
- 진단 대기 시간을 컬러 드레이핑 시뮬레이션으로 연출해 이탈을 낮춘다.
- 결과는 `Summer Mist` 같은 감성 타입, Figma 스타일 팔레트, 립/옷/선물 추천으로 보여준다.
- 얼굴 사진은 기본적으로 저장하지 않고, 분석과 결과 렌더링에만 사용한다.

## 2. 추천 기술 스택

- Framework: `Next.js`
- Language: `TypeScript`
- Styling: `Tailwind CSS`
- UI animation: `Framer Motion`
- Webcam capture: browser `navigator.mediaDevices.getUserMedia`
- Image processing: browser `Canvas API`
- Face detection: `MediaPipe Face Detection` 또는 `MediaPipe Face Landmarker`
- Backend route: Next.js `app/api/*/route.ts`
- AI diagnosis: OpenAI vision-capable API through a server route
- AI portrait rendering: OpenAI image generation/edit API through a server route
- Result card export: `html-to-image` 또는 custom `Canvas`
- State management: 초기에는 React state + URL/session storage, 필요 시 `Zustand`
- Validation: `zod`
- Deployment target: Vercel 또는 Node-compatible hosting

## 3. 환경변수

`.env`에는 실제 키를 직접 커밋하지 않습니다. 로컬 개발에서만 사용하고, 배포 환경에는 hosting provider의 secret 설정을 사용합니다.

필요한 값:

- `OPENAI_API_KEY`: 서버에서 AI 진단/이미지 생성 API 호출에 사용
- `OPENAI_VISION_MODEL`: 사진 진단용 vision-capable 모델명
- `OPENAI_IMAGE_MODEL`: 증명사진 스타일 이미지 생성/편집 모델명
- `NEXT_PUBLIC_APP_URL`: 공유 링크와 결과 URL 생성에 사용
- `NEXT_PUBLIC_ENABLE_AI_PORTRAIT`: AI 증명사진 렌더링 기능 플래그
- `IMAGE_RETENTION_MODE`: 이미지 저장 정책. 초기값은 `none`

## 4. 페이지 및 라우트 구조

```txt
/
  시작 화면

/camera
  웹캠 권한 요청, 얼굴 가이드, 촬영

/analyzing
  컬러 드레이핑 프로그레스, AI 진단 진행 상태

/result/[analysisId]
  진단 결과, 팔레트, 추천, 공유 카드

/api/analyze
  이미지 품질 정보와 캡처 이미지를 받아 AI 진단 수행

/api/render-portrait
  웹캠 사진을 퍼스널컬러 배경 증명사진 스타일로 렌더링

/api/share-card
  필요 시 서버 측 공유 카드 이미지 생성
```

## 5. 데이터 모델 초안

```ts
type ColorTypeId =
  | "spring-glow"
  | "summer-mist"
  | "autumn-muse"
  | "winter-icon";

type AnalysisScores = {
  cool: number;
  warm: number;
  bright: number;
  muted: number;
  contrast: number;
};

type ColorToken = {
  name: string;
  hex: string;
  role: "best-face" | "top" | "point" | "base" | "dark";
  commerceTags: string[];
};

type AnalysisResult = {
  analysisId: string;
  typeId: ColorTypeId;
  confidence: number;
  scores: AnalysisScores;
  palette: ColorToken[];
  observations: string[];
  qualityWarnings: string[];
  portraitUrl?: string;
};
```

## 6. 웹캠 촬영 TODO

- [ ] `/camera` 페이지 생성
- [ ] `getUserMedia`로 웹캠 권한 요청
- [ ] `<video>` 미리보기 구현
- [ ] 얼굴 타원 가이드 오버레이 구현
- [ ] 촬영 전 안내 문구 추가
- [ ] 촬영 버튼 클릭 시 `<canvas>`에 현재 프레임 캡처
- [ ] 캡처 이미지를 `image/webp` 또는 `image/jpeg`로 압축
- [ ] 모바일 전면 카메라 우선 사용
- [ ] 웹캠 권한 거부/미지원 상태 처리
- [ ] 재촬영 플로우 구현

## 7. 사진 품질 체크 TODO

- [ ] Canvas 픽셀 샘플링으로 평균 밝기 계산
- [ ] 과노출/저조도 여부 판단
- [ ] 노란 조명 강도 추정
- [ ] 얼굴 중앙 위치 체크
- [ ] MediaPipe로 얼굴 감지 연결
- [ ] 얼굴이 없거나 너무 작으면 재촬영 유도
- [ ] 품질 경고가 있어도 사용자가 계속 진행할 수 있는 옵션 제공

## 8. AI 진단 API TODO

- [ ] `POST /api/analyze` 생성
- [ ] 요청 body validation with `zod`
- [ ] 이미지 payload 크기 제한
- [ ] 서버에서 OpenAI API 호출
- [ ] AI 응답을 `AnalysisResult` 형태로 정규화
- [ ] AI가 반환한 타입을 로컬 `ColorTypeId` 중 하나로 매핑
- [ ] 비정상 응답 fallback 로직 추가
- [ ] API 실패 시 룰 기반 임시 진단 fallback 제공
- [ ] 요청/응답에서 얼굴 이미지 로그 저장 금지

## 9. AI 진단 프롬프트 설계 TODO

- [ ] AI에게 최종 문구 생성을 모두 맡기지 않고 구조화된 JSON만 요청
- [ ] 판단 기준: warm/cool, bright/deep, clear/muted, contrast
- [ ] `typeId`, `confidence`, `scores`, `observations`, `palette` 반환
- [ ] 촬영 환경에 따른 한계 문구 포함
- [ ] 특정 인종/민감 속성 추론 금지
- [ ] 피부 질환, 건강 상태, 나이 등 민감 판단 금지

## 10. 진단 진행 화면 TODO

- [ ] `/analyzing` 페이지 생성
- [ ] 촬영된 얼굴 이미지를 중앙에 표시
- [ ] 얼굴 주변에 컬러 팔레트 칩을 원형 배치
- [ ] 팔레트 칩이 시계방향으로 활성화되는 animation 구현
- [ ] 활성 컬러가 배경 tint로 은은하게 반영되도록 구현
- [ ] 단계별 progress text 구현
- [ ] 실제 API 응답이 빨라도 최소 4초 이상 진행 화면 유지
- [ ] API 응답이 늦으면 진행 문구를 자연스럽게 추가 순환
- [ ] 실패 시 “다시 분석하기”와 “다시 촬영하기” 제공

진행 단계 예시:

```txt
1. 얼굴 영역을 확인하고 있어요
2. 조명과 색온도를 정리하고 있어요
3. 로즈 계열 반응을 비교하고 있어요
4. 블루와 라벤더 팔레트를 대보는 중이에요
5. 명도와 대비감을 계산하고 있어요
6. 결과 카드를 완성하고 있어요
```

## 11. 컬러 드레이핑 애니메이션 설계

- 중앙: 사용자가 촬영한 얼굴 이미지
- 주변: 5개 컬러 토큰 원형 배치
- 동작: 1개 컬러가 커지고, 다음 컬러로 시계방향 이동
- 배경: 현재 테스트 중인 컬러가 8-12% opacity로 깔림
- 하단: 현재 비교 중인 컬러명과 설명
- 우측/하단: 체크리스트 형태의 단계 진행률

Framer Motion 컴포넌트 후보:

- `DrapingRing`
- `PaletteOrbit`
- `ProgressChecklist`
- `AnalysisStatusText`
- `CapturedPortraitPreview`

## 12. 결과 페이지 연결 TODO

- [ ] 기존 `result-page.html` 디자인을 Next.js 컴포넌트로 분해
- [ ] `ResultHero`
- [ ] `AIPhotoReportCard`
- [ ] `FigmaPaletteBoard`
- [ ] `ToneScorePanel`
- [ ] `RecommendationCards`
- [ ] `GiftCTA`
- [ ] `AnalysisResult` 데이터를 props로 주입
- [ ] 결과 카드 저장 기능을 실제 데이터 기반으로 변경
- [ ] 공유 링크 복사 기능 구현

## 13. AI 증명사진 렌더링 TODO

- [ ] `POST /api/render-portrait` 생성
- [ ] 사용자가 명시적으로 동의한 경우에만 호출
- [ ] input: 원본 캡처 이미지, `typeId`, 대표 배경색
- [ ] output: 퍼스널컬러 배경 증명사진 스타일 이미지 URL 또는 base64
- [ ] 생성 중 skeleton UI 표시
- [ ] 결과 카드의 `AI PORTRAIT` 영역에 렌더링 이미지 삽입
- [ ] 실패 시 원본 캡처 crop 또는 CSS placeholder 사용

렌더링 방향:

```txt
웹캠으로 촬영한 얼굴을 유지하되,
사진관에서 촬영한 깔끔한 증명사진처럼 조명과 배경을 정리한다.
배경은 진단된 퍼스널컬러 팔레트의 대표색을 사용한다.
얼굴 정체성과 표정은 보존하고, 피부 질감은 과도하게 보정하지 않는다.
```

## 14. 개인정보 및 보안 TODO

- [ ] 얼굴 사진은 기본 저장하지 않는 정책 적용
- [ ] 서버 로그에 base64 이미지 기록 금지
- [ ] 이미지 저장이 필요한 기능은 사용자 동의 후 실행
- [ ] 분석 완료 후 임시 이미지 삭제
- [ ] 개인정보 안내 문구 추가
- [ ] API key는 클라이언트에 노출하지 않음
- [ ] `.env`는 `.gitignore`에 포함

## 15. 커머스 확장 TODO

- [ ] 컬러 토큰별 commerce tag 정의
- [ ] 립 추천 mock data 생성
- [ ] 의류 색상 추천 mock data 생성
- [ ] 선물 추천 CTA 이벤트 트래킹
- [ ] 제휴 링크 연결 구조 설계
- [ ] 친구에게 결과 공유 후 선물 추천 플로우 설계

## 16. 우선 구현 순서

- [ ] Next.js + TypeScript + Tailwind 프로젝트 세팅
- [ ] 현재 HTML 결과 페이지를 컴포넌트로 이전
- [ ] 카메라 촬영 화면 구현
- [ ] 캡처 이미지 preview와 재촬영 구현
- [ ] 가짜 API 응답으로 `/analyzing` 프로그레스 구현
- [ ] `/api/analyze` 실제 연결
- [ ] 분석 결과를 결과 페이지에 주입
- [ ] 결과 카드 저장 기능 고도화
- [ ] AI 증명사진 렌더링 기능 추가
- [ ] 커머스 mock 추천 연결

## 17. MVP 완료 기준

- 사용자가 웹캠 권한을 허용하고 사진을 촬영할 수 있다.
- 사진 품질이 너무 낮으면 재촬영 안내가 나온다.
- 분석 진행 화면에서 컬러 칩이 시계방향으로 돌아가며 진행 상태를 보여준다.
- API 응답으로 `typeId`, score, palette가 생성된다.
- 결과 페이지가 실제 분석 데이터로 렌더링된다.
- 결과 카드 저장과 공유 링크 복사가 동작한다.
- 얼굴 사진 저장 정책이 UI와 코드에 반영되어 있다.
