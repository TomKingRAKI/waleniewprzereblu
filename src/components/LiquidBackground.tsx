'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Vertex Shader
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment Shader - Liquid Ice Displacement
const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uMouseIntensity;
  
  varying vec2 vUv;
  
  // Simplex noise functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
  
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  
  float fbm(vec2 uv) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
      value += amplitude * snoise(uv * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }
  
  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    
    // Colors
    vec3 deepBlue = vec3(0.008, 0.031, 0.090);      // #020817
    vec3 midBlue = vec3(0.047, 0.098, 0.161);       // #0c1929
    vec3 iceWhite = vec3(0.945, 0.961, 0.976);      // #f1f5f9
    vec3 cyan = vec3(0.0, 1.0, 1.0);                // #00ffff
    
    // Mouse interaction
    vec2 mousePos = uMouse;
    float mouseDist = distance(uv * aspect, mousePos * aspect);
    
    // Ripple effect from mouse
    float ripple = sin(mouseDist * 20.0 - uTime * 2.0) * exp(-mouseDist * 3.0);
    ripple *= uMouseIntensity;
    
    // Ice texture using FBM
    float ice = fbm(uv * 4.0 + uTime * 0.05);
    float ice2 = fbm(uv * 8.0 - uTime * 0.03);
    
    // Layered noise for depth
    float noise1 = snoise(uv * 3.0 + uTime * 0.1);
    float noise2 = snoise(uv * 6.0 - uTime * 0.15);
    
    // Create aurora-like bands
    float bands = sin(uv.y * 10.0 + noise1 * 2.0 + uTime * 0.2) * 0.5 + 0.5;
    bands *= sin(uv.x * 5.0 + noise2 + uTime * 0.1) * 0.5 + 0.5;
    
    // Mix base colors
    vec3 color = mix(deepBlue, midBlue, ice * 0.5 + 0.3);
    
    // Add ice cracks/veins
    float cracks = smoothstep(0.4, 0.5, ice2) * 0.3;
    color = mix(color, iceWhite * 0.3, cracks);
    
    // Mouse glow
    float glow = smoothstep(0.5, 0.0, mouseDist) * uMouseIntensity;
    color += cyan * glow * 0.15;
    
    // Add subtle aurora bands
    color += cyan * bands * 0.02;
    
    // Ripple displacement effect
    color += vec3(ripple * 0.05);
    
    // Vignette
    float vignette = 1.0 - smoothstep(0.3, 1.2, length(uv - 0.5) * 1.5);
    color *= vignette;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

function LiquidPlane() {
    const meshRef = useRef<THREE.Mesh>(null);
    const { viewport, pointer } = useThree();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(0.5, 0.5) },
            uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
            uMouseIntensity: { value: 0 },
        }),
        []
    );

    useFrame((state) => {
        if (meshRef.current) {
            const material = meshRef.current.material as THREE.ShaderMaterial;
            material.uniforms.uTime.value = state.clock.elapsedTime;

            // Smooth mouse follow
            const targetX = (pointer.x + 1) / 2;
            const targetY = (pointer.y + 1) / 2;
            material.uniforms.uMouse.value.x += (targetX - material.uniforms.uMouse.value.x) * 0.05;
            material.uniforms.uMouse.value.y += (targetY - material.uniforms.uMouse.value.y) * 0.05;

            // Mouse intensity based on movement
            const mouseVel = Math.abs(targetX - material.uniforms.uMouse.value.x) +
                Math.abs(targetY - material.uniforms.uMouse.value.y);
            material.uniforms.uMouseIntensity.value += (Math.min(mouseVel * 10, 1) - material.uniforms.uMouseIntensity.value) * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </mesh>
    );
}

export default function LiquidBackground() {
    return (
        <div className="fixed inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                gl={{ antialias: true, alpha: false }}
                dpr={[1, 2]}
            >
                <LiquidPlane />
            </Canvas>
        </div>
    );
}
