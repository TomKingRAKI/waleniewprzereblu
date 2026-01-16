'use client';

import { motion } from 'framer-motion';

export default function EventsSection() {
    return (
        <section id="wydarzenia" className="relative min-h-screen bg-arctic-deep py-32 px-6 md:px-12 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emergency-orange/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        04 — Wydarzenia
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Organizujemy Eventy
                    </h2>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="space-y-6 text-lg text-frostbite-muted leading-relaxed">
                            <p>
                                Nasza fundacja pomoże Wam w organizacji <strong className="text-frostbite-white">wydarzeń, eventów,
                                    zawodów sportowych</strong> (poprzez poprowadzenie pikniku z muzyką i piana party)
                                a w zamian za to otrzyma datek dla swoich podopiecznych.
                            </p>
                            <p>
                                Zorganizujemy event dla Twojego <strong className="text-frostbite-white">miasta, wsi, stowarzyszenia,
                                    organizacji, koła gospodyń, podmiotu gospodarczego</strong> oraz na zlecenie osób prywatnych.
                            </p>
                            <p>
                                Otrzymane środki wspomogą osoby potrzebujące, które znalazły się w trudnej sytuacji
                                życiowej i chcą stanąć na nogi lub potrzebują wsparcia finansowego w chorobie
                                (podopieczni fundacji są starannie weryfikowani).
                            </p>
                        </div>

                        {/* CTA */}
                        <div className="mt-10">
                            <a
                                href="#kontakt"
                                className="btn-primary inline-flex"
                                data-magnetic
                                data-cursor-cta
                                data-cursor-text="📧"
                            >
                                <span>Zamów Nas Na Wydarzenie</span>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right - Features */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {[
                            {
                                icon: '🎪',
                                title: 'Pikniki z Muzyką',
                                description: 'Organizujemy pełne atrakcji pikniki z profesjonalnym nagłośnieniem i oprawą muzyczną.',
                            },
                            {
                                icon: '🎉',
                                title: 'Piana Party',
                                description: 'Zabawa dla całej rodziny z niesamowitą pianą party - hit każdej imprezy!',
                            },
                            {
                                icon: '🏆',
                                title: 'Zawody Sportowe',
                                description: 'Organizacja zawodów sportowych i morsowania z profesjonalną opieką.',
                            },
                            {
                                icon: '💝',
                                title: '100% Przejrzystości',
                                description: 'Każda wpłata jest księgowana, a darczyńca dostaje informację na jaki cel poszły środki.',
                            },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                className="flex gap-6 glass rounded-2xl p-6 group hover:border-neon-cyan/30 border border-transparent transition-all"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                viewport={{ once: true }}
                                data-cursor-hover
                            >
                                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-arctic-light flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-bold text-frostbite-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-frostbite-muted">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Quote */}
                <motion.blockquote
                    className="mt-20 text-center max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="text-2xl md:text-3xl font-display italic text-frostbite-white mb-6">
                        „Dobrą zabawę uda się połączyć z pomocą."
                    </p>
                    <cite className="text-frostbite-muted font-mono text-sm uppercase tracking-wider">
                        — Fundacja Walenie w Przeręblu
                    </cite>
                </motion.blockquote>
            </div>
        </section>
    );
}
