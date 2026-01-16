'use client';

import dynamic from 'next/dynamic';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

// Dynamic imports for better code splitting
const MagneticCursor = dynamic(() => import('@/components/MagneticCursor'), { ssr: false });
const LiquidBackground = dynamic(() => import('@/components/LiquidBackground'), { ssr: false });
const FilmGrain = dynamic(() => import('@/components/FilmGrain'), { ssr: false });
const Navigation = dynamic(() => import('@/components/Navigation'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

// Sections
const HeroSection = dynamic(() => import('@/sections/HeroSection'), { ssr: false });
const AboutSection = dynamic(() => import('@/sections/AboutSection'), { ssr: false });
const VolunteersSection = dynamic(() => import('@/sections/VolunteersSection'), { ssr: false });
const SponsorsSection = dynamic(() => import('@/sections/SponsorsSection'), { ssr: false });
const EventsSection = dynamic(() => import('@/sections/EventsSection'), { ssr: false });
const GallerySection = dynamic(() => import('@/sections/GallerySection'), { ssr: false });
const ContactSection = dynamic(() => import('@/sections/ContactSection'), { ssr: false });

export default function Home() {
  useSmoothScroll();

  return (
    <>
      {/* Custom Cursor */}
      <MagneticCursor />

      {/* Liquid Background */}
      <LiquidBackground />

      {/* Film Grain Overlay */}
      <FilmGrain />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section - The Plunge */}
        <HeroSection />

        {/* About Section - O Fundacji */}
        <AboutSection />

        {/* Volunteers Section - Wolontariusze */}
        <VolunteersSection />

        {/* Sponsors Section - Sponsorzy */}
        <SponsorsSection />

        {/* Events Section - Wydarzenia */}
        <EventsSection />

        {/* Gallery Section - Zdjęcia */}
        <GallerySection />

        {/* Contact Section - Kontakt */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
