import type { SignalSession } from '../controller/signalSession'

export function drawOscilloscopeScreen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sim: SignalSession
) {
  ctx.fillStyle = '#031514';
  ctx.fillRect(0, 0, w, h);

  if (!sim.settings.isPowerOn) {
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('POWER OFF', w / 2, h / 2);
    return;
  }

  const cols = 10;
  const rows = 8;
  const stepX = w / cols;
  const stepY = h / rows;

  ctx.strokeStyle = 'rgba(45, 212, 191, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 1; i < cols; i++) {
    ctx.moveTo(i * stepX, 0);
    ctx.lineTo(i * stepX, h);
  }
  for (let j = 1; j < rows; j++) {
    ctx.moveTo(0, j * stepY);
    ctx.lineTo(w, j * stepY);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(45, 212, 191, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.moveTo(w / 2, 0);
  ctx.lineTo(w / 2, h);
  ctx.stroke();

  const frame = sim.frame;
  const sampleCount = frame ? frame.samples.length - 1 : 1;
  const samples = Math.max(1, Math.min(sampleCount, Math.ceil(w)));
  ctx.strokeStyle = sim.isHeld ? '#fbbf24' : '#2dd4bf';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = sim.isHeld ? '#f59e0b' : '#14b8a6';
  ctx.shadowBlur = 7;

  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = u * w;
    const v = frame?.samples[Math.round(u * sampleCount)] ?? 0;
    const y = h / 2 - (v / sim.settings.voltsDiv) * stepY;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = '#99f6e4';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`TIME: ${(sim.frame?.timeDivMs ?? sim.settings.timeDivMs)} ms/div`, 8, 15);
  ctx.fillText(`CH1: ${sim.settings.voltsDiv} V/div`, 8, 28);

  ctx.textAlign = 'right';
  ctx.fillStyle = sim.isHeld ? '#fbbf24' : '#34d399';
  ctx.fillText(sim.isHeld ? 'HOLD (GIỮ SÓNG)' : 'TRIG: AUTO', w - 8, 15);

  if (sim.isHeld && sim.heldEstimate) {
    const T_ms = sim.heldEstimate.periodMs;
    const onePeriodPx = (T_ms / (sim.frame?.timeDivMs ?? sim.settings.timeDivMs)) * stepX;
    if (onePeriodPx > 14 && onePeriodPx < w - 20) {
      const x1 = stepX * 2;
      const x2 = x1 + onePeriodPx;
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x1, 32);
      ctx.lineTo(x1, h - 18);
      ctx.moveTo(x2, 32);
      ctx.lineTo(x2, h - 18);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`T = ${T_ms.toFixed(2)} ms (${(T_ms / (sim.frame?.timeDivMs ?? sim.settings.timeDivMs)).toFixed(2)} ô)`, (x1 + x2) / 2, h - 5);
    }
  }
}

