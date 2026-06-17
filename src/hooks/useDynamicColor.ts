import { useEffect, useState } from 'react';
import { FastAverageColor } from 'fast-average-color';

export function useDynamicColor(imageUrl: string, fallbackColor: string) {
  const [dominantColor, setDominantColor] = useState<string>(fallbackColor);

  useEffect(() => {
    let isMounted = true;
    
    // Fallback update immediately
    setDominantColor(fallbackColor);

    const img = new Image();
    img.crossOrigin = "Anonymous"; // Crucial for CORS
    
    img.onload = () => {
      if (!isMounted) return;
      try {
        const fac = new FastAverageColor();
        const color = fac.getColor(img);
        if (color && color.hex) {
          setDominantColor(color.hex);
        }
        fac.destroy();
      } catch (error) {
        console.warn("Failed to extract color from image, CORS is likely restricted. Falling back to default.", error);
      }
    };
    
    img.onerror = () => {
      console.warn(`Failed to load image for color extraction: ${imageUrl}`);
    };

    img.src = imageUrl;

    return () => {
      isMounted = false;
      img.onload = null;
      img.onerror = null;
    };
  }, [imageUrl, fallbackColor]);

  // Inject the variable into the root element so CSS classes can pick it up
  useEffect(() => {
    if (dominantColor) {
      document.documentElement.style.setProperty('--color-accent', dominantColor);
    }
  }, [dominantColor]);

  return dominantColor;
}
