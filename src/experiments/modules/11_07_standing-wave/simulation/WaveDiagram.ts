import type {SimConfig,PhysicsMetrics,Profile} from '../model/types'
import {sampleProfile} from '../model/physics'
export function draw2DWaveDiagram(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cfg: SimConfig,
  metrics: PhysicsMetrics,
  profile: Profile,
  phase: number
) {
  ctx.fillStyle = '#07111f';
  ctx.fillRect(0, 0, w, h);

  const padL = 36;
  const padR = 24;
  const drawW = w - padL - padR;
  const cy = h * 0.47;
  const ampPx = h * 0.3;

  // Vẽ trục cân bằng
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, cy);
  ctx.lineTo(padL + drawW, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  // Khung ống cho chế độ ống sáo / kèn
  const isPipe = cfg.system === 'open-open' || cfg.system === 'closed-open';
  if (isPipe) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, cy - ampPx - 6);
    ctx.lineTo(padL + drawW, cy - ampPx - 6);
    ctx.moveTo(padL, cy + ampPx + 6);
    ctx.lineTo(padL + drawW, cy + ampPx + 6);
    if (cfg.system === 'closed-open') {
      ctx.moveTo(padL, cy - ampPx - 6);
      ctx.lineTo(padL, cy + ampPx + 6);
    }
    ctx.stroke();
  }

  // Vẽ đường bao bụng sóng (nét đứt xanh nhạt)
  if (cfg.showEnvelope && metrics.isResonant) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.4;
    for (const sign of [1, -1]) {
      ctx.beginPath();
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const x = padL + u * drawW;
        const y = cy - sign * profile.amplitude[Math.round(u*240)] * ampPx;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  // Vẽ sóng dao động tức thời
  ctx.strokeStyle = metrics.isResonant ? '#2dd4bf' : '#94a3b8';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  for(let i=0;i<=240;i++){const u=i/240,x=padL+u*drawW,y=cy-sampleProfile(profile,u,phase)*ampPx;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
  ctx.stroke();

  // Đánh dấu Nút (N - đỏ) & Bụng (B - vàng) + kích thước λ/2 hoặc λ/4
  if (cfg.showMarkers && metrics.isResonant) {
    // Nút sóng
    metrics.nodePositions.forEach((u, idx) => {
      const x = padL + u * drawW;
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(x, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fda4af';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`N${idx + 1}`, x, cy + 16);
    });

    // Bụng sóng
    metrics.antiPositions.forEach((u, idx) => {
      const x = padL + u * drawW;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(x, cy - profile.amplitude[Math.round(u*240)]*ampPx, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`B${idx + 1}`, x, cy - profile.amplitude[Math.round(u*240)]*ampPx - 6);
    });

    // Chú thích 1 đoạn đặc trưng ở đáy: λ/2 giữa 2 nút liên tiếp, hoặc λ/4 nếu chỉ có 1 nút
    const yDim = h - 14;
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = '#7dd3fc';
    ctx.lineWidth = 1.4;
    ctx.font = 'bold 10.5px monospace';
    ctx.textAlign = 'center';

    if (metrics.nodePositions.length >= 2) {
      const x1 = padL + metrics.nodePositions[0] * drawW;
      const x2 = padL + metrics.nodePositions[1] * drawW;
      ctx.beginPath();
      ctx.moveTo(x1, yDim);
      ctx.lineTo(x2, yDim);
      ctx.moveTo(x1, yDim - 4);
      ctx.lineTo(x1, yDim + 4);
      ctx.moveTo(x2, yDim - 4);
      ctx.lineTo(x2, yDim + 4);
      ctx.stroke();
      ctx.fillText(`λ/2 = ${(metrics.modalLambda / 2).toFixed(2)} m`, (x1 + x2) / 2, yDim - 4);
    } else if (metrics.nodePositions.length === 1 && metrics.antiPositions.length >= 1) {
      const x1 = padL + metrics.nodePositions[0] * drawW;
      const x2 = padL + metrics.antiPositions[0] * drawW;
      ctx.beginPath();
      ctx.moveTo(x1, yDim);
      ctx.lineTo(x2, yDim);
      ctx.moveTo(x1, yDim - 4);
      ctx.lineTo(x1, yDim + 4);
      ctx.moveTo(x2, yDim - 4);
      ctx.lineTo(x2, yDim + 4);
      ctx.stroke();
      ctx.fillText(`λ/4 = ${(metrics.modalLambda / 4).toFixed(2)} m`, (x1 + x2) / 2, yDim - 4);
    }
  }

  // Nhãn đầu L
  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('0', padL - 12, cy + 4);
  ctx.textAlign = 'right';
  ctx.fillText(`L=${cfg.L.toFixed(2)}m`, w - 4, h - 6);
}

