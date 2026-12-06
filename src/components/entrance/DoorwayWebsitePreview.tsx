import React, { useEffect, useRef } from 'react';
import { INVITATION_CONTENT } from '../../data/invitation';
import { getBotanicalCornerClusterDataUrl } from '../../utils/floralSvg';

const PREVIEW_W = 640;
const PREVIEW_H = 960;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Renders a razor-sharp 640x960 GPU-backed partial view of the actual wedding invitation
 * website hero & invitation card so peering through the open second doorway stays crystal
 * sharp even as the entrance stage scales 4.6x -> 6.8x.
 */
export const DoorwayWebsitePreview: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;

    const paint = (
      ganpati: HTMLImageElement | null,
      floral: HTMLImageElement | null,
    ) => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Crisp White Website Canvas + Minimal Top Navbar
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, PREVIEW_W, PREVIEW_H);

      ctx.strokeStyle = '#D5E1F0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 84);
      ctx.lineTo(PREVIEW_W, 84);
      ctx.stroke();

      // Navbar D&C Monogram + Title
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#102D55';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(64, 42, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#102D55';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 600 16px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('D&C', 64, 43);

      ctx.textAlign = 'left';
      ctx.font = '600 20px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('DHANASHREE & CHETAN', 98, 43);
      ctx.restore();

      // 2. Rounded Deep-Navy Website Hero Container
      drawRoundedRect(ctx, 24, 106, PREVIEW_W - 48, PREVIEW_H - 130, 40);
      const heroGrad = ctx.createLinearGradient(0, 106, 0, PREVIEW_H - 24);
      heroGrad.addColorStop(0, '#12325F');
      heroGrad.addColorStop(0.45, '#0B2142');
      heroGrad.addColorStop(1, '#081A35');
      ctx.fillStyle = heroGrad;
      ctx.fill();

      // Subtle atmospheric lighting behind invitation card
      const glow = ctx.createRadialGradient(
        PREVIEW_W / 2,
        240,
        30,
        PREVIEW_W / 2,
        440,
        420,
      );
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      glow.addColorStop(1, 'rgba(11, 33, 66, 0)');
      ctx.fillStyle = glow;
      ctx.fill();

      // Hero Eyebrow Label
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#D5E1F0';
      ctx.font = '600 15px "Montserrat", sans-serif';
      ctx.fillText('E N G A G E M E N T   I N V I T A T I O N', PREVIEW_W / 2, 156);

      // 3. Authentic White-and-Blue Wedding Invitation Card Framed Inside Hero
      const cardX = 66;
      const cardY = 182;
      const cardW = PREVIEW_W - 132;
      const cardH = 724;

      ctx.save();
      ctx.shadowColor = 'rgba(5, 16, 36, 0.55)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 30);
      const cardGrad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
      cardGrad.addColorStop(0, '#FFFFFF');
      cardGrad.addColorStop(1, '#F6F9FD');
      ctx.fillStyle = cardGrad;
      ctx.fill();
      ctx.restore();

      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 30);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.stroke();

      // Inner Crisp Navy Border
      const innerX = cardX + 18;
      const innerY = cardY + 18;
      const innerW = cardW - 36;
      const innerH = cardH - 36;

      if (floral) {
        ctx.save();
        drawRoundedRect(ctx, innerX, innerY, innerW, innerH, 20);
        ctx.clip();
        ctx.globalAlpha = 0.9;
        const size = 128;
        ctx.drawImage(floral, innerX - 6, innerY - 6, size, size);
        ctx.save();
        ctx.translate(innerX + innerW + 6, innerY + innerH + 6);
        ctx.rotate(Math.PI);
        ctx.drawImage(floral, 0, 0, size, size);
        ctx.restore();
        ctx.restore();
      }

      drawRoundedRect(ctx, innerX, innerY, innerW, innerH, 20);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = 'rgba(16, 45, 85, 0.85)';
      ctx.stroke();

      const cx = PREVIEW_W / 2;

      // Original Ganpati Artwork
      if (ganpati) {
        const targetH = 146;
        const targetW = Math.round((ganpati.naturalWidth / ganpati.naturalHeight) * targetH);
        ctx.drawImage(ganpati, cx - targetW / 2, cardY + 38, targetW, targetH);
      }

      // Sanskrit Blessing
      ctx.fillStyle = '#102D55';
      ctx.font = '500 22px "Noto Serif Devanagari", Georgia, serif';
      ctx.fillText(INVITATION_CONTENT.blessing, cx, cardY + 218);

      // Prominent Calligraphic Couple Names
      ctx.font = 'italic 600 64px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(INVITATION_CONTENT.bride, cx, cardY + 292);

      ctx.strokeStyle = 'rgba(16, 45, 85, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 106, cardY + 322);
      ctx.lineTo(cx - 26, cardY + 322);
      ctx.moveTo(cx + 26, cardY + 322);
      ctx.lineTo(cx + 106, cardY + 322);
      ctx.stroke();

      ctx.fillStyle = '#24528A';
      ctx.font = 'italic 500 36px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('&', cx, cardY + 334);

      ctx.fillStyle = '#102D55';
      ctx.font = 'italic 600 64px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(INVITATION_CONTENT.groom, cx, cardY + 402);

      // Heart Divider
      const heartY = cardY + 436;
      ctx.strokeStyle = 'rgba(16, 45, 85, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 118, heartY);
      ctx.lineTo(cx - 20, heartY);
      ctx.moveTo(cx + 20, heartY);
      ctx.lineTo(cx + 118, heartY);
      ctx.stroke();

      ctx.fillStyle = '#102D55';
      ctx.beginPath();
      ctx.moveTo(cx, heartY + 8);
      ctx.bezierCurveTo(cx - 11, heartY - 2, cx - 9, heartY - 11, cx, heartY - 4);
      ctx.bezierCurveTo(cx + 9, heartY - 11, cx + 11, heartY - 2, cx, heartY + 8);
      ctx.closePath();
      ctx.fill();

      // Occasion Title
      ctx.fillStyle = '#102D55';
      ctx.font = '700 19px "Montserrat", sans-serif';
      ctx.fillText('E N G A G E M E N T', cx, cardY + 480);

      // Date & Time Section
      ctx.strokeStyle = 'rgba(16, 45, 85, 0.22)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 168, cardY + 506);
      ctx.lineTo(cx + 168, cardY + 506);
      ctx.moveTo(cx - 168, cardY + 596);
      ctx.lineTo(cx + 168, cardY + 596);
      ctx.stroke();

      ctx.fillStyle = '#102D55';
      ctx.font = '400 25px "Playfair Display", Georgia, serif';
      ctx.fillText('12 DECEMBER 2026', cx, cardY + 544);

      ctx.fillStyle = '#24528A';
      ctx.font = '600 18px "Montserrat", sans-serif';
      ctx.fillText('6:30 PM ONWARDS', cx, cardY + 578);

      // Venue Details
      ctx.fillStyle = '#102D55';
      ctx.font = '600 21px "Playfair Display", Georgia, serif';
      ctx.fillText('SHAHI BANQUET HALL,', cx, cardY + 636);

      ctx.fillStyle = '#416A9E';
      ctx.font = '400 18px "Playfair Display", Georgia, serif';
      ctx.fillText('Market Yard, Gultekadi, Pune', cx, cardY + 668);
    };

    const run = async () => {
      // Paint immediately once assets resolve, then repaint after webfonts settle
      const [ganpati, floral] = await Promise.all([
        loadImg(INVITATION_CONTENT.ganpatiSrc),
        loadImg(getBotanicalCornerClusterDataUrl()),
      ]);
      paint(ganpati, floral);

      if (typeof document !== 'undefined' && document.fonts) {
        try {
          await Promise.race([
            Promise.allSettled([
              document.fonts.load('italic 600 64px "Cormorant Garamond"'),
              document.fonts.load('400 25px "Playfair Display"'),
              document.fonts.load('700 19px "Montserrat"'),
              document.fonts.load('500 22px "Noto Serif Devanagari"'),
            ]),
            new Promise((resolve) => window.setTimeout(resolve, 900)),
          ]);
          paint(ganpati, floral);
        } catch {}
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={PREVIEW_W}
      height={PREVIEW_H}
      className="w-full h-full object-cover block"
      aria-hidden="true"
    />
  );
};
