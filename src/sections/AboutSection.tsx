'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const aboutContent = [
    {
        title: 'Historia',
        text: 'Grupa powstała pod koniec 2024 roku i już na początku 2025 uzyskała statut fundacji. To początek naszej drogi, ale mamy wielkie plany na przyszłość.',
    },
    {
        title: 'Założyciel',
        text: 'Adam Kalinowski, z zawodu administratywista (ukończył studia na Uniwersytecie Jagiellońskim), z pasji działający w szeroko rozumianej branży fotograficzno-filmowej. Pomysł na stworzenie fundacji zrodził się z drugiej pasji – do sportu, którą chce łączyć z pomaganiem.',
    },
    {
        title: 'Cele Fundacji',
        text: 'Działalność charytatywna, popularyzacja szeroko rozumianego sportu, rozpowszechnianie i popieranie idei zwiększania tolerancji organizmu człowieka na działanie niskich temperatur to główne cele fundacji.',
    },
    {
        title: 'Co Robimy',
        text: 'Organizujemy wydarzenia, eventy, zawody sportowe z muzyką i pianą party. Nagłaśniamy akcje charytatywne przez tworzenie materiałów filmowych i wywiady. Pomagamy tym, którzy tego potrzebują.',
    },
];

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('.iceberg').forEach((el, i) => {
                gsap.to(el, {
                    y: (i % 2 === 0 ? -50 : 50) * (i + 1) * 0.5,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 1,
                    },
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="o-nas"
            ref={containerRef}
            className="relative h-[400vh] bg-arctic-deep"
        >
            <div className="sticky top-0 h-screen overflow-hidden">
                <div className="absolute top-20 left-0 w-full z-20 px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                            01 — O Fundacji
                        </span>
                        <h2 className="font-display text-hero font-black text-frostbite-white">
                            Kim Jesteśmy
                        </h2>
                    </motion.div>
                </div>

                <motion.div
                    className="absolute top-1/2 -translate-y-1/2 flex gap-16 pl-[10vw]"
                    style={{ x }}
                >
                    {aboutContent.map((item, index) => (
                        <motion.article
                            key={index}
                            className="iceberg relative flex-shrink-0 w-[80vw] md:w-[50vw] lg:w-[40vw]"
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true, margin: '-20%' }}
                        >
                            <div className="relative glass-frosted rounded-3xl p-10 md:p-14 overflow-hidden group">
                                <span className="absolute -top-4 -left-2 text-[12rem] font-display font-black text-frostbite-white/[0.03] select-none">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div className="relative z-10">
                                    <h3 className="font-display text-3xl md:text-4xl font-bold text-frostbite-white mb-6">
                                        {item.title}
                                    </h3>
                                    <p className="text-lg text-frostbite-muted leading-relaxed">
                                        {item.text}
                                    </p>
                                </div>

                                <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-10">
                                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                                        <polygon
                                            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                                            stroke="currentColor"
                                            strokeWidth="0.5"
                                            className="text-neon-cyan"
                                        />
                                    </svg>
                                </div>

                                <motion.div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    style={{
                                        background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 255, 0.05) 0%, transparent 50%)',
                                    }}
                                />
                            </div>
                        </motion.article>
                    ))}

                    <div className="flex-shrink-0 w-[30vw] flex items-center justify-center">
                        <motion.div
                            className="text-center"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-frostbite-muted/30 flex items-center justify-center">
                                <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-frostbite-muted">
                                Przewijaj dalej
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-32 h-32"
                            style={{
                                left: `${10 + i * 12}%`,
                                top: `${20 + (i % 3) * 25}%`,
                            }}
                            animate={{
                                y: [0, -30, 0],
                                rotate: [0, 5, 0],
                                x: [0, 10, 0],
                            }}
                            transition={{
                                duration: 8 + i * 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-5">
                                <polygon
                                    points={`${50 + Math.random() * 10},${5 + Math.random() * 10} ${90 + Math.random() * 5},${30} ${85},${70} ${45},${95} ${10},${70} ${15},${25}`}
                                    stroke="currentColor"
                                    strokeWidth="0.5"
                                    className="text-frostbite-white"
                                />
                            </svg>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
