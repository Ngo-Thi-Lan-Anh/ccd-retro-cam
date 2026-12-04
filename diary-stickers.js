window.DiaryLibrary = (() => {
  const NEWSPRINT_CUTOUT_COLORS = [
    { bg: '#f4ebd0', fg: '#141414', font: 'Georgia, "Times New Roman", serif', style: 'italic' },
    { bg: '#e63928', fg: '#fff8e7', font: '"Impact", "Arial Black", sans-serif', style: 'normal' },
    { bg: '#f5c52b', fg: '#111827', font: '"Courier New", monospace', style: 'bold' },
    { bg: '#2b6cb0', fg: '#f8fafc', font: 'Georgia, serif', style: 'normal' },
    { bg: '#2f855a', fg: '#fefcbf', font: '"Courier New", monospace', style: 'bold' },
    { bg: '#d69e2e', fg: '#1a202c', font: '"Times New Roman", serif', style: 'bold' },
    { bg: '#edf2f7', fg: '#c53030', font: '"Arial Black", sans-serif', style: 'normal' },
    { bg: '#1a202c', fg: '#f7fafc', font: '"Courier New", monospace', style: 'normal' }
  ];

  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?#&+'.split('');

  const STICKER_CATALOG = [
    // Nét vẽ nghệch ngoạc (Rough.js)
    { id: 'sc_star', label: '✎ Sao nguệch ngoạc', category: 'scribble', w: 72, h: 72 },
    { id: 'sc_heart', label: '✎ Tim gạch chéo', category: 'scribble', w: 72, h: 68 },
    { id: 'sc_arrow', label: '✎ Mũi tên vẽ tay', category: 'scribble', w: 94, h: 48 },
    { id: 'sc_swirl', label: '✎ Vòng xoáy bút bi', category: 'scribble', w: 72, h: 72 },
    { id: 'sc_fish', label: '✎ Cá phác thảo', category: 'scribble', w: 92, h: 56 },
    { id: 'sc_flower', label: '✎ Hoa nét bút', category: 'scribble', w: 74, h: 74 },
    { id: 'sc_cloud', label: '✎ Đám mây nguệch ngoạc', category: 'scribble', w: 88, h: 56 },

    // Sticker Pixel Art
    { id: 'px_tv', label: '👾 Tivi Pixel', category: 'pixel', w: 72, h: 64 },
    { id: 'px_fish', label: '👾 Cá Pixel', category: 'pixel', w: 72, h: 52 },
    { id: 'px_heart', label: '👾 Tim Pixel', category: 'pixel', w: 60, h: 56 },
    { id: 'px_star', label: '👾 Sao Pixel', category: 'pixel', w: 64, h: 64 },
    { id: 'px_cd', label: '👾 Đĩa Pixel', category: 'pixel', w: 64, h: 64 },
    { id: 'px_cat', label: '👾 Mèo Pixel', category: 'pixel', w: 64, h: 64 },

    // Cắt dán báo / biên lai / băng keo
    { id: 'rl_receipt', label: '🧾 Biên lai cũ', category: 'cutout', w: 98, h: 128 },
    { id: 'rl_article', label: '📰 Mẩu báo cắt', category: 'cutout', w: 132, h: 88 },
    { id: 'rl_tape_y', label: '🩹 Băng keo vàng', category: 'cutout', w: 108, h: 28 },
    { id: 'rl_tape_p', label: '🩹 Băng keo caro', category: 'cutout', w: 108, h: 28 }
  ];

  // Nền giấy báo thật có cột báo, tiêu đề, chữ mờ và vân giấy
  function drawRealNewsprintBackground(ctx, w, h) {
    ctx.save();

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#eadfc5');
    grad.addColorStop(0.5, '#e3d5b7');
    grad.addColorStop(1, '#dccba9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(72, 54, 32, 0.06)';
    for (let i = 0; i < 650; i++) {
      ctx.fillRect((i * 137) % w, (i * 223) % h, 2, 1.2);
    }

    ctx.strokeStyle = 'rgba(45, 36, 26, 0.24)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, 66);
    ctx.lineTo(w - 28, 66);
    ctx.moveTo(28, 71);
    ctx.lineTo(w - 28, 71);
    ctx.stroke();

    ctx.fillStyle = 'rgba(42, 33, 24, 0.22)';
    ctx.font = 'bold 28px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE DAILY CHRONICLE • ARCHIVE', w / 2, 52);

    const marginX = 28;
    const colGap = 16;
    const cols = 3;
    const colW = (w - marginX * 2 - colGap * (cols - 1)) / cols;
    const startY = 92;

    for (let c = 0; c < cols; c++) {
      const cx = marginX + c * (colW + colGap);

      if (c > 0) {
        ctx.strokeStyle = 'rgba(50, 40, 30, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - colGap / 2, startY);
        ctx.lineTo(cx - colGap / 2, h - 28);
        ctx.stroke();
      }

      if (c === 1) {
        ctx.strokeStyle = 'rgba(50, 40, 30, 0.18)';
        ctx.strokeRect(cx + 4, startY + 6, colW - 8, 76);
      }

      const lineStart = c === 1 ? startY + 96 : startY + 12;
      for (let y = lineStart; y < h - 34; y += 9) {
        const seed = (c * 31 + y * 13) % 10;
        const lineLen = seed === 0 ? colW * 0.52 : colW * (0.82 + (seed % 3) * 0.06);
        ctx.fillStyle = (y % 45 === 0) ? 'rgba(40, 32, 24, 0.24)' : 'rgba(45, 36, 28, 0.13)';
        ctx.fillRect(cx, y, Math.min(colW, lineLen), (y % 45 === 0) ? 3.2 : 2);
      }
    }

    ctx.restore();
  }

  function drawPixelMatrix(ctx, matrix, palette, pxSize = 5) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const ox = -(cols * pxSize) / 2;
    const oy = -(rows * pxSize) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = matrix[r][c];
        if (ch === '.' || !palette[ch]) continue;
        ctx.fillStyle = palette[ch];
        ctx.fillRect(ox + c * pxSize, oy + r * pxSize, pxSize + 0.3, pxSize + 0.3);
      }
    }
  }

  const bakedCache = new Map();

  function getBakedStickerImage(id, w, h) {
    if (bakedCache.has(id)) return bakedCache.get(id);

    const off = document.createElement('canvas');
    const pad = 24;
    off.width = w + pad * 2;
    off.height = h + pad * 2;
    const oCtx = off.getContext('2d');
    oCtx.translate(off.width / 2, off.height / 2);

    const rc = window.rough ? window.rough.canvas(off) : null;

    switch (id) {
      case 'sc_star': {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? 28 : 12;
          const ang = (i * Math.PI) / 5 - Math.PI / 2;
          pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        if (rc) {
          rc.polygon(pts, {
            roughness: 2.3,
            bowing: 2.2,
            stroke: '#18181b',
            strokeWidth: 2,
            fill: '#facc15',
            fillStyle: 'hachure',
            hachureAngle: -41,
            hachureGap: 5
          });
        }
        break;
      }

      case 'sc_heart': {
        if (rc) {
          rc.path('M 0 22 C -32 -2, -26 -28, 0 -10 C 26 -28, 32 -2, 0 22 Z', {
            roughness: 2.2,
            bowing: 2,
            stroke: '#991b1b',
            strokeWidth: 2.2,
            fill: '#ef4444',
            fillStyle: 'zigzag',
            hachureGap: 5
          });
        }
        break;
      }

      case 'sc_arrow': {
        if (rc) {
          rc.curve([[-38, 10], [-14, -8], [10, 4], [34, -8]], {
            roughness: 2.4,
            stroke: '#111827',
            strokeWidth: 2.3
          });
          rc.line(21, -15, 35, -8, { roughness: 2.1, stroke: '#111827', strokeWidth: 2.3 });
          rc.line(24, 5, 35, -8, { roughness: 2.1, stroke: '#111827', strokeWidth: 2.3 });
        }
        break;
      }

      case 'sc_swirl': {
        const pts = [];
        for (let t = 0; t <= 48; t++) {
          const ang = t * 0.33;
          const r = t * 0.56;
          pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        if (rc) {
          rc.curve(pts, { roughness: 1.9, stroke: '#1d4ed8', strokeWidth: 2 });
        }
        break;
      }

      case 'sc_fish': {
        if (rc) {
          rc.ellipse(-6, 0, 48, 24, {
            roughness: 2.3,
            stroke: '#1f2937',
            strokeWidth: 2,
            fill: '#fb923c',
            fillStyle: 'hachure',
            hachureGap: 5
          });
          rc.polygon([[18, 0], [36, -13], [31, 0], [36, 13]], {
            roughness: 2.2,
            stroke: '#1f2937',
            strokeWidth: 2,
            fill: '#fdba74'
          });
          rc.circle(-18, -3, 5, { roughness: 1.5, fill: '#111827', fillStyle: 'solid' });
        }
        break;
      }

      case 'sc_flower': {
        if (rc) {
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            rc.circle(Math.cos(a) * 15, Math.sin(a) * 15, 19, {
              roughness: 2.2,
              stroke: '#1f2937',
              strokeWidth: 1.8,
              fill: '#fbcfe8',
              fillStyle: 'hachure',
              hachureGap: 4
            });
          }
          rc.circle(0, 0, 14, {
            roughness: 1.8,
            stroke: '#1f2937',
            strokeWidth: 2,
            fill: '#facc15',
            fillStyle: 'solid'
          });
        }
        break;
      }

      case 'sc_cloud': {
        if (rc) {
          rc.path('M -24 12 C -36 12, -38 -4, -24 -6 C -22 -20, -2 -22, 4 -10 C 16 -18, 32 -10, 28 4 C 36 8, 32 16, 20 14 Z', {
            roughness: 2.4,
            bowing: 2.5,
            stroke: '#334155',
            strokeWidth: 2,
            fill: '#e0f2fe',
            fillStyle: 'hachure',
            hachureGap: 5
          });
        }
        break;
      }

      case 'px_tv': {
        drawPixelMatrix(oCtx, [
          '..Y.......Y..',
          '...Y.....Y...',
          '....Y...Y....',
          '.BBBBBBBBBBB.',
          '.BGGGGGGGGGB.',
          '.BGWGGGGGGGB.',
          '.BGGGGGGGGGB.',
          '.BGGGGGGGGGB.',
          '.BBBBBBBBBBB.',
          '..B.......B..'
        ], { B: '#334155', G: '#86efac', W: '#ffffff', Y: '#facc15' }, 5);
        break;
      }

      case 'px_fish': {
        drawPixelMatrix(oCtx, [
          '......OO....O',
          '...OOOOOO..OO',
          '.OOOOOOOOOOOO',
          'OOWOOOOOOOOOO',
          '.OOOOOOOOOOOO',
          '...OOOOOO..OO',
          '......OO....O'
        ], { O: '#f97316', W: '#111827' }, 5);
        break;
      }

      case 'px_heart': {
        drawPixelMatrix(oCtx, [
          '.RR..RR.',
          'RRRRRRRR',
          'RRWRRRRR',
          'RRRRRRRR',
          '.RRRRRR.',
          '..RRRR..',
          '...RR...'
        ], { R: '#ef4444', W: '#fecaca' }, 6);
        break;
      }

      case 'px_star': {
        drawPixelMatrix(oCtx, [
          '....YY....',
          '....YY....',
          '..YYYYYY..',
          'YYYYYYYYYY',
          '.YYYYYYYY.',
          '..YYYYYY..',
          '..YY..YY..',
          '.YY....YY.'
        ], { Y: '#fde047' }, 6);
        break;
      }

      case 'px_cd': {
        drawPixelMatrix(oCtx, [
          '...SSSS...',
          '.SSBBBBSS.',
          '.SBWWWWBS.',
          'SBW....WBS',
          'SBW....WBS',
          '.SBWWWWBS.',
          '.SSBBBBSS.',
          '...SSSS...'
        ], { S: '#94a3b8', B: '#bae6fd', W: '#ffffff' }, 6);
        break;
      }

      case 'px_cat': {
        drawPixelMatrix(oCtx, [
          '.CC....CC.',
          'CCC....CCC',
          'CCCCCCCCCC',
          'CCKCCCCKCC',
          'CCCCCCCCCC',
          '.CCCCCCCC.',
          '..CCCCCC..'
        ], { C: '#fdba74', K: '#1e293b' }, 6);
        break;
      }

      case 'rl_receipt': {
        oCtx.fillStyle = '#fcf9ef';
        oCtx.fillRect(-w / 2, -h / 2, w, h);
        oCtx.fillStyle = '#1f2937';
        oCtx.font = 'bold 10px "Courier New", monospace';
        oCtx.textAlign = 'center';
        oCtx.fillText('RECEIPT #0304', 0, -h / 2 + 18);
        oCtx.fillStyle = '#4b5563';
        for (let y = -h / 2 + 30; y < h / 2 - 14; y += 9) {
          oCtx.fillRect(-w / 2 + 10, y, w - 20 - ((y * 7) % 18), 2.2);
        }
        break;
      }

      case 'rl_article': {
        oCtx.fillStyle = '#f3ead2';
        oCtx.fillRect(-w / 2, -h / 2, w, h);
        oCtx.fillStyle = '#111827';
        oCtx.font = 'bold 11px Georgia, serif';
        oCtx.textAlign = 'left';
        oCtx.fillText('SPECIAL EDITION', -w / 2 + 9, -h / 2 + 17);
        oCtx.fillStyle = '#52525b';
        for (let y = -h / 2 + 27; y < h / 2 - 10; y += 8) {
          oCtx.fillRect(-w / 2 + 9, y, w - 18, 2);
        }
        break;
      }

      case 'rl_tape_y': {
        oCtx.fillStyle = 'rgba(246, 212, 92, 0.78)';
        oCtx.fillRect(-w / 2, -h / 2, w, h);
        break;
      }

      case 'rl_tape_p': {
        oCtx.fillStyle = 'rgba(244, 143, 177, 0.76)';
        oCtx.fillRect(-w / 2, -h / 2, w, h);
        oCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        for (let x = -w / 2 + 6; x < w / 2 - 4; x += 12) {
          oCtx.fillRect(x, -h / 2, 6, h);
        }
        break;
      }
    }

    bakedCache.set(id, off);
    return off;
  }

  return {
    STICKER_CATALOG,
    NEWSPRINT_CUTOUT_COLORS,
    ALPHABET,
    drawRealNewsprintBackground,
    getBakedStickerImage
  };
})();