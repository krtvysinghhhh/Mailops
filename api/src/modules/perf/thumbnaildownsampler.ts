export class ThumbnailDownsampler {
  static computeDimensions(origW: number, origH: number, maxDim = 80): { width: number; height: number } {
    if (origW <= maxDim && origH <= maxDim) return { width: origW, height: origH };
    const ratio = Math.min(maxDim / origW, maxDim / origH);
    return { width: Math.round(origW * ratio), height: Math.round(origH * ratio) };
  }
}
