import { INVITATION_CONTENT } from '../data/invitation';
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

/**
 * Pure word-and-grapheme wrapper that preserves explicit newlines and gracefully splits
 * ultra-long unbroken tokens (including Unicode/Devanagari/emoji) without clipping width.
 */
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
        // Break single ultra-long word cleanly by grapheme/codepoint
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

/**
 * Computes responsive typography sizing so short, long (up to 260 chars), multiline,
 * unbroken-token, and Unicode greetings always fit comfortably inside the stationery frame.
 */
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

async function waitForGreetingFonts(needsDevanagari: boolean): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    const fontLoadPromises: Array<Promise<unknown>> = [
      document.fonts.load('600 44px "Cormorant Garamond"'),
      document.fonts.load('italic 600 68px "Cormorant Garamond"'),
      document.fonts.load('400 38px "Playfair Display"'),
      document.fonts.load('600 21px "Montserrat"'),
    ];
    if (needsDevanagari) {
      fontLoadPromises.push(document.fonts.load('400 36px "Noto Serif Devanagari"'));
    }
    await Promise.race([
      Promise.allSettled(fontLoadPromises),
      new Promise<void>((resolve) => window.setTimeout(resolve, 750)),
    ]);
  } catch {
    // Graceful system-serif fallback if browser restricts font loading
  }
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

function drawCornerBrackets(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const arm = 26;
  ctx.save();
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.45)';
  ctx.lineWidth = 2;

  const corners: Array<[number, number, number, number]> = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];

  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * arm);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * arm, cy);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHeartDivider(ctx: CanvasRenderingContext2D, centerX: number, centerY: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(16, 45, 85, 0.35)';
  ctx.lineWidth = 1.6;

  // Left & right hairline strokes
  ctx.beginPath();
  ctx.moveTo(centerX - 150, centerY);
  ctx.lineTo(centerX - 24, centerY);
  ctx.moveTo(centerX + 24, centerY);
  ctx.lineTo(centerX + 150, centerY);
  ctx.stroke();

  // Small ornamental dots
  ctx.fillStyle = '#24528A';
  for (const dx of [-24, 24, -150, 150]) {
    ctx.beginPath();
    ctx.arc(centerX + dx, centerY, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center heart icon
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
          logDevStage('Step 9b: canvas.toBlob callback fired', { size: result?.size ?? 0 });
          resolve(result);
        }, 'image/png', 1.0);
      } catch (err) {
        logDevStage('Step 9b: canvas.toBlob threw', { err: String(err) });
        resolve(null);
      }
    }),
    new Promise<null>((resolve) =>
      window.setTimeout(() => {
        logDevStage('Step 9b: canvas.toBlob timed out after 1800ms');
        resolve(null);
      }, 1800),
    ),
  ]);

  if (blob && blob.size > 0) {
    return { blob, fallbackDataUrl: null };
  }

  logDevStage('Step 9c: Falling back to canvas.toDataURL');
  try {
    const dataUrl = canvas.toDataURL('image/png');
    logDevStage('Step 9d: canvas.toDataURL finished', { len: dataUrl?.length ?? 0 });
    if (dataUrl && dataUrl.startsWith('data:image/png')) {
      return { blob: null, fallbackDataUrl: dataUrl };
    }
  } catch (err) {
    logDevStage('Step 9d: canvas.toDataURL threw', { err: String(err) });
  }

  return { blob: null, fallbackDataUrl: null };
}

/**
 * Independent HTML5 Canvas 1080x1350 PNG greeting card generator.
 * Replaces fragile DOM-cloning screenshots with deterministic pixel painting.
 */
