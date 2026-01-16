'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

const volunteers = [
    {
        id: 1,
        name: 'Paulina Kordyl',
        role: 'Wolontariusz',
        bio: 'Magister pielęgniarstwa i kosmetolog. Specjalizuje się w chorobach wewnętrznych, posiada kwalifikacje z anestezjologii i intensywnej terapii. Wierzy, że drobne gesty troski mogą przynieść wielkie zmiany.',
        featured: true,
    },
    {
        id: 2,
        name: 'Ewa Kalinowska',
        role: 'Wolontariusz',
        bio: 'Żona Prezesa Fundacji oraz fotomodelka. Studiowała Finanse i Rachunkowość na UEK. Pełna energii, empatyczna, zawsze znajdzie rozwiązanie w każdej sytuacji.',
        featured: false,
    },
    {
        id: 3,
        name: 'Klaudia Kalisz',
        role: 'Wolontariusz',
        bio: 'Pasjonatka kryminologii i resocjalizacji, studentka magisterskich studiów kryminalistyki. Dusza towarzystwa i miłośniczka zwierząt.',
        featured: false,
    },
    {
        id: 4,
        name: 'Angelika Nocoń',
        role: 'Wolontariusz',
        bio: 'Wiceprezes G Investment Group, specjalistka compliance z doświadczeniem w instytucjach finansowych. Honorowy Dawca Krwi, miłośniczka sportu.',
        featured: true,
    },
    {
        id: 5,
        name: 'Albert Nocoń',
        role: 'Wolontariusz',
        bio: 'Przedsiębiorca, właściciel firmy GOODROL. Pasjonat sportu i inwestycji. Regularnie honorowo oddaje krew.',
        featured: false,
    },
    {
        id: 6,
        name: 'Anna Korfel',
        role: 'Wolontariusz',
        bio: 'Prowadzi kwiaciarnię z mężem. Należy do OSP oraz KGW Dalechowice. Pomaganie ma we krwi.',
        featured: false,
    },
    {
        id: 7,
        name: 'Marcin Korfel',
        role: 'Wolontariusz',
        bio: 'Z grupą od samego początku. Zastępca naczelnika OSP, właściciel Ombrett Dekoracje i Kwiaciarnia.',
        featured: true,
    },
    {
        id: 8,
        name: 'Joanna Rawecka',
        role: 'Wolontariusz',
        bio: 'Członkini KGW Dalechowice. Pomaganie bliźniemu ma we krwi.',
        featured: false,
    },
    {
        id: 9,
        name: 'Arkadiusz Rawecki',
        role: 'Wolontariusz',
        bio: 'Prowadzi działalność w branży wykończeniowej. Członek OSP i KGW Dalechowice.',
        featured: false,
    },
];

export default function VolunteersSection() {
    const [selectedVolunteer, setSelectedVolunteer] = useState<typeof volunteers[0] | null>(null);

    return (
        <section id="wolontariusze" className="relative min-h-screen bg-arctic-deep py-32 px-6 md:px-12">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        02 — Wolontariusze
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Nasz Zespół
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl">
                        Dziękujemy wszystkim osobom, które współpracują z Fundacją Walenie w Przeręblu.
                        Nasza praca jest możliwa dzięki ich zaangażowaniu.
                    </p>
                </motion.div>
            </div>

            {/* Volunteers Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {volunteers.map((volunteer, index) => (
                        <VolunteerCard
                            key={volunteer.id}
                            volunteer={volunteer}
                            index={index}
                            onClick={() => setSelectedVolunteer(volunteer)}
                        />
                    ))}
                </div>
            </div>

            {/* Volunteer Detail Modal */}
            <AnimatePresence>
                {selectedVolunteer && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedVolunteer(null)}
                    >
                        <div className="absolute inset-0 bg-arctic-deep/90 backdrop-blur-lg" />
                        <motion.div
                            className="relative glass rounded-3xl p-8 md:p-12 max-w-lg w-full"
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-frostbite-white hover:text-neon-cyan transition-colors"
                                onClick={() => setSelectedVolunteer(null)}
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-arctic-light flex items-center justify-center">
                                <span className="text-3xl font-display font-bold text-neon-cyan">
                                    {selectedVolunteer.name.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>

                            <h3 className="font-display text-3xl font-bold text-frostbite-white text-center mb-2">
                                {selectedVolunteer.name}
                            </h3>
                            <p className="text-sm font-mono uppercase tracking-wider text-neon-cyan text-center mb-6">
                                {selectedVolunteer.role}
                            </p>
                            <p className="text-frostbite-muted text-center leading-relaxed">
                                {selectedVolunteer.bio}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

interface VolunteerCardProps {
    volunteer: typeof volunteers[0];
    index: number;
    onClick: () => void;
}

function VolunteerCard({ volunteer, index, onClick }: VolunteerCardProps) {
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
        x.set((e.clientX - centerX) * 0.15);
        y.set((e.clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            className={`relative group cursor-pointer ${volunteer.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            viewport={{ once: true }}
            data-cursor-hover
        >
            <div className={`glass-frosted rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-neon-cyan/30 ${volunteer.featured ? 'p-8 md:p-10' : 'p-6'
                }`}>
                {/* Avatar */}
                <div className={`mx-auto mb-4 rounded-full bg-arctic-light flex items-center justify-center ${volunteer.featured ? 'w-20 h-20' : 'w-14 h-14'
                    }`}>
                    <span className={`font-display font-bold text-neon-cyan ${volunteer.featured ? 'text-2xl' : 'text-lg'}`}>
                        {volunteer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                </div>

                {/* Name */}
                <h3 className={`font-display font-bold text-frostbite-white text-center mb-1 ${volunteer.featured ? 'text-2xl' : 'text-lg'
                    }`}>
                    {volunteer.name}
                </h3>

                {/* Role */}
                <p className="text-xs font-mono uppercase tracking-wider text-frostbite-muted text-center">
                    {volunteer.role}
                </p>

                {/* Bio preview for featured */}
                {volunteer.featured && (
                    <p className="mt-4 text-sm text-frostbite-muted text-center line-clamp-3">
                        {volunteer.bio}
                    </p>
                )}

                {/* Hover indicator */}
                <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-neon-cyan/0 group-hover:border-neon-cyan/30 transition-all duration-300"
                />
            </div>
        </motion.div>
    );
}
