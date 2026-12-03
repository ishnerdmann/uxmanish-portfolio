import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CanvasBg({ currentSlideIndex = 0 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountNode.appendChild(renderer.domElement);

    // 2. Dynamic Wave Particles Grid
    const numX = 50;
    const numY = 30;
    const numParticles = numX * numY;

    const positions = new Float32Array(numParticles * 3);
    const scales = new Float32Array(numParticles);

    let i = 0, j = 0;
    for (let ix = 0; ix < numX; ix++) {
      for (let iy = 0; iy < numY; iy++) {
        positions[i] = (ix - numX / 2) * 0.45; // x
        positions[i + 1] = (iy - numY / 2) * 0.45; // y
        positions[i + 2] = 0; // z

        scales[j] = 1;

        i += 3;
        j++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Shader Material for clean minimalist dots
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0x222222) },
        time: { value: 0 },
        slideOffset: { value: 0 }
      },
      vertexShader: `
        attribute float scale;
        uniform float time;
        uniform float slideOffset;
        varying float vDepth;
        void main() {
          vec3 p = position;
          p.z += sin(p.x * 0.8 + time * 1.5 + slideOffset * 2.0) * 0.6;
          p.z += cos(p.y * 0.8 + time * 1.2) * 0.6;
          
          vDepth = p.z;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (scale * 3.5) * (10.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying float vDepth;
        void main() {
          if (length(gl_PointCoord - vec2(0.5)) > 0.5) discard;
          float alpha = smoothstep(-1.0, 1.0, vDepth) * 0.25 + 0.15;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthTest: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse movement interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.001;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.001;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let count = 0;

    const animate = () => {
      count += 0.02;

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      particles.rotation.x = mouseY * 0.5;
      particles.rotation.y = mouseX * 0.5;

      material.uniforms.time.value = count;
      material.uniforms.slideOffset.value = currentSlideIndex;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (mountNode && renderer.domElement) {
        mountNode.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="canvas-container opacity-40 pointer-events-none" />;
}
