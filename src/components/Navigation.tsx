'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'O Nas', href: '#o-nas' },
    { label: 'Wolontariusze', href: '#wolontariusze' },
    { label: 'Sponsorzy', href: '#sponsorzy' },
    { label: 'Wydarzenia', href: '#wydarzenia' },
    { label: 'Zdjęcia', href: '#zdjecia' },
    { label: 'Kontakt', href: '#kontakt' },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Fixed Navigation Bar */}
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="relative z-50"
                        whileHover={{ scale: 1.05 }}
                        data-cursor-hover
                    >
                        <span className="font-display text-2xl font-black text-frostbite-white">
                            WwP
                        </span>
                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-neon-cyan" />
                    </motion.a>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-6">
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-mono uppercase tracking-wider text-frostbite-muted hover:text-frostbite-white transition-colors relative group"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                                data-cursor-hover
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon-cyan transition-all duration-300 group-hover:w-full" />
                            </motion.a>
                        ))}

                        <motion.a
                            href="https://zrzutka.pl/profile/adam-kalinowski-698570"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-4 px-6 py-2 bg-neon-cyan text-arctic-deep text-sm font-mono uppercase tracking-wider hover:bg-emergency-orange hover:text-frostbite-white transition-all duration-300"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.5 }}
                            data-magnetic
                            data-cursor-hover
                        >
                            Wesprzyj ❤️
                        </motion.a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        data-cursor-hover
                    >
                        <motion.span
                            className="w-6 h-0.5 bg-frostbite-white"
                            animate={{
                                rotate: isMenuOpen ? 45 : 0,
                                y: isMenuOpen ? 6 : 0,
                            }}
                        />
                        <motion.span
                            className="w-6 h-0.5 bg-frostbite-white"
                            animate={{
                                opacity: isMenuOpen ? 0 : 1,
                            }}
                        />
                        <motion.span
                            className="w-6 h-0.5 bg-frostbite-white"
                            animate={{
                                rotate: isMenuOpen ? -45 : 0,
                                y: isMenuOpen ? -6 : 0,
                            }}
                        />
                    </button>
                </div>

                {/* Backdrop blur when scrolled */}
                <motion.div
                    className="absolute inset-0 -z-10 glass"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isScrolled ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                />
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="fixed inset-0 z-40 bg-arctic-deep/95 backdrop-blur-xl flex items-center justify-center"
                        initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <nav className="flex flex-col items-center gap-6">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    className="font-display text-3xl font-bold text-frostbite-white hover:text-neon-cyan transition-colors"
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 50 }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    onClick={() => setIsMenuOpen(false)}
                                    data-cursor-hover
                                >
                                    {link.label}
                                </motion.a>
                            ))}

                            <motion.a
                                href="https://zrzutka.pl/profile/adam-kalinowski-698570"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 btn-primary"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 50 }}
                                transition={{ duration: 0.4, delay: 0.5 }}
                                data-magnetic
                                data-cursor-cta
                                data-cursor-text="❤️"
                            >
                                <span>Wesprzyj Fundację</span>
                            </motion.a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
