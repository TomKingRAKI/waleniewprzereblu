'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const sponsors = [
    {
        id: 1,
        name: 'Foto-Video Adam i Ewa',
        description: 'Firma którą tworzy połączone wspólną pasją małżeństwo Kalinowskich. Zajmują się szeroko rozumianą branżą fotograficzną i filmową: uwieczniają uroczystości rodzinne, nagrywają teledyski, wykonują sesje dziecięce, rodzinne i plenerowe.',
        category: 'Fotografia & Film',
        featured: true,
    },
    {
        id: 2,
        name: 'Goodrol',
        description: 'Firma z ponad 10-letnim doświadczeniem specjalizująca się w sprzedaży świeżych warzyw i owoców. Zapewnia produkty najwyższej jakości, kładąc nacisk na świeżość i terminowość dostaw.',
        category: 'Żywność',
        featured: false,
    },
    {
        id: 3,
        name: 'La Skin Clinic',
        description: 'Renomowany gabinet medycyny estetycznej i kosmetologii w Busku-Zdroju. Specjalizuje się w zabiegach modelujących ciało, depilacji laserowej, oraz terapiach autologicznych.',
        category: 'Medycyna Estetyczna',
        featured: true,
    },
    {
        id: 4,
        name: 'Ombrett Korfel',
        description: 'Usługi florystyczne i dekoracje artystyczne. Specjalizacja w dekoracjach ślubnych i florystyce. Wszystkie produkty powstają z myślą o realizacji marzeń klientów.',
        category: 'Florystyka',
        featured: false,
    },
    {
        id: 5,
        name: 'Wedding Design',
        description: 'Atrakcje na eventy, wesela i imprezy okolicznościowe. Fotobudki, zjeżdżalnie, dekoracje i wiele innych. Tworzą niezapomniane wspomnienia.',
        category: 'Eventy',
        featured: false,
    },
];

export default function SponsorsSection() {
    return (
        <section id="sponsorzy" className="relative min-h-screen bg-gradient-to-b from-arctic-deep to-arctic-mid py-32 px-6 md:px-12">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        03 — Sponsorzy
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Nasi Partnerzy
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl">
                        Dzięki naszym sponsorom, Fundacja Walenie w Przeręblu może realizować swoje cele.
                    </p>
                </motion.div>
            </div>

            {/* Sponsors Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sponsors.map((sponsor, index) => (
                        <SponsorCard key={sponsor.id} sponsor={sponsor} index={index} />
                    ))}
                </div>
            </div>

            {/* Become Sponsor CTA */}
            <motion.div
                className="max-w-7xl mx-auto mt-20 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
            >
                <p className="text-frostbite-muted mb-6">
                    Chcesz wesprzeć naszą misję?
                </p>
                <a
                    href="#kontakt"
                    className="inline-flex items-center gap-3 px-8 py-4 border border-neon-cyan text-neon-cyan font-mono text-sm uppercase tracking-wider hover:bg-neon-cyan hover:text-arctic-deep transition-all"
                    data-magnetic
                    data-cursor-hover
                >
                    <span>Zostań Sponsorem</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>
            </motion.div>
        </section>
    );
}

interface SponsorCardProps {
    sponsor: typeof sponsors[0];
    index: number;
}

function SponsorCard({ sponsor, index }: SponsorCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 300 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const rotateX = useTransform(springY, [-30, 30], [5, -5]);
    const rotateY = useTransform(springX, [-30, 30], [-5, 5]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.1);
        y.set((e.clientY - centerY) * 0.1);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            className={`group ${sponsor.featured ? 'lg:col-span-2' : ''}`}
            style={{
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
            <div className="h-full glass rounded-2xl p-8 transition-all duration-300 group-hover:border-neon-cyan/30 border border-transparent">
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 text-xs font-mono uppercase tracking-wider bg-arctic-light rounded-full text-neon-cyan mb-4">
                    {sponsor.category}
                </span>

                {/* Logo Placeholder */}
                <div className="w-16 h-16 mb-6 rounded-xl bg-arctic-light flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-frostbite-white">
                        {sponsor.name.split(' ')[0][0]}
                    </span>
                </div>

                {/* Name */}
                <h3 className="font-display text-2xl font-bold text-frostbite-white mb-4">
                    {sponsor.name}
                </h3>

                {/* Description */}
                <p className="text-frostbite-muted leading-relaxed">
                    {sponsor.description}
                </p>

                {/* Hover effect */}
                <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at 50% 0%, rgba(0, 255, 255, 0.05) 0%, transparent 50%)',
                    }}
                />
            </div>
        </motion.div>
    );
}
