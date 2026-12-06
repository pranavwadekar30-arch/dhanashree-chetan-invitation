import { INVITATION_CONTENT } from '../data/invitation';
import {
  getKeepsakeAccentSprigDataUrl,
  getKeepsakeCornerFloralDataUrl,
} from './floralSvg';
import { buildGreetingFilename, dataUrlToPngFile } from './wishes';

export const GREETING_CARD_WIDTH = 1080;
export const GREETING_CARD_HEIGHT = 1350;

export interface WrappedLayoutResult {
  nameLines: string[];
  nameFontSize: number;
  nameLineHeight: number;
  messageLines: string[];
  messageFontSize: number;
  messageLineHeight: number;
  truncated: boolean;
}

export interface GeneratedGreetingCardResult {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
  filename: string;
  usedObjectUrl: boolean;
  layout: WrappedLayoutResult;
}

function logDevStage(stage: string, details?: Record<string, unknown>) {
  if (typeof import.meta !== 'undefined' && import.meta.env?.DEV) {
    console.debug(`[GreetingCardCanvas] ${stage}`, details ?? '');
  }
}

export function wrapCanvasText(
  text: string,
  measureWidth: (segment: string) => number,
  maxWidth: number,
): string[] {
  const normalized = text.replace(/\r\n/g, '\n');
  const paragraphs = normalized.split('\n');
  const lines: string[] = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx += 1) {
    const rawParagraph = paragraphs[pIdx].trim();
    if (!rawParagraph) {
      if (lines.length > 0 && lines[lines.length - 1] !== '') {
        lines.push('');
      }
      continue;
    }

    const words = rawParagraph.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (measureWidth(candidate) <= maxWidth) {
        currentLine = candidate;
        continue;
      }

      if (currentLine) {
        lines.push(currentLine);
        currentLine = '';
      }

      if (measureWidth(word) <= maxWidth) {
        currentLine = word;
      } else {
        const chars = Array.from(word);
        let chunk = '';
        for (const ch of chars) {
          const testChunk = chunk + ch;
          if (measureWidth(testChunk) > maxWidth && chunk) {
            lines.push(chunk);
            chunk = ch;
          } else {
            chunk = testChunk;
          }
        }
        currentLine = chunk;
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : [''];
}

export function fitGreetingTypography(params: {
  name: string;
  message: string;
  measureNameWidth: (segment: string, fontSize: number) => number;
  measureMessageWidth: (segment: string, fontSize: number) => number;
  maxNameWidth: number;
  maxMessageWidth: number;
  maxBodyHeight: number;
}): WrappedLayoutResult {
  const cleanName = params.name.trim() || 'Guest';
  const quotedMessage = `“${params.message.replace(/\r\n/g, '\n').trim()}”`;

  const nameCandidates = [68, 60, 52, 45, 40];
  let nameFontSize = 40;
  let nameLines: string[] = [cleanName];

  for (const size of nameCandidates) {
    const wrapped = wrapCanvasText(
      cleanName,
      (seg) => params.measureNameWidth(seg, size),
      params.maxNameWidth,
    );
    if (wrapped.length <= 2) {
      nameFontSize = size;
      nameLines = wrapped;
      break;
    }
    nameFontSize = size;
    nameLines = wrapped.slice(0, 2);
  }

  const nameLineHeight = Math.round(nameFontSize * 1.18);
  const nameBlockHeight = nameLines.length * nameLineHeight;
  const gapAfterName = 38;

  const messageCandidates = [40, 36, 32, 29, 26, 23];
  let messageFontSize = 23;
  let messageLineHeight = Math.round(23 * 1.56);
  let messageLines: string[] = [];
  let truncated = false;

  for (const size of messageCandidates) {
    const lineHeight = Math.round(size * 1.56);
    const wrapped = wrapCanvasText(
      quotedMessage,
      (seg) => params.measureMessageWidth(seg, size),
      params.maxMessageWidth,
    );
    const neededHeight = nameBlockHeight + gapAfterName + wrapped.length * lineHeight;
    messageFontSize = size;
    messageLineHeight = lineHeight;
    messageLines = wrapped;
    if (neededHeight <= params.maxBodyHeight) {
      truncated = false;
      break;
    }
    truncated = true;
  }

  if (truncated) {
    const remainingHeight = Math.max(messageLineHeight, params.maxBodyHeight - nameBlockHeight - gapAfterName);
    const maxLines = Math.max(1, Math.floor(remainingHeight / messageLineHeight));
    if (messageLines.length > maxLines) {
      messageLines = messageLines.slice(0, maxLines);
      const last = messageLines[maxLines - 1].replace(/\s+$/, '');
      messageLines[maxLines - 1] = `${last.slice(0, Math.max(1, last.length - 2))}…”`;
    }
  }

  return {
    nameLines,
    nameFontSize,
    nameLineHeight,
    messageLines,
    messageFontSize,
    messageLineHeight,
    truncated,
  };
}

async function waitForGreetingFonts(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    const fontLoadPromises: Array<Promise<unknown>> = [
      document.fonts.load('600 44px "Cormorant Garamond"'),
      document.fonts.load('italic 600 68px "Cormorant Garamond"'),
      document.fonts.load('400 38px "Playfair Display"'),
      document.fonts.load('600 21px "Montserrat"'),
      document.fonts.load('500 28px "Noto Serif Devanagari"'),
    ];
    await Promise.race([
      Promise.allSettled(fontLoadPromises),
      new Promise<void>((resolve) => window.setTimeout(resolve, 850)),
    ]);
  } catch {}
}

function createPaperDotPattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  try {
    const tile = document.createElement('canvas');
    tile.width = 28;
    tile.height = 28;
    const tctx = tile.getContext('2d');
    if (!tctx) return null;
    tctx.fillStyle = 'rgba(16, 45, 85, 0.032)';
    tctx.fillRect(12, 12, 2, 2);
    return ctx.createPattern(tile, 'repeat');
  } catch {
    return null;
  }
}

async function loadImageAsset(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    let settled = false;

    const finish = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(result);
    };

    const timer = window.setTimeout(() => finish(null), 1800);

    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => undefined);
        }
        finish(img.naturalWidth > 0 ? img : null);
      } catch {
        finish(img.naturalWidth > 0 ? img : null);
      }
    };
    img.onerror = () => finish(null);
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Draws an architectural inverted-scallop (notched-corner) ceremonial frame distinct from Card 1 & Card 2.
 */
function drawNotchedFramePath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  notch: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + notch, y);
  ctx.lineTo(x + w - notch, y);
  ctx.arc(x + w, y, notch, Math.PI, Math.PI * 0.5, true);
  ctx.lineTo(x + w, y + h - notch);
  ctx.arc(x + w, y + h, notch, Math.PI * 1.5, Math.PI, true);
  ctx.lineTo(x + notch, y + h);
  ctx.arc(x, y + h, notch, 0, Math.PI * 1.5, true);
  ctx.lineTo(x, y + notch);
  ctx.arc(x, y, notch, Math.PI * 0.5, 0, true);
  ctx.closePath();
}

