import { useState, useEffect } from 'react';

export type GPUTier = 'high' | 'medium' | 'low';

/**
 * Detects approximate GPU capability tier.
 * - high: WebGL2 + decent renderer (dedicated GPU)
 * - medium: WebGL2 + basic renderer
 * - low: WebGL1 only or no WebGL
 *
 * Components can use this to scale animation complexity.
 */
export function useGPUTier(): GPUTier {
  const [tier, setTier] = useState<GPUTier>('medium');

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');

      if (!gl) {
        setTier('low');
        return;
      }

      const isWebGL2 = gl instanceof WebGL2RenderingContext;
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo
        ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase()
        : '';

      // Check for dedicated GPU keywords
      const isHighEnd =
        /nvidia|radeon|geforce|rtx|gtx|rx\s?\d|apple\s?m[1-9]/i.test(renderer);

      if (isWebGL2 && isHighEnd) {
        setTier('high');
      } else if (isWebGL2) {
        setTier('medium');
      } else {
        setTier('low');
      }

      canvas.remove();
    } catch {
      setTier('low');
    }
  }, []);

  return tier;
}
