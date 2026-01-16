'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export function useSmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.8,           // Duration of the scroll animation
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
            orientation: 'vertical', // Scroll direction
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.8,    // Lower = slower scroll
            touchMultiplier: 1.5,
            infinite: false,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Expose lenis to window for debugging
        (window as typeof window & { lenis: Lenis }).lenis = lenis;

        return () => {
            lenis.destroy();
        };
    }, []);
}

export default useSmoothScroll;
