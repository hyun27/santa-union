import santaSignature from "@/assets/signature/santa-claus.png";
import type { Dictionary } from "@/i18n/dictionaries";
import { clampLines, wrapText } from "@/lib/wish/wrap-text";

/** 접수증 이미지에 들어갈 내용 */
export type ReceiptImageData = {
  receiptNumber: string;
  nickname: string;
  wish: string;
  date: string;
};

type ImageCopy = Dictionary["wish"]["success"]["image"];

// 휴대폰 사진첩에 잘 맞는 4:5 세로 비율
const WIDTH = 1080;
const HEIGHT = 1350;
const MARGIN = 110;
const CONTENT_WIDTH = WIDTH - MARGIN * 2;

// 편지 본문이 들어갈 칸. 글이 길면 글자를 줄이고, 그래도 넘치면 말줄임표로 자른다.
const WISH_TOP = 640;
const WISH_BOTTOM = 1030;
const WISH_FONT_MAX = 40;
const WISH_FONT_MIN = 26;
const WISH_LINE_HEIGHT = 1.65;

const COLORS = {
  ivory: "#faf7f0",
  ink: "#1c1a17",
  inkSoft: "rgba(28, 26, 23, 0.6)",
  inkFaint: "rgba(28, 26, 23, 0.15)",
  red: "#8b1e24",
  gold: "#c19a4f",
} as const;

const SANS = '"Pretendard Variable", Pretendard, system-ui, sans-serif';
const font = (weight: number, size: number) => `${weight} ${size}px ${SANS}`;

/** 글자가 maxWidth 안에 들어올 때까지 글자 크기를 줄여서 가운데에 쓴다. */
function fillTextFitted(
  ctx: CanvasRenderingContext2D,
  text: string,
  y: number,
  {
    weight,
    size,
    maxWidth,
  }: { weight: number; size: number; maxWidth: number },
) {
  let current = size;
  ctx.font = font(weight, current);
  while (ctx.measureText(text).width > maxWidth && current > 10) {
    current -= 1;
    ctx.font = font(weight, current);
  }
  ctx.fillText(text, 0, y);
}

/** 한글 글꼴은 쓰는 글자만 그때그때 내려받으므로, 그리기 전에 실제 글자로 미리 불러 둔다. */
async function loadFonts(text: string) {
  await Promise.all(
    [400, 600, 700].map((weight) =>
      document.fonts.load(font(weight, 32), text),
    ),
  );
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function drawFrame(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = COLORS.ivory;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = COLORS.red;
  ctx.fillRect(0, 0, WIDTH, 18);
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 66, WIDTH - 96, HEIGHT - 114);
  ctx.lineWidth = 1;
  ctx.strokeRect(58, 76, WIDTH - 116, HEIGHT - 134);
}

function drawHeader(ctx: CanvasRenderingContext2D, copy: ImageCopy) {
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = COLORS.gold;
  ctx.font = font(600, 24);
  ctx.letterSpacing = "8px";
  ctx.fillText("SANTA UNION", MARGIN, 190);
  ctx.letterSpacing = "0px";

  ctx.fillStyle = COLORS.ink;
  ctx.font = font(700, 64);
  ctx.fillText(copy.title, MARGIN, 275);

  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(MARGIN, 315, 80, 3);
}

function drawDetails(
  ctx: CanvasRenderingContext2D,
  copy: ImageCopy,
  data: ReceiptImageData,
) {
  const rows = [
    { label: copy.receipt, value: data.receiptNumber, color: COLORS.red },
    { label: copy.from, value: data.nickname, color: COLORS.ink },
    { label: copy.date, value: data.date, color: COLORS.ink },
  ];
  rows.forEach(({ label, value, color }, index) => {
    const y = 410 + index * 62;
    ctx.fillStyle = COLORS.inkSoft;
    ctx.font = font(400, 26);
    ctx.fillText(label, MARGIN, y);
    ctx.fillStyle = color;
    ctx.font = font(600, 34);
    ctx.fillText(value, MARGIN + 220, y);
  });

  ctx.strokeStyle = COLORS.inkFaint;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(MARGIN, 570);
  ctx.lineTo(WIDTH - MARGIN, 570);
  ctx.stroke();
  ctx.setLineDash([]);
}

/** 들어갈 수 있는 가장 큰 글자 크기를 찾고, 그래도 넘치면 잘라서 그린다. */
function drawWish(ctx: CanvasRenderingContext2D, wish: string) {
  const area = WISH_BOTTOM - WISH_TOP;
  const layout = (size: number) => {
    ctx.font = font(400, size);
    const lines = wrapText(
      wish,
      CONTENT_WIDTH,
      (t) => ctx.measureText(t).width,
    );
    return { size, lines, lineHeight: size * WISH_LINE_HEIGHT };
  };

  let current = layout(WISH_FONT_MAX);
  while (
    current.lines.length * current.lineHeight > area &&
    current.size > WISH_FONT_MIN
  ) {
    current = layout(current.size - 2);
  }
  const maxLines = Math.floor(area / current.lineHeight);
  const lines = clampLines(current.lines, maxLines);

  ctx.fillStyle = COLORS.ink;
  lines.forEach((line, index) => {
    ctx.fillText(
      line,
      MARGIN,
      WISH_TOP + current.size + index * current.lineHeight,
    );
  });
}

function drawSeal(ctx: CanvasRenderingContext2D, date: string) {
  ctx.save();
  ctx.translate(MARGIN + 90, 1150);
  ctx.rotate(-0.2);
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = COLORS.red;
  ctx.fillStyle = COLORS.red;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.letterSpacing = "3px";
  fillTextFitted(ctx, "RECEIVED", 4, { weight: 700, size: 28, maxWidth: 118 });
  ctx.letterSpacing = "0px";
  fillTextFitted(ctx, date, 34, { weight: 600, size: 18, maxWidth: 110 });
  ctx.restore();
}

function drawSignature(
  ctx: CanvasRenderingContext2D,
  copy: ImageCopy,
  signature: HTMLImageElement,
) {
  const width = 270;
  const height = (signature.naturalHeight / signature.naturalWidth) * width;
  const x = WIDTH - MARGIN - width;
  ctx.drawImage(signature, x, 1055, width, height);

  ctx.textAlign = "right";
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = font(400, 22);
  ctx.fillText(copy.signRole, x - 10, 1165);
}

function drawFooter(ctx: CanvasRenderingContext2D, copy: ImageCopy) {
  ctx.textAlign = "center";
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = font(400, 20);
  ctx.fillText(copy.footer, WIDTH / 2, HEIGHT - 82);
}

/** 접수증을 PNG로 그린다. 브라우저에서만 쓸 수 있다. */
export async function createReceiptImage(
  copy: ImageCopy,
  data: ReceiptImageData,
): Promise<Blob> {
  const text = Object.values(copy).join("") + Object.values(data).join("");
  const [signature] = await Promise.all([
    loadImage(santaSignature.src),
    loadFonts(text + "SANTA UNION RECEIVED"),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is not supported");

  drawFrame(ctx);
  drawHeader(ctx, copy);
  drawDetails(ctx, copy, data);
  drawWish(ctx, data.wish);
  drawSeal(ctx, data.date);
  drawSignature(ctx, copy, signature);
  drawFooter(ctx, copy);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("Could not encode PNG")),
      "image/png",
    );
  });
}

/** Blob을 파일로 내려받게 한다. */
export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  // 다운로드가 시작될 시간을 준 뒤 정리
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
