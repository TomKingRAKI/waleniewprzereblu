'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const products = [
    { id: 1, name: 'Ice Breaker Hoodie', price: '249 PLN', color: '#0c1929' },
    { id: 2, name: 'Pod Member Tee', price: '129 PLN', color: '#1e293b' },
    { id: 3, name: 'Frostbite Cap', price: '89 PLN', color: '#020817' },
    { id: 4, name: 'The Plunge Towel', price: '149 PLN', color: '#0f172a' },
];

export default function ShopSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);

    return (
        <section className="relative min-h-screen bg-gradient-to-b from-arctic-deep to-black py-32 px-6">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
                        04 — The Gear
                    </span>
                    <h2 className="font-display text-hero font-black text-frostbite-white mb-6">
                        Premium Merch
                    </h2>
                    <p className="text-xl text-frostbite-muted max-w-2xl mx-auto">
                        Wear your dedication. Each piece crafted for those who embrace the cold.
                    </p>
                </motion.div>
            </div>

            {/* 3D Product Carousel */}
            <div className="max-w-6xl mx-auto relative h-[600px]">
                <div className="absolute inset-0">
                    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
                        <ambientLight intensity={0.4} />
                        <directionalLight position={[10, 10, 5]} intensity={1} />
                        <Environment preset="city" />
                        <ProductCarousel
                            activeIndex={activeIndex}
                            products={products}
                            isHovering={isHovering}
                        />
                    </Canvas>
                </div>

                {/* Product Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="text-center glass rounded-2xl px-12 py-8"
                        >
                            <h3 className="font-display text-3xl font-bold text-frostbite-white mb-2">
                                {products[activeIndex].name}
                            </h3>
                            <p className="text-2xl font-mono text-neon-cyan mb-6">
                                {products[activeIndex].price}
                            </p>
                            <button
                                className="btn-primary"
                                data-magnetic
                                data-cursor-cta
                                data-cursor-text="ADD"
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                            >
                                <span>Add to Cart</span>
                            </button>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Navigation Dots */}
                <div className="absolute left-1/2 -translate-x-1/2 top-8 flex gap-3">
                    {products.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex
                                    ? 'bg-neon-cyan w-8'
                                    : 'bg-frostbite-muted/30 hover:bg-frostbite-muted/50'
                                }`}
                        />
                    ))}
                </div>

                {/* Nav Arrows */}
                <button
                    onClick={() => setActiveIndex((prev) => (prev - 1 + products.length) % products.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-frostbite-white hover:text-neon-cyan transition-colors"
                    data-cursor-hover
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={() => setActiveIndex((prev) => (prev + 1) % products.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-frostbite-white hover:text-neon-cyan transition-colors"
                    data-cursor-hover
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </section>
    );
}

interface ProductCarouselProps {
    activeIndex: number;
    products: typeof products;
    isHovering: boolean;
}

function ProductCarousel({ activeIndex, products, isHovering }: ProductCarouselProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Rotate carousel
            const targetRotation = -(activeIndex * (Math.PI * 2)) / products.length;
            groupRef.current.rotation.y += (targetRotation - groupRef.current.rotation.y) * 0.05;

            // Gentle floating motion
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {products.map((product, i) => {
                const angle = (i / products.length) * Math.PI * 2;
                const radius = 3;
                const x = Math.sin(angle) * radius;
                const z = Math.cos(angle) * radius;
                const isActive = i === activeIndex;

                return (
                    <Float
                        key={product.id}
                        speed={isActive ? 2 : 1}
                        rotationIntensity={isActive ? 0.3 : 0.1}
                        floatIntensity={isActive ? 0.5 : 0.2}
                    >
                        <ProductItem
                            position={[x, 0, z]}
                            color={product.color}
                            isActive={isActive}
                            rotation={[0, -angle, 0]}
                        />
                    </Float>
                );
            })}
        </group>
    );
}

interface ProductItemProps {
    position: [number, number, number];
    color: string;
    isActive: boolean;
    rotation: [number, number, number];
}

function ProductItem({ position, color, isActive, rotation }: ProductItemProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame(() => {
        if (meshRef.current) {
            // Slight rotation animation
            meshRef.current.rotation.y += 0.005;

            // Scale based on active state
            const targetScale = isActive ? 1.2 : 0.8;
            meshRef.current.scale.setScalar(
                meshRef.current.scale.x + (targetScale - meshRef.current.scale.x) * 0.05
            );
        }
    });

    return (
        <mesh ref={meshRef} position={position} rotation={rotation}>
            {/* Stylized box representing product */}
            <boxGeometry args={[1.5, 2, 0.2]} />
            <meshStandardMaterial
                color={color}
                metalness={0.3}
                roughness={0.4}
                transparent
                opacity={isActive ? 1 : 0.5}
            />

            {/* Frosted glass effect for non-active items */}
            {!isActive && (
                <mesh position={[0, 0, 0.11]}>
                    <planeGeometry args={[1.5, 2]} />
                    <meshStandardMaterial
                        color="#ffffff"
                        transparent
                        opacity={0.1}
                        metalness={0.9}
                        roughness={0.1}
                    />
                </mesh>
            )}
        </mesh>
    );
}
