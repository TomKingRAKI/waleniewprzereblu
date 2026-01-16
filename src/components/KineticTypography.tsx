'use client';

import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface KineticTypographyProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p';
    splitBy?: 'letter' | 'word';
}

export default function KineticTypography({
    text,
    className = '',
    as: Tag = 'h1',
    splitBy = 'letter',
}: KineticTypographyProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const smoothX = useSpring(mouseX, { damping: 50, stiffness: 300 });
    const smoothY = useSpring(mouseY, { damping: 50, stiffness: 300 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            mouseX.set(Math.max(0, Math.min(1, x)));
            mouseY.set(Math.max(0, Math.min(1, y)));
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    const items = splitBy === 'letter' ? text.split('') : text.split(' ');

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <Tag className="font-display text-massive font-black tracking-tight flex flex-wrap justify-center">
                {items.map((item, index) => {
                    const progress = index / items.length;

                    return (
                        <KineticLetter
                            key={index}
                            letter={item === ' ' ? '\u00A0' : item}
                            index={index}
                            total={items.length}
                            mouseX={smoothX}
                            mouseY={smoothY}
                            splitBy={splitBy}
                        />
                    );
                })}
            </Tag>

            {/* Ice refraction overlay */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0, 255, 255, 0.05) 0%, transparent 50%)',
                    '--mouse-x': useTransform(smoothX, [0, 1], ['0%', '100%']),
                    '--mouse-y': useTransform(smoothY, [0, 1], ['0%', '100%']),
                } as React.CSSProperties}
            />
        </div>
    );
}

interface KineticLetterProps {
    letter: string;
    index: number;
    total: number;
    mouseX: ReturnType<typeof useSpring>;
    mouseY: ReturnType<typeof useSpring>;
    splitBy: 'letter' | 'word';
}

function KineticLetter({ letter, index, total, mouseX, mouseY, splitBy }: KineticLetterProps) {
    const progress = index / total;

    // Calculate distortion based on mouse position
    const x = useTransform(mouseX, [0, 1], [-20, 20]);
    const y = useTransform(mouseY, [0, 1], [-15, 15]);
    const rotateY = useTransform(mouseX, [0, 1], [-10, 10]);
    const rotateX = useTransform(mouseY, [0, 1], [5, -5]);

    // Add wave-like delay based on letter position
    const skewX = useTransform(
        mouseX,
        [0, 0.5, 1],
        [-3 * Math.sin(progress * Math.PI), 0, 3 * Math.sin(progress * Math.PI)]
    );

    return (
        <motion.span
            className="inline-block relative will-change-transform"
            style={{
                x: useTransform(x, (v) => v * Math.sin(progress * Math.PI * 2)),
                y: useTransform(y, (v) => v * Math.cos(progress * Math.PI * 2)),
                rotateY,
                rotateX,
                skewX,
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
                duration: 0.8,
                delay: index * 0.03,
                ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
                scale: 1.1,
                color: '#00ffff',
                textShadow: '0 0 30px rgba(0, 255, 255, 0.5)',
                transition: { duration: 0.2 },
            }}
        >
            {letter}
            {splitBy === 'word' && <span>&nbsp;</span>}
        </motion.span>
    );
}
