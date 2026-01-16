'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactSection() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // TODO: Implement form submission
        setTimeout(() => {
            setIsSubmitting(false);
            alert('Wiadomość wysłana! Dziękujemy za kontakt.');
            setFormState({ name: '', email: '', subject: '', message: '' });
        }, 1000);
    };

    return (
        <section id="kontakt" className="relative min-h-screen bg-gradient-to-b from-arctic-deep to-black py-32 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        06 — Kontakt
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Skontaktuj się
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl">
                        Masz pytania lub chcesz rozpocząć współpracę z Fundacją Walenie w Przeręblu?
                        Napisz do nas!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-mono uppercase tracking-wider text-frostbite-muted mb-2">
                                        Imię i nazwisko
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        required
                                        className="w-full px-4 py-4 bg-arctic-mid border border-arctic-light text-frostbite-white placeholder-frostbite-dim focus:outline-none focus:border-neon-cyan transition-colors rounded-lg"
                                        placeholder="Jan Kowalski"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-mono uppercase tracking-wider text-frostbite-muted mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        required
                                        className="w-full px-4 py-4 bg-arctic-mid border border-arctic-light text-frostbite-white placeholder-frostbite-dim focus:outline-none focus:border-neon-cyan transition-colors rounded-lg"
                                        placeholder="jan@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-mono uppercase tracking-wider text-frostbite-muted mb-2">
                                    Temat
                                </label>
                                <select
                                    id="subject"
                                    value={formState.subject}
                                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                                    required
                                    className="w-full px-4 py-4 bg-arctic-mid border border-arctic-light text-frostbite-white focus:outline-none focus:border-neon-cyan transition-colors rounded-lg appearance-none"
                                >
                                    <option value="">Wybierz temat...</option>
                                    <option value="event">Organizacja wydarzenia</option>
                                    <option value="sponsor">Zostań sponsorem</option>
                                    <option value="volunteer">Wolontariat</option>
                                    <option value="media">Media / Współpraca</option>
                                    <option value="other">Inne pytanie</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-mono uppercase tracking-wider text-frostbite-muted mb-2">
                                    Wiadomość
                                </label>
                                <textarea
                                    id="message"
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-4 bg-arctic-mid border border-arctic-light text-frostbite-white placeholder-frostbite-dim focus:outline-none focus:border-neon-cyan transition-colors rounded-lg resize-none"
                                    placeholder="Napisz swoją wiadomość..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary w-full md:w-auto disabled:opacity-50"
                                data-magnetic
                            >
                                <span>{isSubmitting ? 'Wysyłanie...' : 'Wyślij Wiadomość'}</span>
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {/* Info Cards */}
                        <div className="space-y-6">
                            {[
                                {
                                    icon: '📧',
                                    label: 'Email',
                                    value: 'kontakt@waleniewprzereblu.pl',
                                    href: 'mailto:kontakt@waleniewprzereblu.pl',
                                },
                                {
                                    icon: '📍',
                                    label: 'Siedziba',
                                    value: 'Polska',
                                    href: null,
                                },
                                {
                                    icon: '📱',
                                    label: 'Social Media',
                                    value: '@waleniewprzereblu',
                                    href: 'https://www.facebook.com/waleniewprzereblu/',
                                },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-center gap-6 glass rounded-2xl p-6"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-arctic-light flex items-center justify-center text-2xl">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-wider text-frostbite-muted mb-1">
                                            {item.label}
                                        </p>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                className="text-frostbite-white hover:text-neon-cyan transition-colors"
                                                data-cursor-hover
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-frostbite-white">{item.value}</p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Support CTA */}
                        <motion.div
                            className="glass rounded-2xl p-8 text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emergency-orange/20 flex items-center justify-center">
                                <span className="text-3xl">❤️</span>
                            </div>
                            <h3 className="font-display text-2xl font-bold text-frostbite-white mb-4">
                                Wesprzyj Fundację
                            </h3>
                            <p className="text-frostbite-muted mb-6">
                                Każda wpłata pomaga nam pomagać innym. 100% przejrzystości.
                            </p>
                            <a
                                href="https://zrzutka.pl/profile/adam-kalinowski-698570"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary inline-flex"
                                data-magnetic
                                data-cursor-cta
                                data-cursor-text="❤️"
                            >
                                <span>Wpłać Datek</span>
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
