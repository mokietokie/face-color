export type ImageQuality = {
  brightness: number;
  warmth: number;
  warning?: string;
};

export function measureImageQuality(canvas: HTMLCanvasElement): ImageQuality {
  const context = canvas.getContext("2d");
  if (!context) return { brightness: 0.5, warmth: 0.5 };

  const { width, height } = canvas;
  const sample = context.getImageData(0, 0, width, height).data;
  let luminance = 0;
  let warmth = 0;
  let count = 0;

  for (let index = 0; index < sample.length; index += 16) {
    const red = sample[index];
    const green = sample[index + 1];
    const blue = sample[index + 2];
    luminance += (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
    warmth += (red - blue + 255) / 510;
    count += 1;
  }

  const brightness = luminance / count;
  const averageWarmth = warmth / count;
  let warning: string | undefined;

  if (brightness < 0.28) warning = "조명이 조금 어두워요. 밝은 곳에서 다시 찍으면 더 예쁜 결과가 나와요.";
  if (brightness > 0.86) warning = "사진이 조금 밝게 날아갔어요. 빛을 한 단계 낮추면 더 좋아요.";
  if (averageWarmth > 0.68) warning = "노란 조명이 강해 보여요. 자연광에 가까운 조명이 더 정확해요.";

  return {
    brightness,
    warmth: averageWarmth,
    warning
  };
}