export async function generatePersonalGreetingCardPng(params: {
  guestName: string;
  wishes: string;
}): Promise<GeneratedGreetingCardResult> {
  const cleanName = params.guestName.trim();
  const cleanWishes = params.wishes.replace(/\r\n/g, '\n').trim();

  // Step 1: Validate inputs
  logDevStage('Step 1: Validate inputs', {
    nameLength: cleanName.length,
    wishesLength: cleanWishes.length,
  });
  if (!cleanName || !cleanWishes) {
    throw new Error('Missing guest name or wishes for card generation.');
  }

  // Step 2: Prepare high-resolution 1080x1350 Canvas with direct CPU readback
  logDevStage('Step 2: Initialize 1080x1350 Canvas');
  const canvas = document.createElement('canvas');
  canvas.width = GREETING_CARD_WIDTH;
  canvas.height = GREETING_CARD_HEIGHT;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('2D rendering context is unavailable.');
  }

  // Step 3 & 4: Load fonts and decode Ganpati illustration in parallel with safe timeouts
  logDevStage('Step 3 & 4: Await web fonts and Ganpati illustration');
  const needsDevanagari = /[\u0900-\u097F]/.test(`${cleanName}${cleanWishes}`);
  const [, ganpatiImage] = await Promise.all([
    waitForGreetingFonts(needsDevanagari),
    loadImageAsset(INVITATION_CONTENT.ganpatiSrc),
  ]);

  // Step 5: Paint navy-and-white textured stationery background & double framing
  logDevStage('Step 5: Paint stationery card background and matting');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, GREETING_CARD_WIDTH, GREETING_CARD_HEIGHT);

  // Outer navy border card
  drawRoundedRectPath(ctx, 18, 18, GREETING_CARD_WIDTH - 36, GREETING_CARD_HEIGHT - 36, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#102D55';
  ctx.stroke();

  // Inner cotton stationery paper fill
  drawRoundedRectPath(ctx, 44, 44, GREETING_CARD_WIDTH - 88, GREETING_CARD_HEIGHT - 88, 32);
  const paperGradient = ctx.createLinearGradient(0, 44, 0, GREETING_CARD_HEIGHT - 44);
  paperGradient.addColorStop(0, '#FFFFFF');
  paperGradient.addColorStop(0.5, '#FAFBFD');
  paperGradient.addColorStop(1, '#F5F8FC');
  ctx.fillStyle = paperGradient;
  ctx.fill();

  // Subtle architectural dot paper texture inside inner bounds using fast CanvasPattern
  const dotPattern = createPaperDotPattern(ctx);
  if (dotPattern) {
    ctx.save();
    drawRoundedRectPath(ctx, 44, 44, GREETING_CARD_WIDTH - 88, GREETING_CARD_HEIGHT - 88, 32);
    ctx.clip();
    ctx.fillStyle = dotPattern;
    ctx.fillRect(44, 44, GREETING_CARD_WIDTH - 88, GREETING_CARD_HEIGHT - 88);
    ctx.restore();
  }

  // Inner primary border & soft-blue matting border
  drawRoundedRectPath(ctx, 44, 44, GREETING_CARD_WIDTH - 88, GREETING_CARD_HEIGHT - 88, 32);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(16, 45, 85, 0.85)';
  ctx.stroke();

  drawRoundedRectPath(ctx, 64, 64, GREETING_CARD_WIDTH - 128, GREETING_CARD_HEIGHT - 128, 22);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(65, 106, 158, 0.28)';
  ctx.stroke();

  drawCornerBrackets(ctx, 90, 90, GREETING_CARD_WIDTH - 180, GREETING_CARD_HEIGHT - 180);

  // Step 6: Draw Top Header (Ganpati + Couple Names + Card Subtitle)
  logDevStage('Step 6: Draw header crest & typography');
  const cx = GREETING_CARD_WIDTH / 2;
  if (ganpatiImage) {
    const targetH = 142;
    const targetW = Math.round((ganpatiImage.naturalWidth / ganpatiImage.naturalHeight) * targetH);
    ctx.drawImage(ganpatiImage, cx - targetW / 2, 106, targetW, targetH);
  } else {
    drawVectorGanpatiFallbackCrest(ctx, cx, 176);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#102D55';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('DHANASHREE & CHETAN', cx, 304);

  ctx.fillStyle = '#24528A';
  ctx.font = '600 20px "Montserrat", system-ui, sans-serif';
  ctx.fillText('A  L I T T L E  M E S S A G E  F O R  Y O U', cx, 344);

  // Step 7: Draw Divider, Visitor Name & Visitor Wishes with adaptive wrapping
  logDevStage('Step 7: Measure & wrap personalised visitor name and wishes');
  drawHeartDivider(ctx, cx, 408);

  const bodyTop = 468;
  const footerStart = 1138;
  const maxBodyHeight = footerStart - bodyTop - 32;
  const maxTextWidth = GREETING_CARD_WIDTH - 220;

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

  // Paint visitor name
  ctx.fillStyle = '#0B2142';
  ctx.textBaseline = 'top';
  ctx.font = `italic 600 ${layout.nameFontSize}px "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
  for (const line of layout.nameLines) {
    ctx.fillText(line, cx, cursorY);
    cursorY += layout.nameLineHeight;
  }

  // Subtle decorative hairline beneath guest name
  ctx.strokeStyle = 'rgba(36, 82, 138, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 46, cursorY + 12);
  ctx.lineTo(cx + 46, cursorY + 12);
  ctx.stroke();

  cursorY += 36;

  // Paint visitor wishes line-by-line
  ctx.fillStyle = '#102D55';
  ctx.font = `400 ${layout.messageFontSize}px "Playfair Display", "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif`;
  for (const line of layout.messageLines) {
    if (line) {
      ctx.fillText(line, cx, cursorY);
    }
    cursorY += layout.messageLineHeight;
  }

  // Step 8: Draw Bottom Stationery Sign-off & D&C Monogram
  logDevStage('Step 8: Draw footer sign-off and D&C monogram');
  ctx.strokeStyle = 'rgba(16, 45, 85, 0.30)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 56, 1142);
  ctx.lineTo(cx + 56, 1142);
  ctx.stroke();

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#24528A';
  ctx.font = '600 19px "Montserrat", system-ui, sans-serif';
  ctx.fillText('W I T H  L O V E  A N D  B E S T  W I S H E S', cx, 1184);

  drawDCMonogram(ctx, cx, 1244);

  // Step 9: Export Canvas to PNG Blob (with toDataURL fallback)
  logDevStage('Step 9: Export Canvas PNG blob');
  const filename = buildGreetingFilename(cleanName);
  const { blob, fallbackDataUrl } = await canvasToPngBlob(canvas);

  let file: File | null = null;
  let previewUrl = '';
  let usedObjectUrl = false;

  if (blob) {
    // Step 10: Construct validated non-zero PNG File
    file = new File([blob], filename, { type: 'image/png' });
    previewUrl = URL.createObjectURL(blob);
    usedObjectUrl = true;
  } else if (fallbackDataUrl) {
    file = dataUrlToPngFile(fallbackDataUrl, filename);
    previewUrl = fallbackDataUrl;
    usedObjectUrl = false;
  }

  // Step 11: Validate resulting File & Preview URL
  if (!file || file.size <= 0 || !previewUrl) {
    logDevStage('Step 11: PNG export validation failed');
    throw new Error('Generated PNG file was empty.');
  }

  logDevStage('Step 12: Card PNG ready', {
    filename: file.name,
    bytes: file.size,
    width: GREETING_CARD_WIDTH,
    height: GREETING_CARD_HEIGHT,
  });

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
