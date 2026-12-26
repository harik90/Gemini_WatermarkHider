/**
 * Gemini & Veo Watermark Remover — 100% Client-Side Engine
 * Runs completely offline via Canvas 2D and MediaRecorder with zero uploads.
 */

'use strict';

(() => {
  const MASK_DATA_URIS = {
    48: 'data:image/png;base64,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',
    96: 'data:image/png;base64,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'
  };

  const PRESETS = {
    gemini_96: { label: 'Gemini Large (96px)', baseSize: 96, gain: 1.0, scale: 1.0, margin: 64, method: 'unblend', blur: 0, edgeHeal: 0.25 },
    gemini_48: { label: 'Gemini Small (48px)', baseSize: 48, gain: 1.0, scale: 1.0, margin: 32, method: 'unblend', blur: 0, edgeHeal: 0.35 },
    adaptive: { label: 'New Gemini / Adaptive (0.60x)', baseSize: 96, gain: 0.60, scale: 1.0, margin: 192, method: 'unblend', blur: 0, edgeHeal: 0.20 },
    inpaint: { label: 'Soft Corner Inpaint', baseSize: 96, gain: 1.0, scale: 1.0, margin: 48, method: 'inpaint', blur: 0, edgeHeal: 0 }
  };

  const clamp = (val, min, max) => (val < min ? min : val > max ? max : val);

  const maskStore = {
    48: null,
    96: null,
    scaledCache: new Map(),
    gradCache: new Map()
  };

  function blurMaskSeparable(src, w, h, sigma) {
    if (!sigma || sigma <= 0.05) return src;
    const radius = Math.max(1, Math.ceil(sigma * 2.2));
    const kernel = new Float32Array(radius * 2 + 1);
    let sum = 0;
    const denom = 2 * sigma * sigma;
    for (let k = -radius; k <= radius; k++) {
      const v = Math.exp(-(k * k) / denom);
      kernel[k + radius] = v;
      sum += v;
    }
    for (let k = 0; k < kernel.length; k++) kernel[k] /= sum;

    const tmp = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        let acc = 0;
        for (let k = -radius; k <= radius; k++) {
          const sx = clamp(x + k, 0, w - 1);
          acc += src[row + sx] * kernel[k + radius];
        }
        tmp[row + x] = acc;
      }
    }
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let acc = 0;
        for (let k = -radius; k <= radius; k++) {
          const sy = clamp(y + k, 0, h - 1);
          acc += tmp[sy * w + x] * kernel[k + radius];
        }
        out[y * w + x] = acc;
      }
    }
    return out;
  }

  function loadMask(size) {
    if (maskStore[size]) return Promise.resolve(maskStore[size]);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);
        const alpha = new Float32Array(size * size);
        for (let i = 0; i < size * size; i++) {
          const p = i * 4;
          alpha[i] = Math.max(data[p], data[p + 1], data[p + 2]) / 255.0;
        }
        maskStore[size] = alpha;
        resolve(alpha);
      };
      img.onerror = () => reject(new Error(`Failed to load ${size}px mask reference.`));
      img.src = MASK_DATA_URIS[size];
    });
  }

  function getScaledMask(baseSize, targetSize, blurSigma = 0) {
    const base = maskStore[baseSize];
    if (!base) return null;
    const sigmaKey = blurSigma > 0.05 ? Math.round(blurSigma * 10) / 10 : 0;
    const key = `${baseSize}:${targetSize}:${sigmaKey}`;
    const cached = maskStore.scaledCache.get(key);
    if (cached) return cached;

    let out;
    if (targetSize === baseSize) {
      out = sigmaKey > 0 ? blurMaskSeparable(base, baseSize, baseSize, sigmaKey) : base;
    } else {
      const resized = new Float32Array(targetSize * targetSize);
      const ratio = (baseSize - 1) / Math.max(1, targetSize - 1);
      for (let y = 0; y < targetSize; y++) {
        const sy = y * ratio;
        const y0 = Math.floor(sy);
        const y1 = Math.min(baseSize - 1, y0 + 1);
        const fy = sy - y0;
        for (let x = 0; x < targetSize; x++) {
          const sx = x * ratio;
          const x0 = Math.floor(sx);
          const x1 = Math.min(baseSize - 1, x0 + 1);
          const fx = sx - x0;
          const v00 = base[y0 * baseSize + x0];
          const v10 = base[y0 * baseSize + x1];
          const v01 = base[y1 * baseSize + x0];
          const v11 = base[y1 * baseSize + x1];
          resized[y * targetSize + x] =
            (v00 * (1 - fx) + v10 * fx) * (1 - fy) +
            (v01 * (1 - fx) + v11 * fx) * fy;
        }
      }
      out = sigmaKey > 0 ? blurMaskSeparable(resized, targetSize, targetSize, sigmaKey) : resized;
    }
    if (maskStore.scaledCache.size > 96) maskStore.scaledCache.clear();
    maskStore.scaledCache.set(key, out);
    return out;
  }

  function computeGradientField(gray, w, h) {
    const gx = new Float32Array(w * h);
    const gy = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        gx[row + x] = (gray[row + x + 1] - gray[row + x - 1]) * 0.5;
      }
    }
    for (let y = 1; y < h - 1; y++) {
      const rowPrev = (y - 1) * w;
      const rowNext = (y + 1) * w;
      const row = y * w;
      for (let x = 0; x < w; x++) {
        gy[row + x] = (gray[rowNext + x] - gray[rowPrev + x]) * 0.5;
      }
    }
    return { gx, gy };
  }

  function downsampleField(src, w, h, factor) {
    const cw = Math.floor(w / factor);
    const ch = Math.floor(h / factor);
    const out = new Float32Array(cw * ch);
    const inv = 1 / (factor * factor);
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        let sum = 0;
        for (let dy = 0; dy < factor; dy++) {
          const row = (y * factor + dy) * w + x * factor;
          for (let dx = 0; dx < factor; dx++) {
            sum += src[row + dx];
          }
        }
        out[y * cw + x] = sum * inv;
      }
    }
    return { data: out, w: cw, h: ch };
  }

  function buildSparseTemplate(mask, size, minMag = 0.025) {
    const { gx, gy } = computeGradientField(mask, size, size);
    const idxX = [];
    const idxY = [];
    const tvx = [];
    const tvy = [];
    let normSq = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const tx = gx[i];
        const ty = gy[i];
        const mag = Math.hypot(tx, ty);
        if (mag >= minMag) {
          idxX.push(x);
          idxY.push(y);
          tvx.push(tx);
          tvy.push(ty);
          normSq += tx * tx + ty * ty;
        }
      }
    }
    return {
      size,
      ix: new Int16Array(idxX),
      iy: new Int16Array(idxY),
      tx: new Float32Array(tvx),
      ty: new Float32Array(tvy),
      norm: Math.sqrt(normSq) || 1
    };
  }

  function getSparseGradTemplate(baseSize, targetSize, blurSigma = 0) {
    const sigmaKey = blurSigma > 0.05 ? Math.round(blurSigma * 10) / 10 : 0;
    const key = `g:${baseSize}:${targetSize}:${sigmaKey}`;
    const cached = maskStore.gradCache.get(key);
    if (cached) return cached;
    const mask = getScaledMask(baseSize, targetSize, sigmaKey);
    const tmpl = buildSparseTemplate(mask, targetSize, 0.02);
    if (maskStore.gradCache.size > 96) maskStore.gradCache.clear();
    maskStore.gradCache.set(key, tmpl);
    return tmpl;
  }

  /**
   * Sparse Vector-Gradient Normalized Cross-Correlation.
   * Immune to flat brightness shifts, shading ramps, straight background edges, and split light/dark regions.
   */
  function scoreSparseGrad(igx, igy, iw, ih, tmpl, ox, oy) {
    if (ox < 0 || oy < 0 || ox + tmpl.size > iw || oy + tmpl.size > ih) return -1;
    const { ix, iy, tx, ty, norm } = tmpl;
    const count = ix.length;
    if (count < 8) return -1;
    let dot = 0;
    let iNormSq = 0;
    for (let k = 0; k < count; k++) {
      const p = (oy + iy[k]) * iw + (ox + ix[k]);
      const vx = igx[p];
      const vy = igy[p];
      dot += vx * tx[k] + vy * ty[k];
      iNormSq += vx * vx + vy * vy;
    }
    if (iNormSq < 1e-3) return 0;
    return dot / (Math.sqrt(iNormSq) * norm);
  }

  /**
   * Robust boundary-normal pair median gain estimator.
   * Solves I_in - I_out ≈ g * alpha_in * (255 - I_out) across perpendicular boundary pairs,
   * rejecting edges/split backgrounds via median aggregation.
   */
  function estimateGainBoundaryPairs(rgbaOrGray, gw, gh, mask, size, x0, y0, isRgba = false) {
    const { gx, gy } = computeGradientField(mask, size, size);
    const step = Math.max(2.5, size * 0.075);
    const samples = [];
    for (let y = 1; y < size - 1; y++) {
      for (let x = 1; x < size - 1; x++) {
        const i = y * size + x;
        const mag = Math.hypot(gx[i], gy[i]);
        if (mag < 0.05) continue;
        const nx = gx[i] / mag;
        const ny = gy[i] / mag;
        const txIn = Math.round(x + nx * step);
        const tyIn = Math.round(y + ny * step);
        if (txIn < 0 || txIn >= size || tyIn < 0 || tyIn >= size) continue;
        const aIn = mask[tyIn * size + txIn];
        if (aIn < 0.25) continue;

        const ixIn = Math.round(x0 + x + nx * step);
        const iyIn = Math.round(y0 + y + ny * step);
        const ixOut = Math.round(x0 + x - nx * step);
        const iyOut = Math.round(y0 + y - ny * step);
        const ixOut2 = Math.round(x0 + x - nx * (step + 2.5));
        const iyOut2 = Math.round(y0 + y - ny * (step + 2.5));
        if (ixIn < 0 || ixIn >= gw || iyIn < 0 || iyIn >= gh) continue;
        if (ixOut < 0 || ixOut >= gw || iyOut < 0 || iyOut >= gh) continue;

        const pIn = iyIn * gw + ixIn;
        const pOut = iyOut * gw + ixOut;
        const pOut2 = ixOut2 >= 0 && ixOut2 < gw && iyOut2 >= 0 && iyOut2 < gh ? iyOut2 * gw + ixOut2 : -1;

        if (isRgba) {
          // Pick the color channel with the largest headroom (255 - out) — 5× sharper on bright yellow/red/cyan!
          const oBase = pOut * 4;
          const iBase = pIn * 4;
          let bestC = 0;
          let minOut = rgbaOrGray[oBase];
          if (rgbaOrGray[oBase + 1] < minOut) { minOut = rgbaOrGray[oBase + 1]; bestC = 1; }
          if (rgbaOrGray[oBase + 2] < minOut) { minOut = rgbaOrGray[oBase + 2]; bestC = 2; }
          const iOut = rgbaOrGray[oBase + bestC];
          const iIn = rgbaOrGray[iBase + bestC];
          if (pOut2 >= 0 && Math.abs(iOut - rgbaOrGray[pOut2 * 4 + bestC]) > 20) continue;
          const denom = aIn * (255.0 - iOut);
          if (denom <= 20.0) continue;
          const g = (iIn - iOut) / denom;
          if (g >= -0.2 && g <= 1.55) samples.push(g);
        } else {
          const iIn = rgbaOrGray[pIn];
          const iOut = rgbaOrGray[pOut];
          if (pOut2 >= 0 && Math.abs(iOut - rgbaOrGray[pOut2]) > 20) continue;
          const denom = aIn * (255.0 - iOut);
          if (denom <= 20.0) continue;
          const g = (iIn - iOut) / denom;
          if (g >= -0.2 && g <= 1.55) samples.push(g);
        }
      }
    }
    if (samples.length < 12) return 0.90;
    samples.sort((a, b) => a - b);
    const lo = Math.floor(samples.length * 0.42);
    const hi = Math.max(lo + 1, Math.floor(samples.length * 0.62));
    let sum = 0;
    for (let i = lo; i < hi; i++) sum += samples[i];
    return clamp(sum / (hi - lo), 0.0, 1.45);
  }

  /**
   * Real-world multi-scale vector-gradient NCC watermark detector.
   * Covers classic 48px/96px Gemini sparkles, adaptive Nano Banana (0.60x / 2×size margin),
   * Veo video sparkles, resized screenshots, and compressed split-background edges.
   */
  function detectWatermark(imgData, width, height) {
    const searchW = Math.min(width, Math.max(460, Math.round(width * 0.45)));
    const searchH = Math.min(height, Math.max(460, Math.round(height * 0.45)));
    const rx0 = width - searchW;
    const ry0 = height - searchH;

    const roiGray = new Float32Array(searchW * searchH);
    const src = imgData.data;
    for (let y = 0; y < searchH; y++) {
      const srcRow = ((ry0 + y) * width + rx0) * 4;
      const dstRow = y * searchW;
      for (let x = 0; x < searchW; x++) {
        const p = srcRow + x * 4;
        roiGray[dstRow + x] = 0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2];
      }
    }

    const { gx: roiGx, gy: roiGy } = computeGradientField(roiGray, searchW, searchH);

    const factor = searchW >= 620 ? 4 : searchW >= 320 ? 3 : 2;
    const cGray = downsampleField(roiGray, searchW, searchH, factor);
    const { gx: cGx, gy: cGy } = computeGradientField(cGray.data, cGray.w, cGray.h);

    // Broad scale pyramid spanning 24px → 192px (covers resized screenshots & 4K renders)
    const targetSizes = [28, 36, 44, 48, 52, 60, 68, 76, 84, 96, 112, 128, 144, 168, 192];
    const coarsePeaks = [];

    for (const targetSize of targetSizes) {
      if (targetSize > searchW - 4 || targetSize > searchH - 4) continue;
      const cSize = Math.max(8, Math.round(targetSize / factor));
      if (cSize > cGray.w - 1 || cSize > cGray.h - 1) continue;
      const baseSize = targetSize <= 62 ? 48 : 96;
      const cMask = getScaledMask(baseSize, cSize, 0);
      const cTmpl = buildSparseTemplate(cMask, cSize, 0.025);

      // Step 2 on very large coarse maps to keep scan blazing fast (<100ms)
      const step = cGray.w * cGray.h > 45000 ? 2 : 1;
      const maxCx = cGray.w - cSize;
      const maxCy = cGray.h - cSize;
      let bestLocal = { score: 0.30, x: 0, y: 0, size: targetSize, baseSize };

      for (let cy = 0; cy <= maxCy; cy += step) {
        for (let cx = 0; cx <= maxCx; cx += step) {
          const score = scoreSparseGrad(cGx, cGy, cGray.w, cGray.h, cTmpl, cx, cy);
          if (score > 0.34) {
            coarsePeaks.push({
              score,
              x: cx * factor,
              y: cy * factor,
              size: targetSize,
              baseSize
            });
            if (score > bestLocal.score) {
              bestLocal = { score, x: cx * factor, y: cy * factor, size: targetSize, baseSize };
            }
          }
        }
      }
    }

    // Deduplicate nearby coarse peaks (keep top diverse locations/sizes)
    coarsePeaks.sort((a, b) => b.score - a.score);
    const seedPoints = [];
    for (const pk of coarsePeaks) {
      const tooClose = seedPoints.some(
        (s) => Math.abs(s.x - pk.x) < 18 && Math.abs(s.y - pk.y) < 18 && Math.abs(s.size - pk.size) < 18
      );
      if (!tooClose) seedPoints.push(pk);
      if (seedPoints.length >= 6) break;
    }

    // Always include canonical Gemini / Imagen / Nano Banana corner placements as zero-miss backups
    const canonicalDefs = [
      { baseSize: 96, size: 96, margin: 192 },
      { baseSize: 96, size: 96, margin: 64 },
      { baseSize: 48, size: 48, margin: 32 },
      { baseSize: 48, size: 48, margin: 96 }
    ];
    for (const c of canonicalDefs) {
      if (c.size + c.margin <= searchW && c.size + c.margin <= searchH) {
        seedPoints.push({
          score: 0,
          x: searchW - c.size - c.margin,
          y: searchH - c.size - c.margin,
          size: c.size,
          baseSize: c.baseSize
        });
      }
    }

    // Fine pixel-exact position + size refinement
    let best = null;
    for (const seed of seedPoints) {
      const sizeMin = Math.max(20, seed.size - 6);
      const sizeMax = Math.min(Math.min(searchW, searchH) - 2, seed.size + 6);
      const sizeStep = seed.size >= 88 ? 2 : 1;
      for (let sz = sizeMin; sz <= sizeMax; sz += sizeStep) {
        const baseSize = sz <= 62 ? 48 : 96;
        const tmpl = getSparseGradTemplate(baseSize, sz, 0);
        const pad = factor + 3;
        const minX = Math.max(0, seed.x - pad);
        const maxX = Math.min(searchW - sz, seed.x + pad);
        const minY = Math.max(0, seed.y - pad);
        const maxY = Math.min(searchH - sz, seed.y + pad);
        for (let fy = minY; fy <= maxY; fy++) {
          for (let fx = minX; fx <= maxX; fx++) {
            const score = scoreSparseGrad(roiGx, roiGy, searchW, searchH, tmpl, fx, fy);
            if (!best || score > best.score) {
              best = { score, baseSize, size: sz, localX: fx, localY: fy, blur: 0 };
            }
          }
        }
      }
    }

    // Second fine pass: refine exact integer size (±2px), position (±2px), AND edge softness (prefer crisp blur=0)
    const minValidSize = Math.max(24, Math.min(36, Math.round(Math.min(width, height) * 0.015)));
    if (best && best.score >= 0.42) {
      const blurLevels = [0, 0.7, 1.3];
      const baseSz = best.size;
      const baseX = best.localX;
      const baseY = best.localY;
      for (const blur of blurLevels) {
        for (let sz = Math.max(minValidSize, baseSz - 2); sz <= Math.min(Math.min(searchW, searchH) - 2, baseSz + 3); sz++) {
          const bSize = sz <= 62 ? 48 : 96;
          const tmpl = getSparseGradTemplate(bSize, sz, blur);
          const minX = Math.max(0, baseX - 2);
          const maxX = Math.min(searchW - sz, baseX + 2);
          const minY = Math.max(0, baseY - 2);
          const maxY = Math.min(searchH - sz, baseY + 2);
          for (let fy = minY; fy <= maxY; fy++) {
            for (let fx = minX; fx <= maxX; fx++) {
              const score = scoreSparseGrad(roiGx, roiGy, searchW, searchH, tmpl, fx, fy);
              if (score > best.score + (blur > 0 ? 0.045 : 0)) {
                best = { score, baseSize: bSize, size: sz, localX: fx, localY: fy, blur };
              }
            }
          }
        }
      }
    }

    if (best && best.size >= minValidSize && best.score >= 0.58) {
      const matchedMask = getScaledMask(best.baseSize, best.size, best.blur);
      const gain = estimateGainBoundaryPairs(roiGray, searchW, searchH, matchedMask, best.size, best.localX, best.localY);
      // Require stronger confidence for very faint matches to avoid false positives on clean images
      const minConf = gain < 0.35 ? 0.78 : 0.60;
      if (gain >= 0.14 && best.score >= minConf) {
        // Measure actual residual rim energy after raw unblend to auto-tune exact Edge De-Halo strength!
        const sz = best.size;
        const pad = 2;
        let rimSum = 0;
        let rimCnt = 0;
        let refSum = 0;
        let refCnt = 0;
        const unblended = new Float32Array(sz * sz);
        for (let my = 0; my < sz; my++) {
          for (let mx = 0; mx < sz; mx++) {
            const a = clamp(matchedMask[my * sz + mx] * gain, 0, 0.96);
            const gVal = roiGray[(best.localY + my) * searchW + (best.localX + mx)];
            unblended[my * sz + mx] = a < 0.008 ? gVal : clamp((gVal - a * 255.0) / (1.0 - a), 0, 255);
          }
        }
        const { gx: mgx, gy: mgy } = computeGradientField(matchedMask, sz, sz);
        const { gx: ugx, gy: ugy } = computeGradientField(unblended, sz, sz);
        for (let my = pad; my < sz - pad; my++) {
          for (let mx = pad; mx < sz - pad; mx++) {
            const i = my * sz + mx;
            const mm = Math.hypot(mgx[i], mgy[i]);
            const um = Math.hypot(ugx[i], ugy[i]);
            if (mm > 0.05) {
              rimSum += um;
              rimCnt++;
            } else if (matchedMask[i] > 0.38 || matchedMask[i] < 0.01) {
              refSum += um;
              refCnt++;
            }
          }
        }
        const rimRatio = rimCnt > 0 && refCnt > 0 ? (rimSum / rimCnt) / Math.max(0.8, refSum / refCnt) : 1.5;
        const edgeHeal =
          rimRatio <= 1.15
            ? 0.0
            : Math.round(clamp((rimRatio - 1.0) * 0.68, 0.45, 1.0) * 20) / 20;

        return {
          matched: true,
          confidence: Math.round(clamp(best.score, 0, 1) * 100),
          baseSize: best.baseSize,
          scale: Math.round((best.size / best.baseSize) * 100) / 100,
          gain: Math.round(gain * 100) / 100,
          posX: rx0 + best.localX - width,
          posY: ry0 + best.localY - height,
          blur: best.blur,
          edgeHeal,
          method: 'unblend'
        };
      }
    }

    const fallbackBase = width > 1024 && height > 1024 ? 96 : 48;
    const fallbackMargin = fallbackBase === 96 ? 192 : 32;
    return {
      matched: false,
      confidence: best ? Math.round(clamp(best.score, 0, 1) * 100) : 0,
      baseSize: fallbackBase,
      scale: 1.0,
      gain: 0.90,
      posX: -(fallbackBase + Math.min(fallbackMargin, Math.floor(Math.min(width, height) * 0.25))),
      posY: -(fallbackBase + Math.min(fallbackMargin, Math.floor(Math.min(width, height) * 0.25))),
      blur: 0,
      edgeHeal: 0.25,
      method: 'unblend'
    };
  }

  /**
   * Exact linear alpha unblending + optional adaptive boundary seam healing (de-halo)
   * for JPEG/WebP/video chroma bleeding and resized anti-aliasing outlines.
   */
  function processPatch(patchData, width, height, mask, gain, method, edgeHeal = 0, pad = 0) {
    const data = patchData.data;

    if (method === 'inpaint') {
      const copy = new Uint8ClampedArray(data);
      const border = 3;
      const innerX0 = pad + border;
      const innerY0 = pad + border;
      const innerX1 = width - pad - border;
      const innerY1 = height - pad - border;

      for (let y = innerY0; y < innerY1; y++) {
        for (let x = innerX0; x < innerX1; x++) {
          const idxTop = (innerY0 - 1) * width + x;
          const idxBot = innerY1 * width + x;
          const idxLeft = y * width + (innerX0 - 1);
          const idxRight = y * width + innerX1;

          const wTop = 1 / Math.max(1, y - innerY0 + 1);
          const wBot = 1 / Math.max(1, innerY1 - y);
          const wLeft = 1 / Math.max(1, x - innerX0 + 1);
          const wRight = 1 / Math.max(1, innerX1 - x);
          const wSum = wTop + wBot + wLeft + wRight;

          const edgeDist = Math.min(x - innerX0, innerX1 - 1 - x, y - innerY0, innerY1 - 1 - y);
          const blend = clamp((edgeDist + 1) / 4, 0, 1) * clamp(gain, 0.25, 1.0);
          const p = (y * width + x) * 4;

          for (let c = 0; c < 3; c++) {
            const interp =
              (copy[idxTop * 4 + c] * wTop +
                copy[idxBot * 4 + c] * wBot +
                copy[idxLeft * 4 + c] * wLeft +
                copy[idxRight * 4 + c] * wRight) /
              wSum;
            data[p + c] = clamp(Math.round(copy[p + c] * (1 - blend) + interp * blend), 0, 255);
          }
        }
      }
      return;
    }

    // 1. Exact mathematical inverse alpha blend across mask pixels (leaving exterior untouched!)
    const mw = width - pad * 2;
    const mh = height - pad * 2;
    const floatRgb = new Float32Array(width * height * 3);
    for (let i = 0; i < width * height; i++) {
      const p = i * 4;
      floatRgb[i * 3] = data[p];
      floatRgb[i * 3 + 1] = data[p + 1];
      floatRgb[i * 3 + 2] = data[p + 2];
    }

    for (let my = 0; my < mh; my++) {
      const iy = my + pad;
      for (let mx = 0; mx < mw; mx++) {
        const ix = mx + pad;
        const a = clamp(mask[my * mw + mx] * gain, 0, 0.96);
        if (a < 0.008) continue;
        const denom = 1.0 - a;
        const idx = (iy * width + ix) * 3;
        for (let c = 0; c < 3; c++) {
          floatRgb[idx + c] = clamp((floatRgb[idx + c] - a * 255.0) / denom, 0, 255);
        }
      }
    }

    // 2. Adaptive boundary seam healing (Laplace harmonic diffusion strictly along thin alpha rim)
    const healWeight = clamp(edgeHeal, 0, 1);
    if (healWeight > 0.02) {
      const { gx, gy } = computeGradientField(mask, mw, mh);
      const rawBand = new Uint8Array(mw * mh);
      for (let my = 0; my < mh; my++) {
        for (let mx = 0; mx < mw; mx++) {
          const i = my * mw + mx;
          const m = mask[i];
          const mag = Math.hypot(gx[i], gy[i]);
          if (mag > 0.032 || (m > 0.015 && m < 0.40)) {
            rawBand[i] = 1;
          }
        }
      }
      // Dilate by 1px to remove 4:2:0 JPEG/WebP chroma ringing halos
      const band = new Uint8Array(width * height);
      for (let my = 0; my < mh; my++) {
        for (let mx = 0; mx < mw; mx++) {
          if (!rawBand[my * mw + mx]) continue;
          const iy = my + pad;
          const ix = mx + pad;
          band[iy * width + ix] = 1;
          if (iy > 1) band[(iy - 1) * width + ix] = 1;
          if (iy < height - 2) band[(iy + 1) * width + ix] = 1;
          if (ix > 1) band[iy * width + (ix - 1)] = 1;
          if (ix < width - 2) band[iy * width + (ix + 1)] = 1;
        }
      }

      const healed = new Float32Array(floatRgb);
      const iters = Math.round(14 + healWeight * 32);
      for (let it = 0; it < iters; it++) {
        for (let y = 1; y < height - 1; y++) {
          const row = y * width;
          for (let x = 1; x < width - 1; x++) {
            const bi = row + x;
            if (!band[bi]) continue;
            const i = bi * 3;
            const top = (bi - width) * 3;
            const bot = (bi + width) * 3;
            const left = (bi - 1) * 3;
            const right = (bi + 1) * 3;
            healed[i] = (healed[top] + healed[bot] + healed[left] + healed[right]) * 0.25;
            healed[i + 1] = (healed[top + 1] + healed[bot + 1] + healed[left + 1] + healed[right + 1]) * 0.25;
            healed[i + 2] = (healed[top + 2] + healed[bot + 2] + healed[left + 2] + healed[right + 2]) * 0.25;
          }
        }
      }

      // Write back blended unblend/healed values strictly inside the active mask region (plus 1px tip rim)
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const bi = y * width + x;
          const inCore = y >= pad && y < height - pad && x >= pad && x < width - pad;
          if (!inCore && !band[bi]) continue;
          const p = bi * 4;
          const i = bi * 3;
          const w = band[bi] ? healWeight : 0;
          data[p] = clamp(Math.round(floatRgb[i] * (1 - w) + healed[i] * w), 0, 255);
          data[p + 1] = clamp(Math.round(floatRgb[i + 1] * (1 - w) + healed[i + 1] * w), 0, 255);
          data[p + 2] = clamp(Math.round(floatRgb[i + 2] * (1 - w) + healed[i + 2] * w), 0, 255);
        }
      }
      return;
    }

    for (let my = 0; my < mh; my++) {
      const iy = my + pad;
      for (let mx = 0; mx < mw; mx++) {
        const ix = mx + pad;
        const p = (iy * width + ix) * 4;
        const i = (iy * width + ix) * 3;
        data[p] = clamp(Math.round(floatRgb[i]), 0, 255);
        data[p + 1] = clamp(Math.round(floatRgb[i + 1]), 0, 255);
        data[p + 2] = clamp(Math.round(floatRgb[i + 2]), 0, 255);
      }
    }
  }

  function createFastFrameCleaner(width, height, state, options = {}) {
    const targetSize = Math.max(12, Math.round(state.baseSize * state.scale));
    const mask = getScaledMask(state.baseSize, targetSize, state.blur || 0);
    if (!mask) return null;

    const rawX = width + state.posX;
    const rawY = height + state.posY;
    const x0 = clamp(Math.round(rawX), 0, Math.max(0, width - 1));
    const y0 = clamp(Math.round(rawY), 0, Math.max(0, height - 1));
    const mw = Math.min(targetSize, width - x0);
    const mh = Math.min(targetSize, height - y0);
    if (mw <= 0 || mh <= 0) return null;

    const adaptiveGain = Boolean(options.adaptiveGain && state.method === 'unblend');
    const healWeight = state.method === 'unblend' ? clamp(state.edgeHeal ?? 0, 0, 1) : 0;
    const sampleMargin = adaptiveGain ? Math.max(4, Math.round(targetSize * 0.1)) : 0;
    const pad =
      adaptiveGain
        ? Math.min(sampleMargin, x0, y0, width - (x0 + mw), height - (y0 + mh))
        : healWeight > 0.02 && x0 >= 2 && y0 >= 2 && x0 + mw + 2 <= width && y0 + mh + 2 <= height
        ? 2
        : 0;
    const pw = mw + pad * 2;
    const ph = mh + pad * 2;
    const total = pw * ph;

    // Build active clipped mask once
    const activeMask = new Float32Array(mw * mh);
    for (let y = 0; y < mh; y++) {
      for (let x = 0; x < mw; x++) {
        activeMask[y * mw + x] = mask[y * targetSize + x];
      }
    }

    // Precompute sparse active unblend pixels (store raw mask values so gain can adapt per-frame!)
    const unblendIdx = [];
    const unblendMaskVals = [];
    for (let my = 0; my < mh; my++) {
      const iy = my + pad;
      for (let mx = 0; mx < mw; mx++) {
        const m = activeMask[my * mw + mx];
        if (m < 0.008) continue;
        const ix = mx + pad;
        unblendIdx.push(iy * pw + ix);
        unblendMaskVals.push(m);
      }
    }
    const uIdx = new Int32Array(unblendIdx);
    const uMask = new Float32Array(unblendMaskVals);

    // Precompute sparse perpendicular boundary-pair coordinates for instant per-frame gain solving
    const pairIn = [];
    const pairOut = [];
    const pairOut2 = [];
    const pairAlpha = [];
    if (adaptiveGain && pad >= 4) {
      const { gx: mgx, gy: mgy } = computeGradientField(activeMask, mw, mh);
      const step = Math.max(2.5, targetSize * 0.075);
      const stride = Math.max(1, Math.floor(Math.min(mw, mh) / 48));
      for (let y = 1; y < mh - 1; y += stride) {
        for (let x = 1; x < mw - 1; x += stride) {
          const i = y * mw + x;
          const mag = Math.hypot(mgx[i], mgy[i]);
          if (mag < 0.05) continue;
          const nx = mgx[i] / mag;
          const ny = mgy[i] / mag;
          const txIn = Math.round(x + nx * step);
          const tyIn = Math.round(y + ny * step);
          if (txIn < 0 || txIn >= mw || tyIn < 0 || tyIn >= mh) continue;
          const aIn = activeMask[tyIn * mw + txIn];
          if (aIn < 0.25) continue;

          const pInX = Math.round(pad + x + nx * step);
          const pInY = Math.round(pad + y + ny * step);
          const pOutX = Math.round(pad + x - nx * step);
          const pOutY = Math.round(pad + y - ny * step);
          const pOut2X = Math.round(pad + x - nx * (step + 2.5));
          const pOut2Y = Math.round(pad + y - ny * (step + 2.5));
          if (pInX < 0 || pInX >= pw || pInY < 0 || pInY >= ph) continue;
          if (pOutX < 0 || pOutX >= pw || pOutY < 0 || pOutY >= ph) continue;

          pairIn.push((pInY * pw + pInX) * 4);
          pairOut.push((pOutY * pw + pOutX) * 4);
          pairOut2.push(
            pOut2X >= 0 && pOut2X < pw && pOut2Y >= 0 && pOut2Y < ph ? (pOut2Y * pw + pOut2X) * 4 : -1
          );
          pairAlpha.push(aIn);
        }
      }
    }
    const gSamples = adaptiveGain ? new Float32Array(pairIn.length) : null;
    let smoothedGain = state.gain;
    let minSeenGain = state.gain;
    let maxSeenGain = state.gain;

    // Precompute sparse dilated seam-healing band pixel list & Gauss-Seidel buffers once!
    let bandList = null;
    let writeList = null;
    let healIters = 0;
    let floatRgb = null;
    let healed = null;

    if (state.method === 'unblend' && healWeight > 0.02) {
      const { gx, gy } = computeGradientField(activeMask, mw, mh);
      const bandFlag = new Uint8Array(total);
      for (let my = 0; my < mh; my++) {
        for (let mx = 0; mx < mw; mx++) {
          const i = my * mw + mx;
          const m = activeMask[i];
          const mag = Math.hypot(gx[i], gy[i]);
          if (mag > 0.032 || (m > 0.015 && m < 0.40)) {
            const iy = my + pad;
            const ix = mx + pad;
            bandFlag[iy * pw + ix] = 1;
            if (iy > 1) bandFlag[(iy - 1) * pw + ix] = 1;
            if (iy < ph - 2) bandFlag[(iy + 1) * pw + ix] = 1;
            if (ix > 1) bandFlag[iy * pw + (ix - 1)] = 1;
            if (ix < pw - 2) bandFlag[iy * pw + (ix + 1)] = 1;
          }
        }
      }
      const bTmp = [];
      const wTmp = [];
      for (let y = 1; y < ph - 1; y++) {
        const row = y * pw;
        for (let x = 1; x < pw - 1; x++) {
          const bi = row + x;
          if (bandFlag[bi]) bTmp.push(bi);
          const inCore = y >= pad && y < ph - pad && x >= pad && x < pw - pad;
          if (inCore || bandFlag[bi]) wTmp.push(bi);
        }
      }
      bandList = new Int32Array(bTmp);
      writeList = new Int32Array(wTmp);
      healIters = Math.round(14 + healWeight * 32);
      floatRgb = new Float32Array(total * 3);
      healed = new Float32Array(total * 3);
    }

    const sx = x0 - pad;
    const sy = y0 - pad;

    function solveFrameGain(data) {
      let n = 0;
      for (let k = 0; k < pairIn.length; k++) {
        const oBase = pairOut[k];
        const iBase = pairIn[k];
        // Pick color channel with maximum headroom (255 - out) so yellow/red/cyan clothing never breaks gain!
        let bestC = 0;
        let minOut = data[oBase];
        if (data[oBase + 1] < minOut) { minOut = data[oBase + 1]; bestC = 1; }
        if (data[oBase + 2] < minOut) { minOut = data[oBase + 2]; bestC = 2; }
        const iOut = data[oBase + bestC];
        const iIn = data[iBase + bestC];
        const o2 = pairOut2[k];
        if (o2 >= 0 && Math.abs(iOut - data[o2 + bestC]) > 22) continue;
        const denom = pairAlpha[k] * (255.0 - iOut);
        if (denom <= 20.0) continue;
        const g = (iIn - iOut) / denom;
        if (g >= -0.25 && g <= 1.55) gSamples[n++] = g;
      }
      if (n < 10) return smoothedGain;
      // Sort active prefix without allocating new array
      const view = gSamples.subarray(0, n);
      view.sort();
      const lo = Math.floor(n * 0.40);
      const hi = Math.max(lo + 1, Math.floor(n * 0.60));
      let sum = 0;
      for (let i = lo; i < hi; i++) sum += view[i];
      const measured = clamp(sum / (hi - lo), 0.0, 1.45);
      // If watermark faded out / disappeared on this frame, skip subtraction immediately (zero dark star hole!)
      if (measured < 0.08) {
        smoothedGain = 0;
        return 0;
      }
      // Snap fast on large scene cuts or opacity drops; smooth gently on steady shots
      const delta = Math.abs(measured - smoothedGain);
      smoothedGain = delta > 0.14 ? measured : smoothedGain * 0.62 + measured * 0.38;
      return smoothedGain;
    }

    const cleaner = function cleanContext(ctx) {
      const patch = ctx.getImageData(sx, sy, pw, ph);
      if (state.method === 'inpaint') {
        processPatch(patch, pw, ph, activeMask, state.gain, 'inpaint', 0, pad);
        ctx.putImageData(patch, sx, sy);
        return;
      }

      const data = patch.data;
      const gFrame = adaptiveGain && pairIn.length >= 10 ? solveFrameGain(data) : state.gain;
      if (gFrame < minSeenGain) minSeenGain = gFrame;
      if (gFrame > maxSeenGain) maxSeenGain = gFrame;

      // Watermark absent on this frame -> leave frame 100% untouched!
      if (gFrame < 0.04) return;

      if (!bandList) {
        for (let k = 0; k < uIdx.length; k++) {
          const a = clamp(uMask[k] * gFrame, 0, 0.96);
          if (a < 0.008) continue;
          const a255 = a * 255.0;
          const inv = 1.0 / (1.0 - a);
          const p = uIdx[k] * 4;
          data[p] = clamp(Math.round((data[p] - a255) * inv), 0, 255);
          data[p + 1] = clamp(Math.round((data[p + 1] - a255) * inv), 0, 255);
          data[p + 2] = clamp(Math.round((data[p + 2] - a255) * inv), 0, 255);
        }
        ctx.putImageData(patch, sx, sy);
        return;
      }

      // Zero-allocation copy + adaptive unblend + sparse Gauss-Seidel seam heal
      for (let i = 0; i < total; i++) {
        const p = i * 4;
        const j = i * 3;
        floatRgb[j] = data[p];
        floatRgb[j + 1] = data[p + 1];
        floatRgb[j + 2] = data[p + 2];
      }
      for (let k = 0; k < uIdx.length; k++) {
        const a = clamp(uMask[k] * gFrame, 0, 0.96);
        if (a < 0.008) continue;
        const a255 = a * 255.0;
        const inv = 1.0 / (1.0 - a);
        const j = uIdx[k] * 3;
        floatRgb[j] = clamp((floatRgb[j] - a255) * inv, 0, 255);
        floatRgb[j + 1] = clamp((floatRgb[j + 1] - a255) * inv, 0, 255);
        floatRgb[j + 2] = clamp((floatRgb[j + 2] - a255) * inv, 0, 255);
      }
      healed.set(floatRgb);

      const stride = pw * 3;
      for (let it = 0; it < healIters; it++) {
        for (let k = 0; k < bandList.length; k++) {
          const i = bandList[k] * 3;
          const top = i - stride;
          const bot = i + stride;
          const left = i - 3;
          const right = i + 3;
          healed[i] = (healed[top] + healed[bot] + healed[left] + healed[right]) * 0.25;
          healed[i + 1] = (healed[top + 1] + healed[bot + 1] + healed[left + 1] + healed[right + 1]) * 0.25;
          healed[i + 2] = (healed[top + 2] + healed[bot + 2] + healed[left + 2] + healed[right + 2]) * 0.25;
        }
      }

      for (let k = 0; k < writeList.length; k++) {
        const bi = writeList[k];
        const p = bi * 4;
        const j = bi * 3;
        data[p] = clamp(Math.round(floatRgb[j]), 0, 255);
        data[p + 1] = clamp(Math.round(floatRgb[j + 1]), 0, 255);
        data[p + 2] = clamp(Math.round(floatRgb[j + 2]), 0, 255);
      }
      const invW = 1 - healWeight;
      for (let k = 0; k < bandList.length; k++) {
        const bi = bandList[k];
        const p = bi * 4;
        const j = bi * 3;
        data[p] = clamp(Math.round(floatRgb[j] * invW + healed[j] * healWeight), 0, 255);
        data[p + 1] = clamp(Math.round(floatRgb[j + 1] * invW + healed[j + 1] * healWeight), 0, 255);
        data[p + 2] = clamp(Math.round(floatRgb[j + 2] * invW + healed[j + 2] * healWeight), 0, 255);
      }
      ctx.putImageData(patch, sx, sy);
    };

    cleaner.getGainRange = () => ({ min: minSeenGain, max: maxSeenGain });
    return cleaner;
  }

  function applyCleanToContext(ctx, width, height, state) {
    const targetSize = Math.max(12, Math.round(state.baseSize * state.scale));
    const mask = getScaledMask(state.baseSize, targetSize, state.blur || 0);
    if (!mask) return;

    const rawX = width + state.posX;
    const rawY = height + state.posY;
    const x0 = clamp(Math.round(rawX), 0, Math.max(0, width - 1));
    const y0 = clamp(Math.round(rawY), 0, Math.max(0, height - 1));
    const patchW = Math.min(targetSize, width - x0);
    const patchH = Math.min(targetSize, height - y0);
    if (patchW <= 0 || patchH <= 0) return;

    const heal = state.method === 'unblend' ? (state.edgeHeal ?? 0) : 0;
    const pad = heal > 0.02 && x0 >= 2 && y0 >= 2 && x0 + patchW + 2 <= width && y0 + patchH + 2 <= height ? 2 : 0;

    const patch = ctx.getImageData(x0 - pad, y0 - pad, patchW + pad * 2, patchH + pad * 2);
    if (patchW === targetSize && patchH === targetSize) {
      processPatch(patch, patchW + pad * 2, patchH + pad * 2, mask, state.gain, state.method, heal, pad);
    } else {
      const clippedMask = new Float32Array(patchW * patchH);
      for (let y = 0; y < patchH; y++) {
        for (let x = 0; x < patchW; x++) {
          clippedMask[y * patchW + x] = mask[y * targetSize + x];
        }
      }
      processPatch(patch, patchW + pad * 2, patchH + pad * 2, clippedMask, state.gain, state.method, heal, pad);
    }
    ctx.putImageData(patch, x0 - pad, y0 - pad);
  }

  function showBanner(bannerEl, textEl, msg) {
    textEl.textContent = msg;
    bannerEl.classList.remove('hidden');
  }

  function hideBanner(bannerEl) {
    bannerEl.classList.add('hidden');
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  /**
   * Shared interactive preview + slider tuner controller used by both Image & Video studios.
   */
  function createTunerController(prefix, hooks) {
    const els = {
      container: document.getElementById(`${prefix}-tuner-container`),
      badge: document.getElementById(`${prefix}-detect-badge`),
      modeSelect: document.getElementById(`${prefix}-mode-select`),
      mainCanvas: document.getElementById(`${prefix}-main-canvas`),
      zoomOrig: document.getElementById(`${prefix}-zoom-orig`),
      zoomClean: document.getElementById(`${prefix}-zoom-clean`),
      presetRow: document.getElementById(`${prefix}-preset-buttons`),
      gain: document.getElementById(`${prefix}-gain`),
      gainVal: document.getElementById(`${prefix}-gain-val`),
      scale: document.getElementById(`${prefix}-scale`),
      scaleVal: document.getElementById(`${prefix}-scale-val`),
      posX: document.getElementById(`${prefix}-pos-x`),
      posXVal: document.getElementById(`${prefix}-pos-x-val`),
      posY: document.getElementById(`${prefix}-pos-y`),
      posYVal: document.getElementById(`${prefix}-pos-y-val`),
      heal: document.getElementById(`${prefix}-heal`),
      healVal: document.getElementById(`${prefix}-heal-val`)
    };

    const state = {
      width: 0,
      height: 0,
      baseSize: 96,
      gain: 1.0,
      scale: 1.0,
      posX: -160,
      posY: -160,
      blur: 0,
      edgeHeal: 0.25,
      method: 'unblend',
      preset: 'auto',
      sourceCanvas: document.createElement('canvas')
    };

    let dragging = false;

    function syncInputs() {
      const size = Math.max(12, Math.round(state.baseSize * state.scale));
      els.posX.min = String(-Math.max(16, state.width - 8));
      els.posX.max = String(-Math.min(8, size));
      els.posY.min = String(-Math.max(16, state.height - 8));
      els.posY.max = String(-Math.min(8, size));

      state.posX = clamp(Math.round(state.posX), Number(els.posX.min), Number(els.posX.max));
      state.posY = clamp(Math.round(state.posY), Number(els.posY.min), Number(els.posY.max));

      els.gain.value = state.gain.toFixed(2);
      els.gainVal.textContent = `${state.gain.toFixed(2)}x`;
      els.scale.value = state.scale.toFixed(2);
      els.scaleVal.textContent = `${state.scale.toFixed(2)}x`;
      els.posX.value = String(state.posX);
      els.posXVal.textContent = `${state.posX}px`;
      els.posY.value = String(state.posY);
      els.posYVal.textContent = `${state.posY}px`;
      if (els.heal && els.healVal) {
        const pct = Math.round(clamp(state.edgeHeal, 0, 1) * 100);
        els.heal.value = String(pct);
        els.healVal.textContent = `${pct}%`;
      }

      els.presetRow.querySelectorAll('.btn-preset').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.preset === state.preset);
      });
      if (els.modeSelect && state.preset === 'custom') {
        els.modeSelect.value = 'custom';
      }
    }

    function setBadge(text, isWarning = false) {
      els.badge.textContent = text;
      els.badge.classList.toggle('warning', isWarning);
    }

    function renderPreviews() {
      if (!state.width || !state.height) return;

      // Full-frame preview scaled cleanly for display
      const maxPreviewW = 620;
      const displayScale = Math.min(1, maxPreviewW / state.width);
      const dispW = Math.max(1, Math.round(state.width * displayScale));
      const dispH = Math.max(1, Math.round(state.height * displayScale));

      if (els.mainCanvas.width !== dispW || els.mainCanvas.height !== dispH) {
        els.mainCanvas.width = dispW;
        els.mainCanvas.height = dispH;
      }

      const mainCtx = els.mainCanvas.getContext('2d');
      mainCtx.clearRect(0, 0, dispW, dispH);
      mainCtx.drawImage(state.sourceCanvas, 0, 0, dispW, dispH);

      const wmSize = Math.max(12, Math.round(state.baseSize * state.scale));
      const wmX = state.width + state.posX;
      const wmY = state.height + state.posY;

      mainCtx.save();
      mainCtx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
      mainCtx.lineWidth = 3;
      mainCtx.strokeRect(
        wmX * displayScale,
        wmY * displayScale,
        wmSize * displayScale,
        wmSize * displayScale
      );
      mainCtx.strokeStyle = '#ffffff';
      mainCtx.lineWidth = 1.5;
      mainCtx.strokeRect(
        wmX * displayScale,
        wmY * displayScale,
        wmSize * displayScale,
        wmSize * displayScale
      );
      mainCtx.restore();

      // Zoomed Original & Zoomed Cleaned (160x160)
      const pad = Math.round(wmSize * 0.35);
      const cropSize = wmSize + pad * 2;
      const cropX = clamp(Math.round(wmX - pad), 0, Math.max(0, state.width - cropSize));
      const cropY = clamp(Math.round(wmY - pad), 0, Math.max(0, state.height - cropSize));
      const actualCropW = Math.min(cropSize, state.width - cropX);
      const actualCropH = Math.min(cropSize, state.height - cropY);

      const zOrigCtx = els.zoomOrig.getContext('2d');
      zOrigCtx.clearRect(0, 0, 160, 160);
      zOrigCtx.drawImage(state.sourceCanvas, cropX, cropY, actualCropW, actualCropH, 0, 0, 160, 160);

      // Compute clean crop on a tiny offscreen canvas so UI stays instant even on 4K
      const scratch = document.createElement('canvas');
      scratch.width = actualCropW;
      scratch.height = actualCropH;
      const sCtx = scratch.getContext('2d');
      sCtx.drawImage(state.sourceCanvas, cropX, cropY, actualCropW, actualCropH, 0, 0, actualCropW, actualCropH);
      applyCleanToContext(sCtx, actualCropW, actualCropH, {
        baseSize: state.baseSize,
        scale: state.scale,
        gain: state.gain,
        method: state.method,
        blur: state.blur || 0,
        edgeHeal: state.edgeHeal ?? 0,
        posX: wmX - cropX - actualCropW,
        posY: wmY - cropY - actualCropH
      });

      const zCleanCtx = els.zoomClean.getContext('2d');
      zCleanCtx.clearRect(0, 0, 160, 160);
      zCleanCtx.drawImage(scratch, 0, 0, actualCropW, actualCropH, 0, 0, 160, 160);

      // Draw crisp alignment box on both zoomed inspectors
      const zx = ((wmX - cropX) / actualCropW) * 160;
      const zy = ((wmY - cropY) / actualCropH) * 160;
      const zw = (wmSize / actualCropW) * 160;
      const zh = (wmSize / actualCropH) * 160;

      zOrigCtx.save();
      zOrigCtx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
      zOrigCtx.lineWidth = 3;
      zOrigCtx.strokeRect(zx, zy, zw, zh);
      zOrigCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      zOrigCtx.setLineDash([4, 3]);
      zOrigCtx.lineWidth = 1.25;
      zOrigCtx.strokeRect(zx, zy, zw, zh);
      zOrigCtx.restore();

      zCleanCtx.save();
      zCleanCtx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
      zCleanCtx.lineWidth = 3;
      zCleanCtx.strokeRect(zx, zy, zw, zh);
      zCleanCtx.strokeStyle = '#ffffff';
      zCleanCtx.lineWidth = 1.5;
      zCleanCtx.strokeRect(zx, zy, zw, zh);
      zCleanCtx.restore();

      if (hooks?.onChange) hooks.onChange({ ...state });
    }

    function applyPreset(presetKey, runAutoDetect = true) {
      state.preset = presetKey;
      if (els.modeSelect) els.modeSelect.value = presetKey;

      if (presetKey === 'auto' && runAutoDetect && state.width > 0) {
        const ctx = state.sourceCanvas.getContext('2d');
        const imgData = ctx.getImageData(0, 0, state.width, state.height);
        const det = detectWatermark(imgData, state.width, state.height);
        state.baseSize = det.baseSize;
        state.scale = det.scale;
        state.gain = det.gain;
        state.posX = det.posX;
        state.posY = det.posY;
        state.blur = det.blur || 0;
        state.edgeHeal = det.edgeHeal ?? 0.25;
        state.method = det.method;
        const detSize = Math.round(det.baseSize * det.scale);
        if (det.matched) {
          setBadge(`Detected ${detSize}px · ${det.confidence}% match · ${det.gain.toFixed(2)}x gain`, false);
        } else {
          setBadge(`Low match (${det.confidence}%) — drag box to align or try Inpaint`, true);
        }
      } else if (PRESETS[presetKey]) {
        const p = PRESETS[presetKey];
        state.baseSize = p.baseSize;
        state.gain = p.gain;
        state.scale = p.scale;
        state.method = p.method;
        state.blur = p.blur || 0;
        state.edgeHeal = p.edgeHeal ?? 0.25;
        state.posX = -(p.baseSize + p.margin);
        state.posY = -(p.baseSize + p.margin);
        setBadge(`Preset: ${p.label}`, false);
      }

      syncInputs();
      renderPreviews();
    }

    function setSource(drawable, width, height, savedParams = null) {
      state.width = width;
      state.height = height;
      state.sourceCanvas.width = width;
      state.sourceCanvas.height = height;
      const ctx = state.sourceCanvas.getContext('2d');
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(drawable, 0, 0, width, height);

      els.container.classList.remove('hidden');

      if (savedParams) {
        Object.assign(state, savedParams);
        syncInputs();
        renderPreviews();
      } else {
        applyPreset(els.modeSelect ? els.modeSelect.value : 'auto', true);
      }
    }

    function updateFromSliders() {
      state.gain = Number(els.gain.value);
      state.scale = Number(els.scale.value);
      state.posX = Number(els.posX.value);
      state.posY = Number(els.posY.value);
      if (els.heal) state.edgeHeal = Number(els.heal.value) / 100;
      state.preset = 'custom';
      syncInputs();
      renderPreviews();
    }

    function moveBoxToPointer(evt) {
      const rect = els.mainCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const wmSize = Math.max(12, Math.round(state.baseSize * state.scale));
      const relX = ((evt.clientX - rect.left) / rect.width) * state.width;
      const relY = ((evt.clientY - rect.top) / rect.height) * state.height;
      state.posX = Math.round(relX - wmSize / 2 - state.width);
      state.posY = Math.round(relY - wmSize / 2 - state.height);
      state.preset = 'custom';
      setBadge('Manual Alignment — fine-tune Gain or Scale if needed', false);
      syncInputs();
      renderPreviews();
    }

    [els.gain, els.scale, els.posX, els.posY, els.heal].filter(Boolean).forEach((input) => {
      input.addEventListener('input', updateFromSliders);
    });

    els.presetRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-preset');
      if (btn && btn.dataset.preset) applyPreset(btn.dataset.preset, true);
    });

    if (els.modeSelect) {
      els.modeSelect.addEventListener('change', () => {
        if (state.width > 0) applyPreset(els.modeSelect.value, true);
      });
    }

    els.mainCanvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      els.mainCanvas.setPointerCapture(e.pointerId);
      moveBoxToPointer(e);
    });
    els.mainCanvas.addEventListener('pointermove', (e) => {
      if (dragging) moveBoxToPointer(e);
    });
    els.mainCanvas.addEventListener('pointerup', (e) => {
      if (dragging) {
        dragging = false;
        els.mainCanvas.releasePointerCapture(e.pointerId);
      }
    });

    return {
      state,
      setSource,
      applyPreset,
      renderPreviews,
      hide() {
        els.container.classList.add('hidden');
      },
      getParams() {
        return {
          baseSize: state.baseSize,
          gain: state.gain,
          scale: state.scale,
          posX: state.posX,
          posY: state.posY,
          blur: state.blur || 0,
          edgeHeal: state.edgeHeal ?? 0.25,
          method: state.method,
          preset: state.preset
        };
      }
    };
  }

  function wireDropzone(dropzoneEl, inputEl, onFiles) {
    dropzoneEl.addEventListener('click', () => inputEl.click());
    dropzoneEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inputEl.click();
      }
    });
    dropzoneEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzoneEl.classList.add('drag-over');
    });
    dropzoneEl.addEventListener('dragleave', () => {
      dropzoneEl.classList.remove('drag-over');
    });
    dropzoneEl.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzoneEl.classList.remove('drag-over');
      if (e.dataTransfer?.files?.length) onFiles(Array.from(e.dataTransfer.files));
    });
    inputEl.addEventListener('change', () => {
      if (inputEl.files?.length) {
        onFiles(Array.from(inputEl.files));
        inputEl.value = '';
      }
    });
  }

  // ── Image Studio ──
  function initImageStudio() {
    const dropzone = document.getElementById('img-dropzone');
    const input = document.getElementById('img-input');
    const errorBanner = document.getElementById('img-error-banner');
    const errorText = document.getElementById('img-error-text');
    const batchBar = document.getElementById('img-batch-bar');
    const batchPills = document.getElementById('img-batch-pills');
    const batchExportBtn = document.getElementById('img-batch-export-btn');
    const formatSelect = document.getElementById('img-export-format');
    const exportBtn = document.getElementById('img-export-btn');
    const redetectBtn = document.getElementById('img-redetect-btn');
    const resetBtn = document.getElementById('img-reset-btn');
    const resultsWrap = document.getElementById('img-results');
    const resultPreview = document.getElementById('img-result-preview');
    const resultMeta = document.getElementById('img-result-meta');
    const downloadLink = document.getElementById('img-download-link');

    const queue = [];
    let activeIdx = -1;
    let activeResultUrl = null;

    const tuner = createTunerController('img', {
      onChange(params) {
        if (activeIdx >= 0 && queue[activeIdx]) {
          queue[activeIdx].params = {
            baseSize: params.baseSize,
            gain: params.gain,
            scale: params.scale,
            posX: params.posX,
            posY: params.posY,
            blur: params.blur || 0,
            edgeHeal: params.edgeHeal ?? 0.25,
            method: params.method,
            preset: params.preset
          };
        }
      }
    });

    function clearResultUrl() {
      if (activeResultUrl) {
        URL.revokeObjectURL(activeResultUrl);
        activeResultUrl = null;
      }
    }

    function renderBatchBar() {
      if (queue.length <= 1) {
        batchBar.classList.add('hidden');
        return;
      }
      batchBar.classList.remove('hidden');
      batchPills.innerHTML = '';
      queue.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `batch-pill${idx === activeIdx ? ' active' : ''}`;
        const label = document.createElement('span');
        label.textContent = item.file.name;
        btn.appendChild(label);
        btn.addEventListener('click', () => selectQueueItem(idx));
        batchPills.appendChild(btn);
      });
    }

    function selectQueueItem(idx) {
      const item = queue[idx];
      if (!item) return;
      activeIdx = idx;
      renderBatchBar();
      tuner.setSource(item.img, item.img.naturalWidth, item.img.naturalHeight, item.params);
      if (!item.params) item.params = tuner.getParams();
      resultsWrap.classList.add('hidden');
    }

    function loadImageFile(file) {
      return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error(`Could not decode "${file.name}". Please use a valid PNG, JPG, or WebP image.`));
        };
        img.src = url;
      });
    }

    async function handleFiles(files) {
      hideBanner(errorBanner);
      const valid = files.filter((f) => f.type.startsWith('image/'));
      if (!valid.length) {
        showBanner(errorBanner, errorText, 'Please select valid image files (PNG, JPG, or WebP).');
        return;
      }

      dropzone.classList.add('loading');
      try {
        queue.length = 0;
        for (const file of valid) {
          const img = await loadImageFile(file);
          queue.push({ file, img, params: null });
        }
        dropzone.classList.add('hidden');
        selectQueueItem(0);
      } catch (err) {
        showBanner(errorBanner, errorText, err.message);
      } finally {
        dropzone.classList.remove('loading');
      }
    }

    function exportItemBlob(item, mimeType) {
      return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        canvas.width = item.img.naturalWidth;
        canvas.height = item.img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(item.img, 0, 0);

        const params = item.params || tuner.getParams();
        applyCleanToContext(ctx, canvas.width, canvas.height, params);
        const quality = mimeType === 'image/png' ? undefined : 0.95;
        canvas.toBlob((blob) => resolve({ blob, width: canvas.width, height: canvas.height }), mimeType, quality);
      });
    }

    function getExtension(mime) {
      if (mime === 'image/webp') return 'webp';
      if (mime === 'image/jpeg') return 'jpg';
      return 'png';
    }

    exportBtn.addEventListener('click', async () => {
      const item = queue[activeIdx];
      if (!item) return;
      exportBtn.disabled = true;
      try {
        const mime = formatSelect.value;
        const { blob, width, height } = await exportItemBlob(item, mime);
        if (!blob) throw new Error('Failed to encode output image.');

        clearResultUrl();
        activeResultUrl = URL.createObjectURL(blob);
        const baseName = item.file.name.replace(/\.[^.]+$/, '');
        const outName = `${baseName}_clean.${getExtension(mime)}`;

        resultPreview.src = activeResultUrl;
        resultMeta.textContent = `${outName} · ${width}×${height} · ${formatBytes(blob.size)}`;
        downloadLink.href = activeResultUrl;
        downloadLink.download = outName;
        resultsWrap.classList.remove('hidden');
        resultsWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (err) {
        showBanner(errorBanner, errorText, err.message);
      } finally {
        exportBtn.disabled = false;
      }
    });

    batchExportBtn.addEventListener('click', async () => {
      if (!queue.length) return;
      batchExportBtn.disabled = true;
      const mime = formatSelect.value;
      const ext = getExtension(mime);
      try {
        for (let i = 0; i < queue.length; i++) {
          const item = queue[i];
          if (!item.params) {
            selectQueueItem(i);
          }
          const { blob } = await exportItemBlob(item, mime);
          if (!blob) continue;
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${item.file.name.replace(/\.[^.]+$/, '')}_clean.${ext}`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        }
      } catch (err) {
        showBanner(errorBanner, errorText, err.message);
      } finally {
        batchExportBtn.disabled = false;
      }
    });

    redetectBtn.addEventListener('click', () => tuner.applyPreset('auto', true));

    resetBtn.addEventListener('click', () => {
      queue.length = 0;
      activeIdx = -1;
      clearResultUrl();
      batchBar.classList.add('hidden');
      tuner.hide();
      resultsWrap.classList.add('hidden');
      dropzone.classList.remove('hidden');
      hideBanner(errorBanner);
    });

    wireDropzone(dropzone, input, handleFiles);

    // Allow Ctrl+V image pasting directly when Image panel is active
    document.addEventListener('paste', (e) => {
      const imgPanel = document.getElementById('image-panel');
      if (imgPanel.classList.contains('hidden')) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      const files = [];
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) files.push(file);
        }
      }
      if (files.length) handleFiles(files);
    });
  }

  // ── Video Studio ──
  function initVideoStudio() {
    const dropzone = document.getElementById('video-dropzone');
    const input = document.getElementById('video-input');
    const errorBanner = document.getElementById('video-error-banner');
    const errorText = document.getElementById('video-error-text');
    const scrub = document.getElementById('video-scrub');
    const timeLabel = document.getElementById('video-time-label');
    const fpsSelect = document.getElementById('video-export-fps');
    const qualitySelect = document.getElementById('video-export-quality');
    const formatSelect = document.getElementById('video-export-format');
    const exportBtn = document.getElementById('video-export-btn');
    const redetectBtn = document.getElementById('video-redetect-btn');
    const resetBtn = document.getElementById('video-reset-btn');
    const statusBox = document.getElementById('video-status');
    const statusLabel = document.getElementById('video-status-label');
    const progressFill = document.getElementById('video-progress-fill');
    const progressText = document.getElementById('video-progress-text');
    const cancelBtn = document.getElementById('video-cancel-btn');
    const resultsWrap = document.getElementById('video-results');
    const resultPlayer = document.getElementById('video-result-player');
    const resultMeta = document.getElementById('video-result-meta');
    const downloadLink = document.getElementById('video-download-link');

    const tuner = createTunerController('video');

    let sourceVideo = null;
    let sourceUrl = null;
    let resultUrl = null;
    let sourceFileName = 'video.mp4';
    let isExporting = false;
    let cancelRequested = false;
    let activeRecorder = null;
    let activeStream = null;
    let frameCallbackId = null;
    let rvfcId = null;
    let stopDelayTimer = null;

    function revokeSource() {
      if (sourceVideo) {
        if (sourceVideo._audioRoute?.ctx) {
          sourceVideo._audioRoute.ctx.close().catch(() => {});
          sourceVideo._audioRoute = null;
        }
        sourceVideo.pause();
        sourceVideo.removeAttribute('src');
        sourceVideo.load();
        sourceVideo = null;
      }
      if (sourceUrl) {
        URL.revokeObjectURL(sourceUrl);
        sourceUrl = null;
      }
    }

    function revokeResult() {
      if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
        resultUrl = null;
      }
      resultPlayer.removeAttribute('src');
      resultPlayer.load();
    }

    function stopActiveExportStream() {
      if (stopDelayTimer !== null) {
        clearTimeout(stopDelayTimer);
        stopDelayTimer = null;
      }
      if (frameCallbackId !== null) {
        cancelAnimationFrame(frameCallbackId);
        frameCallbackId = null;
      }
      if (rvfcId !== null && sourceVideo && typeof sourceVideo.cancelVideoFrameCallback === 'function') {
        try {
          sourceVideo.cancelVideoFrameCallback(rvfcId);
        } catch {
          /* ignore */
        }
        rvfcId = null;
      }
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
      }
    }

    function seekTo(video, timeSec) {
      return new Promise((resolve) => {
        const clamped = clamp(timeSec, 0, Math.max(0, (video.duration || 0.1) - 0.05));
        if (Math.abs((video.currentTime || 0) - clamped) < 0.01) {
          resolve();
          return;
        }
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          video.removeEventListener('seeked', done);
          resolve();
        };
        const timer = setTimeout(done, 1500);
        video.addEventListener('seeked', done);
        video.currentTime = clamped;
      });
    }

    function pickRecorderMime(preferredFormat = 'auto') {
      if (typeof MediaRecorder === 'undefined') return null;
      const mp4List = [
        'video/mp4;codecs=avc1.640033,mp4a.40.2',
        'video/mp4;codecs=avc1.64002A,mp4a.40.2',
        'video/mp4;codecs=avc1.4D402A,mp4a.40.2',
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4'
      ];
      const webmList = [
        'video/webm;codecs=vp09.00.40.08,opus',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm'
      ];
      const candidates =
        preferredFormat === 'webm'
          ? [...webmList, ...mp4List]
          : [...mp4List, ...webmList];
      return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    }

    function computeVideoBitrate(width, height, fps, preset) {
      const pixels = Math.max(1, width * height);
      const fpsFactor = Math.pow(Math.max(24, fps) / 30, 0.72);
      const bpp = preset === 'max' ? 0.36 : preset === 'balanced' ? 0.12 : 0.22;
      // Scales cleanly: 1080p30 ≈ 14 Mbps, 1080p60 ≈ 23 Mbps, 4K30 ≈ 55 Mbps (clamped 4–80 Mbps)
      const raw = pixels * 30 * fpsFactor * bpp;
      return Math.round(clamp(raw, 4_000_000, 80_000_000));
    }

    function formatDuration(sec) {
      const s = Math.max(0, Math.round(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return m > 0 ? `${m}m ${String(r).padStart(2, '0')}s` : `${r}s`;
    }

    async function handleVideoFiles(files) {
      hideBanner(errorBanner);
      const file = files.find((f) => f.type.startsWith('video/'));
      if (!file) {
        showBanner(errorBanner, errorText, 'Please select a valid video file (MP4, WebM, or MOV).');
        return;
      }

      revokeSource();
      revokeResult();
      resultsWrap.classList.add('hidden');
      sourceFileName = file.name;
      sourceUrl = URL.createObjectURL(file);

      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';

      dropzone.classList.add('loading');
      try {
        await new Promise((resolve, reject) => {
          video.onloadeddata = () => resolve();
          video.onerror = () => reject(new Error(`Unable to load video "${file.name}". Codec may not be supported by this browser.`));
          video.src = sourceUrl;
        });

        sourceVideo = video;
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 1;
        const initialT = Math.min(0.25, dur * 0.1);
        await seekTo(video, initialT);

        scrub.max = dur.toFixed(1);
        scrub.value = initialT.toFixed(1);
        timeLabel.textContent = `${initialT.toFixed(1)}s / ${dur.toFixed(1)}s`;

        dropzone.classList.add('hidden');
        tuner.setSource(video, video.videoWidth, video.videoHeight);
      } catch (err) {
        revokeSource();
        showBanner(errorBanner, errorText, err.message);
      } finally {
        dropzone.classList.remove('loading');
      }
    }

    scrub.addEventListener('input', async () => {
      if (!sourceVideo || isExporting) return;
      const t = Number(scrub.value);
      const dur = sourceVideo.duration || 0;
      timeLabel.textContent = `${t.toFixed(1)}s / ${dur.toFixed(1)}s`;
      await seekTo(sourceVideo, t);
      const saved = tuner.getParams();
      tuner.setSource(sourceVideo, sourceVideo.videoWidth, sourceVideo.videoHeight, saved);
    });

    redetectBtn.addEventListener('click', () => tuner.applyPreset('auto', true));

    resetBtn.addEventListener('click', () => {
      if (isExporting) return;
      revokeSource();
      revokeResult();
      tuner.hide();
      statusBox.classList.add('hidden');
      resultsWrap.classList.add('hidden');
      dropzone.classList.remove('hidden');
      hideBanner(errorBanner);
    });

    cancelBtn.addEventListener('click', () => {
      if (!isExporting) return;
      cancelRequested = true;
      if (sourceVideo) sourceVideo.pause();
      if (activeRecorder && activeRecorder.state !== 'inactive') {
        activeRecorder.stop();
      }
    });

    exportBtn.addEventListener('click', async () => {
      if (!sourceVideo || isExporting) return;
      const preferredFormat = formatSelect ? formatSelect.value : 'auto';
      const mimeType = pickRecorderMime(preferredFormat);
      if (mimeType === null) {
        showBanner(errorBanner, errorText, 'MediaRecorder is not supported in this browser for local video export.');
        return;
      }

      hideBanner(errorBanner);
      resultsWrap.classList.add('hidden');
      revokeResult();

      const fpsSetting = fpsSelect ? fpsSelect.value : 'auto';
      const targetFps = fpsSetting === '60' ? 60 : fpsSetting === '30' ? 30 : 60;
      const qualityPreset = qualitySelect ? qualitySelect.value : 'high';
      const width = sourceVideo.videoWidth;
      const height = sourceVideo.videoHeight;
      const bitrate = computeVideoBitrate(width, height, targetFps, qualityPreset);
      const dur = Number.isFinite(sourceVideo.duration) && sourceVideo.duration > 0 ? sourceVideo.duration : 1;

      isExporting = true;
      cancelRequested = false;
      exportBtn.disabled = true;
      statusBox.classList.remove('hidden');
      statusLabel.textContent = `Rendering locally (${Math.round(bitrate / 1_000_000)} Mbps · keep this tab active)…`;
      progressFill.style.width = '0%';
      progressText.textContent = '0% · starting…';

      const procCanvas = document.createElement('canvas');
      procCanvas.width = width;
      procCanvas.height = height;
      const procCtx = procCanvas.getContext('2d', { willReadFrequently: true, alpha: false });
      const params = tuner.getParams();

      // Precompute masks, sparse healing buffers & enable per-frame adaptive gain on non-custom video exports
      // (prevents dark burnt-star stains on bright clothing / fades / scene cuts!)
      const useAdaptiveGain = params.method === 'unblend' && params.preset !== 'custom';
      const fastClean = createFastFrameCleaner(width, height, params, { adaptiveGain: useAdaptiveGain });

      // Prefer manual exact-frame push (captureStream(0) + requestFrame) so 24/30/60 FPS match source cleanly!
      const canvasStream = procCanvas.captureStream(0);
      const videoTrack = canvasStream.getVideoTracks()[0];
      const supportsManualPush = !!(videoTrack && typeof videoTrack.requestFrame === 'function');
      const exportStream = supportsManualPush ? canvasStream : procCanvas.captureStream(targetFps);

      // Check if source actually carries audio
      let hasAudio = false;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          if (!sourceVideo._audioRoute) {
            const ctx = new AudioCtx();
            const srcNode = ctx.createMediaElementSource(sourceVideo);
            const dest = ctx.createMediaStreamDestination();
            srcNode.connect(dest);
            sourceVideo._audioRoute = { ctx, dest };
          }
          if (sourceVideo._audioRoute.ctx.state === 'suspended') {
            await sourceVideo._audioRoute.ctx.resume();
          }
          const audioTracks = sourceVideo._audioRoute.dest.stream.getAudioTracks();
          if (audioTracks.length > 0) {
            audioTracks.forEach((track) => exportStream.addTrack(track));
            hasAudio = true;
          }
        }
      } catch {
        hasAudio = false;
      }

      activeStream = exportStream;
      const chunks = [];
      const recOptions = mimeType
        ? { mimeType, videoBitsPerSecond: bitrate }
        : { videoBitsPerSecond: bitrate };

      try {
        activeRecorder = new MediaRecorder(exportStream, recOptions);
      } catch (err) {
        stopActiveExportStream();
        isExporting = false;
        exportBtn.disabled = false;
        statusBox.classList.add('hidden');
        showBanner(errorBanner, errorText, `Could not start video recorder: ${err.message}`);
        return;
      }

      let renderedFrames = 0;
      let startedAt = 0;
      let lastUiUpdate = 0;
      let lastMediaTime = -1;

      activeRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      activeRecorder.onstop = () => {
        const elapsedSec = startedAt ? Math.max(0.1, (performance.now() - startedAt) / 1000) : dur;
        const detectedAudio =
          hasAudio &&
          (sourceVideo.mozHasAudio ||
            (typeof sourceVideo.webkitAudioDecodedByteCount === 'number' &&
              sourceVideo.webkitAudioDecodedByteCount > 0) ||
            (sourceVideo.audioTracks && sourceVideo.audioTracks.length > 0));
        sourceVideo.muted = true;
        stopActiveExportStream();
        isExporting = false;
        exportBtn.disabled = false;
        statusBox.classList.add('hidden');

        if (cancelRequested) {
          cancelRequested = false;
          return;
        }

        const outMime = activeRecorder.mimeType || mimeType || 'video/webm';
        const ext = outMime.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: outMime });
        resultUrl = URL.createObjectURL(blob);
        const outName = `${sourceFileName.replace(/\.[^.]+$/, '')}_clean.${ext}`;
        const avgFps = (renderedFrames / elapsedSec).toFixed(1);
        const actualMbps = ((blob.size * 8) / (dur * 1_000_000)).toFixed(1);

        const rangeInfo = fastClean?.getGainRange ? fastClean.getGainRange() : null;
        const gainTag =
          useAdaptiveGain && rangeInfo
            ? ` · gain ${rangeInfo.min.toFixed(2)}–${rangeInfo.max.toFixed(2)}x`
            : '';

        resultPlayer.src = resultUrl;
        resultMeta.textContent = `${outName} · ${width}×${height} · ${avgFps} fps · ${actualMbps} Mbps · ${formatBytes(blob.size)}${gainTag}${detectedAudio ? ' · Audio routed' : ''}`;
        downloadLink.href = resultUrl;
        downloadLink.download = outName;
        resultsWrap.classList.remove('hidden');
        resultsWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };

      await seekTo(sourceVideo, 0);
      sourceVideo.muted = !hasAudio;

      const drawCurrentFrame = (now = performance.now(), mediaTime = sourceVideo.currentTime) => {
        procCtx.drawImage(sourceVideo, 0, 0, width, height);
        if (fastClean) fastClean(procCtx);
        else applyCleanToContext(procCtx, width, height, params);
        if (supportsManualPush) videoTrack.requestFrame();
        renderedFrames++;

        // Throttle DOM updates to ~8 Hz so long videos stay silky smooth
        if (now - lastUiUpdate > 125 || sourceVideo.ended) {
          lastUiUpdate = now;
          const pct = clamp(Math.round((mediaTime / dur) * 100), 0, 100);
          const elapsed = startedAt ? Math.max(0.1, (now - startedAt) / 1000) : 0.1;
          const fps = (renderedFrames / elapsed).toFixed(1);
          const eta = mediaTime > 0.2 ? Math.max(0, dur - mediaTime) : dur;
          progressFill.style.width = `${pct}%`;
          progressText.textContent = `${pct}% · ${renderedFrames} frames · ${fps} fps · ~${formatDuration(eta)} left`;
        }
      };

      const useRvfc = typeof sourceVideo.requestVideoFrameCallback === 'function';
      const stepRvfc = (now, metadata) => {
        if (!isExporting || cancelRequested || sourceVideo.ended) return;
        const mTime = metadata?.mediaTime ?? sourceVideo.currentTime;
        if (mTime !== lastMediaTime) {
          lastMediaTime = mTime;
          drawCurrentFrame(now, mTime);
        }
        rvfcId = sourceVideo.requestVideoFrameCallback(stepRvfc);
      };

      const minFrameGapMs = fpsSetting === '30' ? 32 : fpsSetting === '60' ? 15 : 0;
      let lastDrawnAt = 0;

      const stepRaf = (now) => {
        if (!isExporting || cancelRequested || sourceVideo.ended) return;
        if (sourceVideo.currentTime !== lastMediaTime && now - lastDrawnAt >= minFrameGapMs) {
          lastMediaTime = sourceVideo.currentTime;
          lastDrawnAt = now;
          drawCurrentFrame(now, sourceVideo.currentTime);
        }
        frameCallbackId = requestAnimationFrame(stepRaf);
      };

      sourceVideo.onended = () => {
        drawCurrentFrame(performance.now(), dur);
        // Brief flush delay ensures final frame reaches MediaRecorder encoder before stopping
        stopDelayTimer = setTimeout(() => {
          stopDelayTimer = null;
          if (activeRecorder && activeRecorder.state !== 'inactive') {
            activeRecorder.stop();
          }
        }, 120);
      };

      startedAt = performance.now();
      activeRecorder.start(1000);
      try {
        await sourceVideo.play();
        if (useRvfc && fpsSetting === 'auto') {
          rvfcId = sourceVideo.requestVideoFrameCallback(stepRvfc);
        } else {
          frameCallbackId = requestAnimationFrame(stepRaf);
        }
      } catch (err) {
        cancelRequested = true;
        if (activeRecorder.state !== 'inactive') activeRecorder.stop();
        showBanner(errorBanner, errorText, `Playback failed during export: ${err.message}`);
      }
    });

    wireDropzone(dropzone, input, handleVideoFiles);
  }

  // ── Live GitHub Repository Stats ──
  const GITHUB_REPO = 'harik90/Gemini_WatermarkHider';
  const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}`;
  const GH_CACHE_KEY = 'gemini-remover:github-stats:v1';
  const GH_REFRESH_MS = 60 * 1000;

  function initGitHubStats() {
    const nodes = {
      stars: document.querySelectorAll('[data-gh-stars]'),
      forks: document.querySelectorAll('[data-gh-forks]'),
      watchers: document.querySelectorAll('[data-gh-watchers]'),
      issues: document.querySelectorAll('[data-gh-issues]'),
      updated: document.querySelectorAll('[data-gh-updated]'),
      language: document.querySelectorAll('[data-gh-language]'),
      status: document.querySelector('[data-gh-status]'),
      statusLabel: document.querySelector('[data-gh-status-label]')
    };

    if (!nodes.stars.length && !nodes.status) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compactFormatter = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
    const fullFormatter = new Intl.NumberFormat('en');

    const readCache = () => {
      try {
        const raw = localStorage.getItem(GH_CACHE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (err) {
        return null;
      }
    };

    const writeCache = (value) => {
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify(value));
      } catch (err) {
        /* Caching is a progressive enhancement. */
      }
    };

    const setStatus = (state, label) => {
      if (nodes.status) nodes.status.dataset.ghStatus = state;
      if (nodes.statusLabel) nodes.statusLabel.textContent = label;
    };

    const format = (value, el) =>
      el.hasAttribute('data-gh-compact') ? compactFormatter.format(value) : fullFormatter.format(value);

    const paintNumber = (el, value) => {
      el.textContent = format(value, el);
      el.dataset.ghValue = String(value);
      el.dataset.ghAnimated = '1';
    };

    const animateNumber = (el, value) => {
      const parsed = Number(el.dataset.ghValue ?? el.textContent.replace(/[^\d.-]/g, '')) || 0;
      const current = el.dataset.ghAnimated === '1' ? parsed : 0;
      if (!Number.isFinite(value) || current === value || reducedMotion) {
        paintNumber(el, value);
        return;
      }
      if (el._ghFrame) cancelAnimationFrame(el._ghFrame);
      const startedAt = performance.now();
      const duration = 700;
      const tick = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(Math.round(current + (value - current) * eased), el);
        if (progress < 1) {
          el._ghFrame = requestAnimationFrame(tick);
        } else {
          el._ghFrame = null;
          paintNumber(el, value);
        }
      };
      el._ghFrame = requestAnimationFrame(tick);
    };

    const applyStats = (data, animated) => {
      const numeric = [
        [nodes.stars, data.stars],
        [nodes.forks, data.forks],
        [nodes.watchers, data.watchers],
        [nodes.issues, data.issues]
      ];
      numeric.forEach(([elements, value]) => {
        if (typeof value !== 'number') return;
        elements.forEach((el) => (animated ? animateNumber(el, value) : paintNumber(el, value)));
      });

      if (data.updated) {
        const date = new Date(data.updated);
        if (!Number.isNaN(date.getTime())) {
          const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          nodes.updated.forEach((el) => {
            el.textContent = label;
            el.title = date.toLocaleString();
          });
        }
      }

      if (data.language) {
        nodes.language.forEach((el) => {
          el.textContent = data.language;
        });
      }
    };

    let cache = readCache();
    let lastFetch = (cache && Number(cache.ts)) || 0;
    let etag = (cache && cache.etag) || '';
    let inFlight = false;

    if (cache && cache.data) {
      applyStats(cache.data, false);
      setStatus('cached', 'Cached');
    }

    const fetchStats = async (force = false) => {
      if (inFlight) return;
      if (!force && Date.now() - lastFetch < GH_REFRESH_MS) return;
      inFlight = true;
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        if (etag) headers['If-None-Match'] = etag;
        const response = await fetch(GITHUB_API_URL, {
          headers,
          cache: 'no-store',
          credentials: 'omit'
        });

        if (response.status === 304 && cache) {
          lastFetch = Date.now();
          writeCache({ ...cache, ts: lastFetch });
          applyStats(cache.data, false);
          setStatus('live', 'Live');
          return;
        }

        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);

        const json = await response.json();
        const data = {
          stars: Number(json.stargazers_count) || 0,
          forks: Number(json.forks_count) || 0,
          watchers: Number(
            typeof json.subscribers_count === 'number' ? json.subscribers_count : json.watchers_count
          ) || 0,
          issues: Number(json.open_issues_count) || 0,
          updated: json.pushed_at || json.updated_at || '',
          language: json.language || 'JavaScript'
        };

        cache = { data, etag: response.headers.get('ETag') || '', ts: Date.now() };
        etag = cache.etag;
        lastFetch = cache.ts;
        writeCache(cache);
        applyStats(data, true);
        setStatus('live', 'Live');
      } catch (err) {
        setStatus(cache ? 'cached' : 'offline', cache ? 'Cached' : 'Offline');
      } finally {
        inFlight = false;
      }
    };

    fetchStats(true);
    window.setInterval(() => {
      if (!document.hidden) fetchStats();
    }, GH_REFRESH_MS);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) fetchStats();
    });
    window.addEventListener('online', () => fetchStats(true));
    window.addEventListener('focus', () => fetchStats());
  }

  // ── Tabs, Navigation & Bootstrap ──
  function initNavigation() {
    const tabImage = document.getElementById('tab-image');
    const tabVideo = document.getElementById('tab-video');
    const imagePanel = document.getElementById('image-panel');
    const videoPanel = document.getElementById('video-panel');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const headerActions = document.getElementById('header-actions');

    function switchTab(target) {
      const isImage = target === 'image';
      tabImage.classList.toggle('active', isImage);
      tabImage.setAttribute('aria-selected', String(isImage));
      tabVideo.classList.toggle('active', !isImage);
      tabVideo.setAttribute('aria-selected', String(!isImage));
      imagePanel.classList.toggle('hidden', !isImage);
      videoPanel.classList.toggle('hidden', isImage);
    }

    tabImage.addEventListener('click', () => switchTab('image'));
    tabVideo.addEventListener('click', () => switchTab('video'));

    document.querySelectorAll('[data-switch-tab]').forEach((link) => {
      link.addEventListener('click', () => {
        switchTab(link.dataset.switchTab);
        headerActions.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    mobileToggle.addEventListener('click', () => {
      const open = headerActions.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        headerActions.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.querySelectorAll('[data-dismiss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.dismiss);
        if (target) target.classList.add('hidden');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && headerActions.classList.contains('open')) {
        headerActions.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', (e) => {
      if (!headerActions.classList.contains('open')) return;
      if (headerActions.contains(e.target) || mobileToggle.contains(e.target)) return;
      headerActions.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  }

  // ── Theme Polarity Toggle (Dark / Light Monochrome) ──
  function initThemeToggle() {
    const root = document.documentElement;
    const singleBtn = document.querySelector('[data-theme-toggle]');
    const groupButtons = document.querySelectorAll('[data-theme-btn]');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!singleBtn && !groupButtons.length) return;

    const applyTheme = (mode) => {
      const next = mode === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      if (themeMeta) themeMeta.setAttribute('content', next === 'light' ? '#f5f5f5' : '#0c0c0c');
      if (singleBtn) {
        const label = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
        singleBtn.setAttribute('aria-label', label);
        singleBtn.setAttribute('title', label);
        singleBtn.setAttribute('aria-pressed', String(next === 'light'));
      }
      groupButtons.forEach((btn) => {
        const active = btn.dataset.themeBtn === next;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      try {
        localStorage.setItem('gemini-remover:theme', next);
      } catch (err) {
        /* ignore storage restrictions */
      }
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
    };

    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current);

    if (singleBtn) {
      singleBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
      });
    }
    groupButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
    });
  }

  function initHeaderScroll() {
    const header = document.querySelector('.app-header');
    if (!header) return;
    const sync = () => header.classList.toggle('scrolled', window.scrollY > 12);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  // ── Comparison Split / Side / Zoom Smooth Pointer-Capture Controller ──
  function initComparisonToggle() {
    const stage = document.getElementById('comparison-media');
    const viewport = document.getElementById('compare-viewport');
    const buttons = document.querySelectorAll('[data-compare-view]');
    if (!stage || !buttons.length) return;

    let currentPct = 50;
    let dragging = false;
    let activePointerId = null;
    let animTimer = null;

    const setSplit = (pct, animate = false) => {
      const clamped = clamp(Number(pct), 0, 100);
      currentPct = clamped;
      if (animate) {
        stage.classList.add('is-animating');
        if (animTimer) clearTimeout(animTimer);
        animTimer = setTimeout(() => stage.classList.remove('is-animating'), 340);
      } else {
        stage.classList.remove('is-animating');
      }
      stage.style.setProperty('--split', `${clamped.toFixed(2)}%`);
      if (viewport) viewport.setAttribute('aria-valuenow', String(Math.round(clamped)));
    };

    const updateFromClientX = (clientX) => {
      if (!viewport) return;
      const rect = viewport.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct, false);
    };

    if (viewport) {
      setSplit(50, false);

      viewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        dragging = true;
        activePointerId = e.pointerId;
        viewport.classList.add('is-dragging');
        try {
          viewport.setPointerCapture(e.pointerId);
        } catch {
          /* ignore synthetic events */
        }
        e.preventDefault();
        updateFromClientX(e.clientX);
      });

      viewport.addEventListener('pointermove', (e) => {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        updateFromClientX(e.clientX);
      });

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        viewport.classList.remove('is-dragging');
        if (activePointerId !== null) {
          try {
            viewport.releasePointerCapture(activePointerId);
          } catch {
            /* already released */
          }
          activePointerId = null;
        }
      };

      viewport.addEventListener('pointerup', endDrag);
      viewport.addEventListener('pointercancel', endDrag);
      viewport.addEventListener('lostpointercapture', endDrag);

      // Keyboard arrow support
      viewport.addEventListener('keydown', (e) => {
        const step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSplit(currentPct - step, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSplit(currentPct + step, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          setSplit(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          setSplit(100, true);
        }
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.compareView;
        const view = raw === 'zoom' ? 'zoom' : raw === 'side' ? 'side' : 'split';
        stage.dataset.view = view;
        if (view === 'zoom') setSplit(58, true);
        else if (view === 'split') setSplit(50, true);
        buttons.forEach((b) => {
          const active = b.dataset.compareView === view;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }

  // ── Kinetic Halftone Dot-Matrix Gemini Sparkle ──
  function initHalftoneSphere() {
    const canvas = document.getElementById('halftone-sphere');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Exact normalized half-width profile sampled from the user's Gemini 4-point star icon
    const STAR_PROFILE = [
      0.998, 0.992, 0.953, 0.870, 0.803, 0.746, 0.695, 0.649, 0.607, 0.568,
      0.532, 0.498, 0.467, 0.438, 0.410, 0.384, 0.359, 0.336, 0.314, 0.293,
      0.273, 0.254, 0.236, 0.219, 0.203, 0.188, 0.173, 0.159, 0.145, 0.133,
      0.121, 0.110, 0.099, 0.089, 0.080, 0.071, 0.063, 0.055, 0.048, 0.041,
      0.010
    ];

    function sampleProfile(t) {
      if (t >= 1) return 0;
      const c = t < 0 ? 0 : t;
      const idx = c * (STAR_PROFILE.length - 1);
      const i0 = Math.floor(idx);
      const i1 = Math.min(STAR_PROFILE.length - 1, i0 + 1);
      const frac = idx - i0;
      return STAR_PROFILE[i0] * (1 - frac) + STAR_PROFILE[i1] * frac;
    }

    function insideStar(x, y) {
      const ax = Math.abs(x);
      const ay = Math.abs(y);
      if (ax > 1 || ay > 1) return false;
      return ax <= sampleProfile(ay) && ay <= sampleProfile(ax);
    }

    // Build crisp 29×29 uniform lattice with continuous spherical dome normals (zero creases!)
    const dots = [];
    const gridCount = 29;
    const step = 2.0 / (gridCount - 1);
    for (let gy = 0; gy < gridCount; gy++) {
      const y = -1 + gy * step;
      for (let gx = 0; gx < gridCount; gx++) {
        const x = -1 + gx * step;
        if (!insideStar(x * 1.015, y * 1.015)) continue;
        const r = Math.hypot(x, y);
        const nz = Math.sqrt(Math.max(0.10, 1.0 - 0.56 * r * r));
        const nx = x * 0.9;
        const ny = y * 0.9;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const taper = clamp(1.0 - Math.max(0, (r - 0.68) / 0.38), 0, 1);
        dots.push({
          x,
          y,
          r,
          nx: nx / nLen,
          ny: ny / nLen,
          nz: nz / nLen,
          taper
        });
      }
    }

    let size = 280;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let hasPointer = false;
    let startTime = performance.now();
    let rafId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      size = Math.max(180, Math.round(rect.width || 280));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }

    function render(now) {
      const t = reducedMotion ? 0.55 : (now - startTime) * 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const cx = size * 0.5;
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.05) * 2.5;
      const cy = size * 0.5 + floatY;
      const breathe = reducedMotion ? 1.0 : 1.0 + Math.sin(t * 1.4) * 0.018;
      const half = size * 0.44 * breathe;
      const maxR = step * half * 0.365;

      // Smooth auto-orbiting spotlight blended with gentle cursor follow
      const autoLx = Math.cos(t * 0.92) * 0.68;
      const autoLy = Math.sin(t * 0.78) * 0.62;
      const lxRaw = autoLx + (hasPointer ? pointerX * 0.42 : 0);
      const lyRaw = autoLy + (hasPointer ? pointerY * 0.42 : 0);
      const lzRaw = 0.72;
      const lLen = Math.hypot(lxRaw, lyRaw, lzRaw) || 1;
      const lx = lxRaw / lLen;
      const ly = lyRaw / lLen;
      const lz = lzRaw / lLen;

      // Subtle living micro-drift tilt around center
      const driftSkew = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.035;
      const sweepPos = Math.sin(t * 0.72) * 0.96;
      const dotRGB = isLight ? '14, 14, 14' : '255, 255, 255';

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const ndl = Math.max(0, d.nx * lx + d.ny * ly + d.nz * lz);

        // Smooth concentric breathing pulse radiating outward from center
        const wave = 0.5 + 0.5 * Math.sin(d.r * 5.8 - t * 2.35);

        // Silky diagonal sheen band sweeping across the dot matrix
        const diag = d.x * 0.7 + d.y * 0.7 - sweepPos;
        const sweep = Math.exp(-diag * diag * 4.2);

        const intensity = clamp(
          0.14 + 0.46 * Math.pow(ndl, 1.75) + 0.22 * wave * (0.4 + 0.6 * d.taper) + 0.26 * sweep,
          0.06,
          1.0
        );

        // Subtle organic radial motion per dot (alive fluid wave displacement)
        const disp = reducedMotion ? 0 : (wave - 0.5) * 0.022 * d.taper;
        const px = cx + (d.x * (1 + disp) + d.y * driftSkew) * half;
        const py = cy + (d.y * (1 + disp) - d.x * driftSkew) * half;

        const rad = maxR * (0.24 + 0.76 * Math.pow(intensity, 0.95)) * (0.78 + 0.22 * d.taper);
        const alpha = clamp(0.14 + intensity * 0.86, 0.14, 1.0);

        ctx.fillStyle = `rgba(${dotRGB}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick(now) {
      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;
      render(now);
      rafId = requestAnimationFrame(tick);
    }

    resize();
    render(performance.now());

    window.addEventListener('resize', () => {
      resize();
      render(performance.now());
    });

    window.addEventListener('themechange', () => render(performance.now()));

    if (!reducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          hasPointer = true;
          targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        },
        { passive: true }
      );
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      });
      rafId = requestAnimationFrame(tick);
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    initThemeToggle();
    initHeaderScroll();
    initNavigation();
    initComparisonToggle();
    initHalftoneSphere();
    initGitHubStats();
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    try {
      await Promise.all([loadMask(48), loadMask(96)]);
    } catch (err) {
      const banner = document.getElementById('img-error-banner');
      const text = document.getElementById('img-error-text');
      showBanner(banner, text, err.message);
      return;
    }
    initImageStudio();
    initVideoStudio();
  });
})();
