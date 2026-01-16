'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Placeholder gallery items - will be replaced with real photos
const galleryItems = [
    { id: 1, title: 'Morsowanie Zimowe 2025', span: 'col-span-2 row-span-2' },
    { id: 2, title: 'Piknik Charytatywny', span: 'col-span-1 row-span-1' },
    { id: 3, title: 'Piana Party', span: 'col-span-1 row-span-2' },
    { id: 4, title: 'Zawody Morsów', span: 'col-span-2 row-span-1' },
    { id: 5, title: 'Spotkanie Wolontariuszy', span: 'col-span-1 row-span-1' },
    { id: 6, title: 'Akcja Charytatywna', span: 'col-span-1 row-span-1' },
];

export default function GallerySection() {
    return (
        <section id="zdjecia" className="relative min-h-screen bg-arctic-mid py-32 px-6 md:px-12">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        05 — Galeria
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Zdjęcia z Wydarzeń
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl">
                        Zobacz zdjęcia z wydarzeń, które odbyły się dzięki naszej fundacji.
                    </p>
                </motion.div>
            </div>

            {/* Gallery Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
                    {galleryItems.map((item, index) => (
                        <GalleryCard key={item.id} item={item} index={index} />
                    ))}
                </div>
            </div>

            {/* Load More */}
            <motion.div
                className="max-w-7xl mx-auto mt-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <p className="text-frostbite-muted mb-4 text-sm">
                    Więcej zdjęć wkrótce...
                </p>
            </motion.div>
        </section>
    );
}

interface GalleryCardProps {
    item: typeof galleryItems[0];
    index: number;
}

function GalleryCard({ item, index }: GalleryCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 300 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const rotateX = useTransform(springY, [-50, 50], [10, -10]);
    const rotateY = useTransform(springX, [-50, 50], [-10, 10]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.2);
        y.set((e.clientY - centerY) * 0.2);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={cardRef}
            className={`${item.span} relative group cursor-pointer`}
            style={{
                x: springX,
                y: springY,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            data-cursor-hover
        >
            {/* Card Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                {/* Placeholder gradient */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-arctic-light to-arctic-deep transition-transform duration-500 group-hover:scale-110"
                />

                {/* Ice texture overlay */}
                <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                    <svg className="w-full h-full">
                        <pattern id={`gallery-pattern-${item.id}`} patternUnits="userSpaceOnUse" width="50" height="50">
                            <path
                                d="M0 25 L25 0 L50 25 M0 50 L25 25 L50 50"
                                stroke="rgba(241, 245, 249, 0.3)"
                                strokeWidth="0.5"
                                fill="none"
                            />
                        </pattern>
                        <rect width="100%" height="100%" fill={`url(#gallery-pattern-${item.id})`} />
                    </svg>
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-arctic-deep via-transparent to-transparent" />

                {/* Image icon placeholder */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.div
                    className="transform transition-transform duration-300 group-hover:translate-y-[-10px]"
                >
                    <h3 className="font-display text-xl md:text-2xl font-bold text-frostbite-white">
                        {item.title}
                    </h3>
                </motion.div>
            </div>

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-cyan/30 transition-colors duration-300" />
        </motion.div>
    );
}
