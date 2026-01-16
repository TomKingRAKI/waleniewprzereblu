'use client';

import { motion } from 'framer-motion';

const footerLinks = {
    navigation: [
        { label: 'O Nas', href: '#o-nas' },
        { label: 'Wolontariusze', href: '#wolontariusze' },
        { label: 'Sponsorzy', href: '#sponsorzy' },
        { label: 'Wydarzenia', href: '#wydarzenia' },
        { label: 'Zdjęcia', href: '#zdjecia' },
        { label: 'Kontakt', href: '#kontakt' },
    ],
    social: [
        { label: 'Facebook', href: 'https://www.facebook.com/waleniewprzereblu/' },
        { label: 'Instagram', href: '#' },
        { label: 'YouTube', href: '#' },
    ],
    legal: [
        { label: 'Polityka Prywatności', href: '#' },
        { label: 'Regulamin', href: '#' },
    ],
};

export default function Footer() {
    return (
        <footer className="relative bg-black py-20 px-6 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <svg className="w-full h-full">
                    <pattern id="footer-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                        <polygon
                            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                            stroke="currentColor"
                            strokeWidth="0.5"
                            fill="none"
                            className="text-frostbite-white"
                        />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#footer-pattern)" />
                </svg>
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="md:col-span-2">
                        <motion.h2
                            className="font-display text-4xl md:text-5xl font-black text-frostbite-white mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            Walenie<br />w Przeręblu
                        </motion.h2>
                        <motion.p
                            className="text-frostbite-muted max-w-md mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            Fundacja powstała z pasji do sportu i chęci pomagania innym.
                            Popularyzujemy morsowanie i organizujemy wydarzenia charytatywne.
                        </motion.p>

                        {/* Newsletter */}
                        <motion.div
                            className="flex gap-2"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <input
                                type="email"
                                placeholder="Twój email"
                                className="flex-1 px-4 py-3 bg-arctic-deep border border-arctic-light text-frostbite-white placeholder-frostbite-muted font-mono text-sm focus:outline-none focus:border-neon-cyan transition-colors"
                            />
                            <button
                                className="px-6 py-3 bg-neon-cyan text-arctic-deep font-mono text-sm uppercase tracking-wider hover:bg-emergency-orange hover:text-frostbite-white transition-colors"
                                data-cursor-hover
                            >
                                Zapisz się
                            </button>
                        </motion.div>
                    </div>

                    {/* Navigation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-mono text-xs uppercase tracking-widest text-frostbite-muted mb-6">
                            Nawigacja
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.navigation.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-frostbite-white hover:text-neon-cyan transition-colors"
                                        data-cursor-hover
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Social & Legal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-mono text-xs uppercase tracking-widest text-frostbite-muted mb-6">
                            Social Media
                        </h3>
                        <ul className="space-y-3 mb-8">
                            {footerLinks.social.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-frostbite-white hover:text-neon-cyan transition-colors"
                                        data-cursor-hover
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <h3 className="font-mono text-xs uppercase tracking-widest text-frostbite-muted mb-4">
                            Prawne
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-frostbite-muted hover:text-frostbite-white transition-colors"
                                        data-cursor-hover
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Copyright Bar */}
                <div className="pt-8 border-t border-arctic-light flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs font-mono text-frostbite-muted">
                        © 2025 Fundacja Walenie w Przeręblu. Wszelkie prawa zastrzeżone.
                    </p>
                    <p className="text-xs font-mono text-frostbite-muted">
                        Zaprojektowane z 🧊 w Polsce
                    </p>
                </div>
            </div>
        </footer>
    );
}
