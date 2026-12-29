import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Lightweight three.js hero scene: a pole-star lattice.
 * - devicePixelRatio capped at 1.5, modest particle/geometry counts
 * - pauses when offscreen or tab hidden, honours prefers-reduced-motion
 * - on WebGL failure / context loss the canvas hides itself and the
 *   CSS gradient behind it carries the hero (text is never dependent on WebGL)
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      setFailed(true);
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const group = new THREE.Group();
    scene.add(group);

    // Constellation points on a flattened spherical shell
    const COUNT = 420;
    const positions = new Float32Array(COUNT * 3);
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < COUNT; i += 1) {
      const radius = 3.1 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const v = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.72,
        radius * Math.sin(phi) * Math.sin(theta) * 0.55,
      );
      points.push(v);
      positions.set([v.x, v.y, v.z], i * 3);
    }
    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x9fd8ff,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    group.add(new THREE.Points(pointsGeometry, pointsMaterial));

    // Sparse lattice lines between near neighbours (capped)
    const linePositions: number[] = [];
    const MAX_SEGMENTS = 260;
    for (let i = 0; i < COUNT && linePositions.length / 6 < MAX_SEGMENTS; i += 1) {
      for (let j = i + 1; j < COUNT && linePositions.length / 6 < MAX_SEGMENTS; j += 1) {
        if (points[i].distanceTo(points[j]) < 1.15) {
          linePositions.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.16 });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    // Central engineered core: wireframe icosahedron + two orbit rings
    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.5 });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const innerGeometry = new THREE.IcosahedronGeometry(0.72, 0);
    const innerMaterial = new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.75 });
    const inner = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(inner);

    const ringGeometry = new THREE.TorusGeometry(2.15, 0.008, 8, 128);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.45 });
    const ringA = new THREE.Mesh(ringGeometry, ringMaterial);
    ringA.rotation.x = Math.PI / 2.6;
    group.add(ringA);
    const ringB = new THREE.Mesh(ringGeometry, ringMaterial);
    ringB.rotation.x = Math.PI / 1.8;
    ringB.rotation.y = Math.PI / 5;
    ringB.scale.setScalar(1.18);
    group.add(ringB);

    // The pole star: one bright point above the lattice
    const starGeometry = new THREE.SphereGeometry(0.07, 16, 16);
    const starMaterial = new THREE.MeshBasicMaterial({ color: 0xfff7d6 });
    const star = new THREE.Mesh(starGeometry, starMaterial);
    star.position.set(0, 3.15, 0);
    group.add(star);

    group.position.x = 1.9;

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 0.55;
      targetY = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };
    if (!reducedMotion) window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the lattice clear of the headline on narrow screens
      group.position.x = width < 768 ? 0 : 1.9;
      group.position.y = width < 768 ? 1.15 : 0;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let raf = 0;
    let running = false;
    let visible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.055 + targetX;
      group.rotation.x = Math.sin(t * 0.18) * 0.06 + targetY;
      core.rotation.y = t * 0.16;
      core.rotation.x = t * 0.07;
      inner.rotation.y = -t * 0.24;
      ringA.rotation.z = t * 0.08;
      ringB.rotation.z = -t * 0.05;
      const pulse = 1 + Math.sin(t * 2.1) * 0.22;
      star.scale.setScalar(pulse);
      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!running) return;
      renderFrame();
      raf = window.requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      clock.start();
      raf = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    if (reducedMotion) {
      renderFrame(); // one static frame, no animation
    } else {
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible && !document.hidden) start();
          else stop();
        },
        { threshold: 0.02 },
      );
      intersectionObserver.observe(mount);
      const onVisibility = () => {
        if (document.hidden) stop();
        else if (visible) start();
      };
      document.addEventListener('visibilitychange', onVisibility);
      start();

      return () => {
        stop();
        intersectionObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('pointermove', onPointerMove);
        resizeObserver.disconnect();
        canvas.removeEventListener('webglcontextlost', onContextLost);
        pointsGeometry.dispose();
        pointsMaterial.dispose();
        lineGeometry.dispose();
        lineMaterial.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        innerGeometry.dispose();
        innerMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        starGeometry.dispose();
        starMaterial.dispose();
        renderer.dispose();
        mount.removeChild(canvas);
      };
    }

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, []);

  if (failed) return null;
  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
