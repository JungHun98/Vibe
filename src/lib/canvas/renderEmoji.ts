import type { EmojiStyles } from '@/src/hooks/useEmojiEditor';

export async function renderEmoji(
  imageBlob: Blob,
  styles: EmojiStyles,
  size = 512,
): Promise<HTMLCanvasElement> {
  const img = await blobToImage(imageBlob);

  const padding = styles.padding;
  const canvasSize = size + padding * 2;

  const canvas = document.createElement('canvas');
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  const ctx = canvas.getContext('2d')!;

  // 이미지를 정사각형 중앙에 맞추기
  const scale = Math.min(size / img.width, size / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  const x = (canvasSize - w) / 2;
  const y = (canvasSize - h) / 2;

  // 1) 둥근 테두리 클리핑 (border가 활성화된 경우)
  if (styles.border.enabled) {
    const r = styles.border.radius;
    ctx.beginPath();
    ctx.roundRect(
      styles.border.width / 2,
      styles.border.width / 2,
      canvasSize - styles.border.width,
      canvasSize - styles.border.width,
      r,
    );
    ctx.save();
    ctx.clip();
  }

  // 2) 그림자 설정
  if (styles.shadow.enabled) {
    ctx.shadowColor = styles.shadow.color;
    ctx.shadowBlur = styles.shadow.blur;
    ctx.shadowOffsetX = styles.shadow.offsetX;
    ctx.shadowOffsetY = styles.shadow.offsetY;
  }

  // 3) 외곽선 (16방향 오프셋 스탬프)
  if (styles.outline.enabled) {
    const silhouette = createSilhouette(img, w, h, styles.outline.color);
    const ow = styles.outline.width;
    const directions = 16;
    for (let i = 0; i < directions; i++) {
      const angle = (2 * Math.PI * i) / directions;
      ctx.drawImage(
        silhouette,
        x + Math.cos(angle) * ow,
        y + Math.sin(angle) * ow,
        w,
        h,
      );
    }
  }

  // 그림자는 외곽선/이미지에만 적용, 이후 리셋
  if (styles.shadow.enabled) {
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  }

  // 4) 원본 이미지
  ctx.drawImage(img, x, y, w, h);

  // 5) 테두리 stroke
  if (styles.border.enabled) {
    ctx.restore();
    const r = styles.border.radius;
    ctx.strokeStyle = styles.border.color;
    ctx.lineWidth = styles.border.width;
    ctx.beginPath();
    ctx.roundRect(
      styles.border.width / 2,
      styles.border.width / 2,
      canvasSize - styles.border.width,
      canvasSize - styles.border.width,
      r,
    );
    ctx.stroke();
  }

  return canvas;
}

function blobToImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      resolve(img);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(blob);
  });
}

function createSilhouette(
  img: HTMLImageElement,
  w: number,
  h: number,
  color: string,
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // 원본 그리기
  ctx.drawImage(img, 0, 0, w, h);

  // source-in 으로 실루엣 색상 채우기
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  return c;
}
