'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const communityImages = [
    { id: 1, span: 'col-span-2 row-span-2', title: 'Winter Plunge 2025', date: 'January 15, 2025' },
    { id: 2, span: 'col-span-1 row-span-1', title: 'Morning Dip', date: 'December 28, 2024' },
    { id: 3, span: 'col-span-1 row-span-2', title: 'The Pod Gathering', date: 'January 5, 2025' },
    { id: 4, span: 'col-span-2 row-span-1', title: 'Breaking Ice Ceremony', date: 'January 1, 2025' },
    { id: 5, span: 'col-span-1 row-span-1', title: 'Sunset Session', date: 'January 10, 2025' },
    { id: 6, span: 'col-span-1 row-span-1', title: 'New Year Plunge', date: 'January 1, 2025' },
];

export default function CommunitySection() {
    return (
        <section className="relative min-h-screen bg-arctic-deep py-32 px-6 md:px-12">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        03 — The Pod
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Our Community
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl">
                        A brotherhood united by the cold. Explore moments captured during our ice-breaking adventures.
                    </p>
                </motion.div>
            </div>

            {/* Bento Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
                    {communityImages.map((item, index) => (
                        <MagneticCard key={item.id} item={item} index={index} />
                    ))}
                </div>
            </div>

            {/* Stats Bar */}
            <motion.div
                className="max-w-7xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
            >
                {[
                    { value: '500+', label: 'Active Members' },
                    { value: '127', label: 'Events Completed' },
                    { value: '-18°C', label: 'Coldest Plunge' },
                    { value: '2024', label: 'Founded' },
                ].map((stat, i) => (
                    <div key={i} className="text-center">
                        <div className="text-4xl md:text-5xl font-display font-black text-neon-cyan mb-2">
                            {stat.value}
                        </div>
                        <div className="text-sm font-mono uppercase tracking-wider text-frostbite-muted">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* Join CTA */}
            <motion.div
                className="max-w-7xl mx-auto mt-20 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
            >
                <button
                    className="btn-primary"
                    data-magnetic
                    data-cursor-cta
                    data-cursor-text="JOIN"
                >
                    <span>Become a Pod Member</span>
                </button>
            </motion.div>
        </section>
    );
}

interface MagneticCardProps {
    item: {
        id: number;
        span: string;
        title: string;
        date: string;
    };
    index: number;
}

function MagneticCard({ item, index }: MagneticCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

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
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            data-cursor-hover
        >
            {/* Card Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                {/* Placeholder gradient - replace with real images */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-arctic-light to-arctic-mid transition-transform duration-500 group-hover:scale-110"
                    style={{
                        backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon fill="%23${['0c1929', '1e293b', '0f172a'][index % 3]}" points="50,10 90,30 90,70 50,90 10,70 10,30"/></svg>')`,
                        backgroundSize: 'cover',
                    }}
                />

                {/* Ice texture overlay */}
                <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                    <svg className="w-full h-full">
                        <pattern id={`ice-pattern-${item.id}`} patternUnits="userSpaceOnUse" width="50" height="50">
                            <path
                                d="M0 25 L25 0 L50 25 M0 50 L25 25 L50 50"
                                stroke="rgba(241, 245, 249, 0.3)"
                                strokeWidth="0.5"
                                fill="none"
                            />
                        </pattern>
                        <rect width="100%" height="100%" fill={`url(#ice-pattern-${item.id})`} />
                    </svg>
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-arctic-deep via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.div
                    className="transform transition-transform duration-300 group-hover:translate-y-[-10px]"
                >
                    <h3 className="font-display text-xl md:text-2xl font-bold text-frostbite-white mb-1">
                        {item.title}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-frostbite-muted">
                        {item.date}
                    </p>
                </motion.div>
            </div>

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-cyan/30 transition-colors duration-300" />

            {/* Corner accent */}
            <div className="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-neon-cyan">
                    <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </motion.div>
    );
}
