'use client';

import { useEffect, useRef } from 'react';

export default function FilmGrain() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;

        const resize = () => {
            canvas.width = window.innerWidth / 4; // Lower res for performance
            canvas.height = window.innerHeight / 4;
        };

        const renderGrain = () => {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const value = Math.random() * 255;
                data[i] = value;     // R
                data[i + 1] = value; // G
                data[i + 2] = value; // B
                data[i + 3] = 15;    // A (very low opacity)
            }

            ctx.putImageData(imageData, 0, 0);
            animationId = requestAnimationFrame(renderGrain);
        };

        resize();
        renderGrain();
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
            style={{
                imageRendering: 'pixelated',
                mixBlendMode: 'overlay',
                opacity: 0.4,
            }}
        />
    );
}
