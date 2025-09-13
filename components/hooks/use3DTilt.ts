import React, { useRef, useState, useEffect, useCallback } from "react";

/**
 * A custom React hook to apply a 3D tilt effect to an element on mouse move.
 * @param {object} options - Configuration for the tilt effect.
 * @param {number} options.max - The maximum rotation angle in degrees.
 * @param {boolean} options.useRAF - Use requestAnimationFrame for performance.
 * @returns {object} - A ref to attach to the element and the style object.
 */
// FIX: Made hook generic to allow it to be used on different HTML element types.
export function use3DTilt<T extends HTMLElement = HTMLDivElement>({ max = 8, useRAF = true } = {}) {
  const ref = useRef<T>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  
  const animationFrame = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;

    const rotateX = max * (y - 0.5) * -1; // Invert for natural feel
    const rotateY = max * (x - 0.5);

    const newStyle = {
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: "transform 0.1s ease-out",
    };

    if (useRAF) {
      cancelAnimationFrame(animationFrame.current);
      animationFrame.current = requestAnimationFrame(() => setStyle(newStyle));
    } else {
      setStyle(newStyle);
    }
  }, [max, useRAF]);

  const handleMouseLeave = useCallback(() => {
    if (useRAF) {
      cancelAnimationFrame(animationFrame.current);
    }
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
    });
  }, [useRAF]);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      // Add event listeners with passive option for performance
      element.addEventListener("mousemove", handleMouseMove, { passive: true });
      element.addEventListener("mouseleave", handleMouseLeave, { passive: true });
      
      return () => {
        element.removeEventListener("mousemove", handleMouseMove);
        element.removeEventListener("mouseleave", handleMouseLeave);
        // Also cancel any pending animation frame on cleanup
        if (useRAF) {
          cancelAnimationFrame(animationFrame.current);
        }
      };
    }
  }, [handleMouseMove, handleMouseLeave, useRAF]);

  return { ref, style };
}