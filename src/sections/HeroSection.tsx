'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticTypography from '@/components/KineticTypography';
import useTemperature from '@/hooks/useTemperature';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const { temp, location, loading } = useTemperature();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const videoScale = useTransform(smoothProgress, [0, 0.5], [1, 2.5]);
    const videoBlur = useTransform(smoothProgress, [0, 0.3], [0, 10]);
    const titleY = useTransform(smoothProgress, [0, 0.3], [0, -200]);
    const titleOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
    const overlayOpacity = useTransform(smoothProgress, [0.2, 0.5], [0, 0.9]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-badge', {
                y: -50,
                opacity: 0,
                duration: 1,
                delay: 0.5,
                ease: 'power3.out',
            });

            gsap.from('.hero-cta', {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 1.2,
                ease: 'power3.out',
            });

            gsap.from('.hero-temp', {
                scale: 0,
                opacity: 0,
                duration: 0.8,
                delay: 1.5,
                ease: 'back.out(1.7)',
            });

            gsap.from('.scroll-indicator', {
                y: -20,
                opacity: 0,
                duration: 0.6,
                delay: 2,
                ease: 'power2.out',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-[300vh] overflow-hidden"
        >
            <div className="sticky top-0 h-screen overflow-hidden">
                {/* Video Background */}
                <motion.div
                    className="absolute inset-0 z-0"
                    style={{
                        scale: videoScale,
                        filter: useTransform(videoBlur, (v) => `blur(${v}px)`),
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-arctic-mid via-arctic-deep to-black">
                        <svg className="absolute inset-0 w-full h-full opacity-20">
                            <defs>
                                <pattern id="ice-cracks" patternUnits="userSpaceOnUse" width="200" height="200">
                                    <path
                                        d="M0 100 L50 80 L100 100 L150 70 L200 100 M100 0 L80 50 L100 100 L70 150 L100 200"
                                        stroke="currentColor"
                                        strokeWidth="0.5"
                                        fill="none"
                                        className="text-frostbite-white"
                                    />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#ice-cracks)" />
                        </svg>

                        <div className="absolute inset-0 overflow-hidden">
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute w-1 h-1 bg-frostbite-white/30 rounded-full"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                    }}
                                    animate={{
                                        y: [0, -100, 0],
                                        opacity: [0.3, 0.8, 0.3],
                                    }}
                                    transition={{
                                        duration: 5 + Math.random() * 5,
                                        repeat: Infinity,
                                        delay: Math.random() * 5,
                                        ease: 'easeInOut',
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="absolute inset-0 z-10 bg-arctic-deep pointer-events-none"
                    style={{ opacity: overlayOpacity }}
                />

                <motion.div
                    className="relative z-20 h-full flex flex-col items-center justify-center px-6"
                    style={{
                        y: titleY,
                        opacity: titleOpacity,
                    }}
                >
                    {/* Top Badge */}
                    <motion.div className="hero-badge mb-8">
                        <span className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-mono uppercase tracking-widest text-frostbite-muted">
                            <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
                            Fundacja Morsowania
                        </span>
                    </motion.div>

                    {/* Main Title */}
                    <div className="text-center mb-8">
                        <KineticTypography text="WALENIE" className="mb-2" />
                        <KineticTypography text="W PRZERĘBLU" className="" />
                    </div>

                    {/* Tagline */}
                    <motion.p
                        className="text-xl md:text-2xl text-frostbite-muted text-center max-w-2xl mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        Walnij sobie dla zdrowia
                    </motion.p>

                    {/* Temperature Widget */}
                    <motion.div className="hero-temp glass rounded-2xl px-8 py-4 mb-12">
                        <div className="flex items-center gap-6">
                            <div className="text-5xl font-display font-black text-neon-cyan">
                                {loading ? (
                                    <span className="loading-pulse">--</span>
                                ) : (
                                    <span>{temp}°C</span>
                                )}
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-mono uppercase tracking-wider text-frostbite-muted">
                                    Najzimniej dziś
                                </p>
                                <p className="text-sm font-medium text-frostbite-white">
                                    {location}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA Buttons */}
                    <div className="hero-cta flex flex-col sm:flex-row gap-4">
                        <motion.a
                            href="https://zrzutka.pl/profile/adam-kalinowski-698570"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary group"
                            data-magnetic
                            data-cursor-cta
                            data-cursor-text="❤️"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="flex items-center gap-3">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                </svg>
                                <span>WESPRZYJ NAS</span>
                            </span>
                        </motion.a>

                        <motion.a
                            href="#o-nas"
                            className="px-8 py-4 border border-frostbite-white/30 text-frostbite-white font-mono text-sm uppercase tracking-wider hover:bg-frostbite-white/10 transition-all"
                            data-magnetic
                            data-cursor-hover
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Poznaj Nas
                        </motion.a>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
                    animate={{
                        y: [0, 10, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    <div className="flex flex-col items-center gap-3 text-frostbite-muted">
                        <span className="text-xs font-mono uppercase tracking-widest">Przewiń w dół</span>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