function drawDiamondCapLine(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  halfWidth: number,
) {
  ctx.save();
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(centerX - halfWidth, y);
  ctx.lineTo(centerX + halfWidth, y);
  ctx.stroke();

  ctx.fillStyle = '#24528A';
  for (const dx of [-halfWidth, halfWidth]) {
    ctx.beginPath();
    ctx.moveTo(centerX + dx, y - 4.5);
    ctx.lineTo(centerX + dx + 4.5, y);
    ctx.lineTo(centerX + dx, y + 4.5);
    ctx.lineTo(centerX + dx - 4.5, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawHeartDivider(ctx: CanvasRenderingContext2D, centerX: number, centerY: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(16, 45, 85, 0.35)';
  ctx.lineWidth = 1.6;

  ctx.beginPath();
  ctx.moveTo(centerX - 150, centerY);
  ctx.lineTo(centerX - 24, centerY);
  ctx.moveTo(centerX + 24, centerY);
  ctx.lineTo(centerX + 150, centerY);
  ctx.stroke();

  ctx.fillStyle = '#24528A';
  for (const dx of [-24, 24, -150, 150]) {
    ctx.beginPath();
    ctx.arc(centerX + dx, centerY, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#102D55';
  ctx.beginPath();
  ctx.moveTo(centerX, centerY + 9);
  ctx.bezierCurveTo(centerX - 14, centerY - 2, centerX - 11, centerY - 13, centerX, centerY - 5);
  ctx.bezierCurveTo(centerX + 11, centerY - 13, centerX + 14, centerY - 2, centerX, centerY + 9);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawVectorGanpatiFallbackCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.strokeStyle = '#102D55';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#102D55';
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ॐ', cx, cy + 2);
  ctx.restore();
}

function drawDCMonogram(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#102D55';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(36, 82, 138, 0.45)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#102D55';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('D&C', cx, cy + 1);
  ctx.restore();
}

async function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<{ blob: Blob | null; fallbackDataUrl: string | null }> {
  logDevStage('Step 9a: Calling canvas.toBlob');
  const blob = await Promise.race([
    new Promise<Blob | null>((resolve) => {
      try {
        canvas.toBlob((result) => {
          resolve(result);
        }, 'image/png', 1.0);
      } catch {
        resolve(null);
      }
    }),
    new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 1800)),
  ]);

  if (blob && blob.size > 0) {
    return { blob, fallbackDataUrl: null };
  }

  try {
    const dataUrl = canvas.toDataURL('image/png');
    if (dataUrl && dataUrl.startsWith('data:image/png')) {
      return { blob: null, fallbackDataUrl: dataUrl };
    }
  } catch {}

  return { blob: null, fallbackDataUrl: null };
}

export async function generatePersonalGreetingCardPng(params: {
  guestName: string;
  wishes: string;
}): Promise<GeneratedGreetingCardResult> {
  const cleanName = params.guestName.trim();
  const cleanWishes = params.wishes.replace(/\r\n/g, '\n').trim();

  if (!cleanName || !cleanWishes) {
    throw new Error('Missing guest name or wishes for card generation.');
  }

  const canvas = document.createElement('canvas');
  canvas.width = GREETING_CARD_WIDTH;
  canvas.height = GREETING_CARD_HEIGHT;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('2D rendering context is unavailable.');
  }

  const [, ganpatiImage, keepsakeCornerImage, keepsakeSprigImage] = await Promise.all([
    waitForGreetingFonts(),
    loadImageAsset(INVITATION_CONTENT.ganpatiSrc),
    loadImageAsset(getKeepsakeCornerFloralDataUrl()),
    loadImageAsset(getKeepsakeAccentSprigDataUrl()),
  ]);

  // 1. Crisp Outer White Card Stock & Deep Navy Keepsake Border
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, GREETING_CARD_WIDTH, GREETING_CARD_HEIGHT);

  drawRoundedRectPath(ctx, 18, 18, GREETING_CARD_WIDTH - 36, GREETING_CARD_HEIGHT - 36, 26);
  ctx.fillStyle = '#0B2142';
  ctx.fill();

  // 2. Refined Powder-Blue Keepsake Mat Band (Distinct architectural framing for Card 3)
  drawRoundedRectPath(ctx, 26, 26, GREETING_CARD_WIDTH - 52, GREETING_CARD_HEIGHT - 52, 20);
  const matGradient = ctx.createLinearGradient(0, 26, 0, GREETING_CARD_HEIGHT - 26);
  matGradient.addColorStop(0, '#EDF4FC');
  matGradient.addColorStop(0.5, '#E4EEF9');
  matGradient.addColorStop(1, '#EDF4FC');
  ctx.fillStyle = matGradient;
  ctx.fill();

  // 3. Crisp White Inner Keepsake Panel with Subtle Cotton Paper Texture
  drawRoundedRectPath(ctx, 50, 50, GREETING_CARD_WIDTH - 100, GREETING_CARD_HEIGHT - 100, 14);
  const paperGradient = ctx.createLinearGradient(0, 50, 0, GREETING_CARD_HEIGHT - 50);
  paperGradient.addColorStop(0, '#FFFFFF');
  paperGradient.addColorStop(0.6, '#FCFDFE');
  paperGradient.addColorStop(1, '#F8FBFF');
  ctx.fillStyle = paperGradient;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#102D55';
  ctx.stroke();

  const dotPattern = createPaperDotPattern(ctx);
  if (dotPattern) {
    ctx.save();
    drawRoundedRectPath(ctx, 50, 50, GREETING_CARD_WIDTH - 100, GREETING_CARD_HEIGHT - 100, 14);
    ctx.clip();
    ctx.fillStyle = dotPattern;
    ctx.fillRect(50, 50, GREETING_CARD_WIDTH - 100, GREETING_CARD_HEIGHT - 100);
    ctx.restore();
  }

  // 4. Architectural Inverted-Notch Double Keepsake Frame
  drawNotchedFramePath(ctx, 72, 72, GREETING_CARD_WIDTH - 144, GREETING_CARD_HEIGHT - 144, 24);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(16, 45, 85, 0.72)';
  ctx.stroke();

  drawNotchedFramePath(ctx, 82, 82, GREETING_CARD_WIDTH - 164, GREETING_CARD_HEIGHT - 164, 18);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.36)';
  ctx.stroke();

  // 5. Four-Corner Harmonious Botanical Keepsake Arrangement (Camellia/Cornflower + Accent Sprigs)
  ctx.save();
  drawRoundedRectPath(ctx, 50, 50, GREETING_CARD_WIDTH - 100, GREETING_CARD_HEIGHT - 100, 14);
  ctx.clip();

  if (keepsakeCornerImage) {
    const primarySize = 250;
    const inset = 46;
    ctx.globalAlpha = 0.95;
    // Upper-left primary camellia bouquet
    ctx.drawImage(keepsakeCornerImage, inset, inset, primarySize, primarySize);
    // Lower-right primary camellia bouquet (180deg rotated)
    ctx.save();
    ctx.translate(GREETING_CARD_WIDTH - inset, GREETING_CARD_HEIGHT - inset);
    ctx.rotate(Math.PI);
    ctx.drawImage(keepsakeCornerImage, 0, 0, primarySize, primarySize);
    ctx.restore();
  }

  if (keepsakeSprigImage) {
    const secondarySize = 158;
    const inset = 54;
    ctx.globalAlpha = 0.9;
    // Upper-right dainty accent sprig
    ctx.drawImage(
      keepsakeSprigImage,
      GREETING_CARD_WIDTH - inset - secondarySize,
      inset,
      secondarySize,
      secondarySize,
    );
    // Lower-left dainty accent sprig (180deg rotated)
    ctx.save();
    ctx.translate(inset + secondarySize, GREETING_CARD_HEIGHT - inset);
    ctx.rotate(Math.PI);
    ctx.drawImage(keepsakeSprigImage, 0, 0, secondarySize, secondarySize);
    ctx.restore();
  }
  ctx.restore();

  const cx = GREETING_CARD_WIDTH / 2;

  // 6. Subtle Ceremonial Arch Medallion Behind Ganpati Artwork
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, 198, 98, Math.PI, 0, false);
  ctx.lineTo(cx + 98, 258);
  ctx.lineTo(cx - 98, 258);
  ctx.closePath();
  const haloGrad = ctx.createLinearGradient(cx, 100, cx, 258);
  haloGrad.addColorStop(0, 'rgba(226, 237, 250, 0.72)');
  haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = haloGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.28)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(cx, 198, 98, Math.PI * 1.04, -Math.PI * 0.04, false);
  ctx.stroke();
  ctx.restore();

  // 7. Original Ganpati Artwork
  if (ganpatiImage) {
    const targetH = 156;
    const targetW = Math.round((ganpatiImage.naturalWidth / ganpatiImage.naturalHeight) * targetH);
    ctx.drawImage(ganpatiImage, cx - targetW / 2, 114, targetW, targetH);
  } else {
    drawVectorGanpatiFallbackCrest(ctx, cx, 186);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // 8. Traditional Sanskrit Blessing
  ctx.fillStyle = '#24528A';
  ctx.font = '500 24px "Noto Serif Devanagari", Georgia, serif';
  ctx.fillText(INVITATION_CONTENT.blessing, cx, 304);

  // 9. Couple Identity & Greeting Heading
  ctx.fillStyle = '#102D55';
  ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('DHANASHREE & CHETAN', cx, 362);

  ctx.fillStyle = '#24528A';
  ctx.font = '600 18.5px "Montserrat", system-ui, sans-serif';
  ctx.fillText('A  L I T T L E  M E S S A G E  F O R  Y O U', cx, 398);

  drawHeartDivider(ctx, cx, 444);

  // 10. Dedicated Framed Guest Name & Wishes Sanctuary
  const boxX = 128;
  const boxY = 482;
  const boxW = GREETING_CARD_WIDTH - 256;
  const boxH = 602;

  ctx.save();
  drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 18);
  ctx.fillStyle = 'rgba(242, 247, 253, 0.72)';
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.28)';
  ctx.stroke();
  ctx.restore();

  drawDiamondCapLine(ctx, cx, boxY + 28, 128);
  drawDiamondCapLine(ctx, cx, boxY + boxH - 28, 128);

  const bodyTop = boxY + 56;
  const maxBodyHeight = boxH - 112;
  const maxTextWidth = boxW - 88;

  const layout = fitGreetingTypography({
    name: cleanName,
    message: cleanWishes,
    measureNameWidth: (seg, size) => {
      ctx.font = `italic 600 ${size}px "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
      return ctx.measureText(seg).width;
    },
    measureMessageWidth: (seg, size) => {
      ctx.font = `400 ${size}px "Playfair Display", "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
      return ctx.measureText(seg).width;
    },
    maxNameWidth: maxTextWidth,
    maxMessageWidth: maxTextWidth,
    maxBodyHeight,
  });

  const nameBlockHeight = layout.nameLines.length * layout.nameLineHeight;
  const messageBlockHeight = layout.messageLines.length * layout.messageLineHeight;
  const totalBlockHeight = nameBlockHeight + 36 + messageBlockHeight;
  let cursorY = bodyTop + Math.max(0, (maxBodyHeight - totalBlockHeight) / 2);

  ctx.fillStyle = '#0B2142';
  ctx.textBaseline = 'top';
  ctx.font = `italic 600 ${layout.nameFontSize}px "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
  for (const line of layout.nameLines) {
    ctx.fillText(line, cx, cursorY);
    cursorY += layout.nameLineHeight;
  }

  ctx.strokeStyle = 'rgba(36, 82, 138, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 52, cursorY + 12);
  ctx.lineTo(cx + 52, cursorY + 12);
  ctx.stroke();

  cursorY += 36;

  ctx.fillStyle = '#102D55';
  ctx.font = `400 ${layout.messageFontSize}px "Playfair Display", "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
  for (const line of layout.messageLines) {
    if (line) {
      ctx.fillText(line, cx, cursorY);
    }
    cursorY += layout.messageLineHeight;
  }

  // 11. Polished Closing Sign-Off & Bespoke D&C Monogram
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#24528A';
  ctx.font = '600 18.5px "Montserrat", system-ui, sans-serif';
  ctx.fillText('W I T H  L O V E  A N D  B E S T  W I S H E S', cx, 1146);

  drawDCMonogram(ctx, cx, 1212);

  const filename = buildGreetingFilename(cleanName);
  const { blob, fallbackDataUrl } = await canvasToPngBlob(canvas);

  let file: File | null = null;
  let previewUrl = '';
  let usedObjectUrl = false;

  if (blob) {
    file = new File([blob], filename, { type: 'image/png' });
    previewUrl = URL.createObjectURL(blob);
    usedObjectUrl = true;
  } else if (fallbackDataUrl) {
    file = dataUrlToPngFile(fallbackDataUrl, filename);
    previewUrl = fallbackDataUrl;
    usedObjectUrl = false;
  }

  if (!file || file.size <= 0 || !previewUrl) {
    throw new Error('Generated PNG file was empty.');
  }

  return {
    file,
    previewUrl,
    width: GREETING_CARD_WIDTH,
    height: GREETING_CARD_HEIGHT,
    filename,
    usedObjectUrl,
    layout,
  };
}
