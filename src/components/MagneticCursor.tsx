'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface MagneticCursorProps {
  className?: string;
}

export default function MagneticCursor({ className = '' }: MagneticCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isOnCTA, setIsOnCTA] = useState(false);
  const [cursorText, setCursorText] = useState('');
  
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 300 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  
  const cursorSize = useMotionValue(16);
  const smoothSize = useSpring(cursorSize, { damping: 20, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      // Check for magnetic elements
      const magneticElements = document.querySelectorAll('[data-magnetic]');
      let foundMagnetic = false;
      
      magneticElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        
        if (distance < 100) {
          foundMagnetic = true;
          const pull = 1 - distance / 100;
          const pullX = (centerX - e.clientX) * pull * 0.3;
          const pullY = (centerY - e.clientY) * pull * 0.3;
          cursorX.set(e.clientX + pullX);
          cursorY.set(e.clientY + pullY);
        }
      });
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.matches('a, button, [data-cursor-hover]')) {
        setIsHovering(true);
        cursorSize.set(48);
      }
      
      if (target.matches('[data-cursor-cta]')) {
        setIsOnCTA(true);
        cursorSize.set(80);
        setCursorText(target.getAttribute('data-cursor-text') || '');
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setIsOnCTA(false);
      cursorSize.set(16);
      setCursorText('');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, [cursorX, cursorY, cursorSize]);

  return (
    <>
      {/* Main cursor */}
      <motion.div
        ref={cursorRef}
        className={`fixed pointer-events-none z-[10000] mix-blend-difference ${className}`}
        style={{
          x: smoothX,
          y: smoothY,
          width: smoothSize,
          height: smoothSize,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="w-full h-full rounded-full bg-frostbite-white flex items-center justify-center"
          animate={{
            borderRadius: isOnCTA ? '20%' : '50%',
            rotate: isOnCTA ? 45 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, rotate: isOnCTA ? -45 : 0 }}
              className="text-arctic-deep text-[8px] font-mono uppercase tracking-wider"
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
      
      {/* Cursor trail */}
      <motion.div
        className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border border-frostbite-white/30"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, delay: 0.02 }}
      />
    </>
  );
}
