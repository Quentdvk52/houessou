import React, { useEffect, useRef, useState } from 'react';

export function AmbientBackdrop() {
  const containerRef = useRef(null);
  const [useCssFallback, setUseCssFallback] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setUseCssFallback(true);
      return;
    }

    let animationFrameId = null;
    let renderer = null;
    let geometry = null;
    let material = null;
    let disposed = false;

    async function initThree() {
      const container = containerRef.current;
      if (!container) return;

      try {
        const THREE = await import('three');
        if (disposed || !containerRef.current) return;

        const width = window.innerWidth;
        const height = window.innerHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
        camera.position.z = 22;

        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Soft circular golden particle texture
        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 64;
        spriteCanvas.height = 64;
        const ctx = spriteCanvas.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(243, 220, 140, 1)');
        grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.55)');
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);

        const texture = new THREE.CanvasTexture(spriteCanvas);

        const particleCount = width < 640 ? 65 : 120;
        const positions = new Float32Array(particleCount * 3);
        const speeds = new Float32Array(particleCount);
        const phases = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 38;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
          speeds[i] = 0.004 + Math.random() * 0.008;
          phases[i] = Math.random() * Math.PI * 2;
        }

        geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        material = new THREE.PointsMaterial({
          size: width < 640 ? 0.55 : 0.65,
          map: texture,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        let targetX = 0;
        let targetY = 0;

        const handlePointerMove = (event) => {
          const nx = (event.clientX / window.innerWidth) * 2 - 1;
          const ny = -(event.clientY / window.innerHeight) * 2 + 1;
          targetX = nx * 0.85;
          targetY = ny * 0.55;
        };

        const handleResize = () => {
          if (!renderer) return;
          const w = window.innerWidth;
          const h = window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });

        let elapsed = 0;
        const animate = () => {
          if (disposed) return;
          animationFrameId = window.requestAnimationFrame(animate);
          elapsed += 0.01;

          const posAttr = geometry.attributes.position;
          const arr = posAttr.array;

          for (let i = 0; i < particleCount; i++) {
            arr[i * 3 + 1] += speeds[i];
            arr[i * 3] += Math.sin(elapsed + phases[i]) * 0.0025;
            if (arr[i * 3 + 1] > 14.5) {
              arr[i * 3 + 1] = -14.5;
            }
          }
          posAttr.needsUpdate = true;

          camera.position.x += (targetX - camera.position.x) * 0.025;
          camera.position.y += (targetY - camera.position.y) * 0.025;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };

        animate();

        return () => {
          window.removeEventListener('pointermove', handlePointerMove);
          window.removeEventListener('resize', handleResize);
          texture.dispose();
        };
      } catch {
        if (!disposed) {
          setUseCssFallback(true);
        }
      }
    }

    let cleanupListeners = null;
    initThree().then((cleanup) => {
      cleanupListeners = cleanup || null;
    });

    return () => {
      disposed = true;
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      if (cleanupListeners) cleanupListeners();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-backdrop__radial" />
      {!useCssFallback ? (
        <div ref={containerRef} className="ambient-backdrop__canvas" />
      ) : (
        <div className="ambient-backdrop__css-particles" />
      )}
    </div>
  );
}
