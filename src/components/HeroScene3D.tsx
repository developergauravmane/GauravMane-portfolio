import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SCENE_MOODS, type SceneMoodKey } from '../data/portfolio';
import { detectSoftwareWebGL, scheduleAfterSoftwareDraw } from '../lib/webgl';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface HeroScene3DProps {
  mood: SceneMoodKey;
  isReady?: boolean;
}

const _targetPrimary = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _targetEmissive = new THREE.Color();

export function HeroScene3D({ mood, isReady = true }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<SceneMoodKey>(mood);
  const readyRef = useRef<boolean>(isReady);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    readyRef.current = isReady;
  }, [isReady]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl && !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

    const getSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    });

    const initial = getSize();
    renderer.setSize(initial.width, initial.height);
    renderer.domElement.className = 'block w-full h-full';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, initial.width / initial.height, 0.1, 100);
    camera.position.set(0, 0, reducedMotion ? 7.2 : 11.8);

    const initialMood = SCENE_MOODS.find((m) => m.id === moodRef.current) ?? SCENE_MOODS[0];

    const hemiLight = new THREE.HemisphereLight(initialMood.primaryHex, 0x10192a, 0.9);
    scene.add(hemiLight);

    const primaryLight = new THREE.PointLight(initialMood.primaryHex, 24, 28, 1.6);
    primaryLight.position.set(4, 3, 5);
    scene.add(primaryLight);

    const secondaryLight = new THREE.PointLight(initialMood.secondaryHex, 22, 28, 1.6);
    secondaryLight.position.set(-4, -3, 4);
    scene.add(secondaryLight);

    const rimLight = new THREE.DirectionalLight(0xfff0d8, 0.9);
    rimLight.position.set(-3, 5, -4);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Primary chrome sculpture
    const knotGeo = new THREE.TorusKnotGeometry(
      1.05,
      0.28,
      isMobile ? 72 : 128,
      isMobile ? 14 : 24,
    );
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c2b45,
      emissive: initialMood.emissiveHex,
      emissiveIntensity: 0.55,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const sculpture = new THREE.Mesh(knotGeo, chromeMat);
    group.add(sculpture);

    // Secondary accent core
    const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: initialMood.primaryHex,
      emissive: initialMood.emissiveHex,
      emissiveIntensity: 0.85,
      metalness: 0.35,
      roughness: 0.42,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Outer architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: initialMood.primaryHex,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    // Primary orbital ring
    const ringGeo = new THREE.TorusGeometry(2.55, 0.015, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: initialMood.secondaryHex,
      transparent: true,
      opacity: 0.38,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    ring.rotation.y = Math.PI / 6;
    group.add(ring);

    // Secondary tilted accent ring
    const ring2Geo = new THREE.TorusGeometry(2.85, 0.01, 10, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: initialMood.primaryHex,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    // Orbiting miniature nodes via InstancedMesh
    const nodeCount = 24;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: initialMood.primaryHex,
      metalness: 0.65,
      roughness: 0.25,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.55 + (i % 2 === 0 ? 0 : 0.3);
      dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 3) * 0.45,
        Math.sin(angle) * radius,
      );
      const s = 0.8 + (i % 3) * 0.15;
      dummy.scale.set(s, s, s);
      dummy.rotation.set(angle, angle * 0.5, 0);
      dummy.updateMatrix();
      nodeInstances.setMatrixAt(i, dummy.matrix);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    group.add(nodeInstances);

    // Ambient starfield particles
    const particleCount = isMobile ? 60 : 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 14;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: initialMood.primaryHex,
      size: 0.045,
      transparent: true,
      opacity: 0.52,
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.7;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.65;
    };

    const handleScroll = () => {
      const heroHeight = Math.max(container.clientHeight || window.innerHeight, 1);
      scrollProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
    };

    if (!reducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    const handleResize = () => {
      const size = getSize();
      if (!size.width || !size.height) return;
      camera.aspect = size.width / size.height;
      camera.updateProjectionMatrix();
      renderer.setSize(size.width, size.height);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const timerIds: number[] = [];
    let active = true;
    let pageVisible = !document.hidden;
    const clock = new THREE.Clock();

    const registerTimer = (id: number) => {
      timerIds.push(id);
    };

    const tick = () => {
      if (!active || !pageVisible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Smoothly lerp scene accent colors toward selected mood
      const m = SCENE_MOODS.find((item) => item.id === moodRef.current) ?? SCENE_MOODS[0];
      _targetPrimary.setHex(m.primaryHex);
      _targetSecondary.setHex(m.secondaryHex);
      _targetEmissive.setHex(m.emissiveHex);

      const lerpAlpha = 1 - Math.exp(-4.5 * dt);
      hemiLight.color.lerp(_targetPrimary, lerpAlpha);
      primaryLight.color.lerp(_targetPrimary, lerpAlpha);
      secondaryLight.color.lerp(_targetSecondary, lerpAlpha);
      chromeMat.emissive.lerp(_targetEmissive, lerpAlpha);
      coreMat.color.lerp(_targetPrimary, lerpAlpha);
      coreMat.emissive.lerp(_targetEmissive, lerpAlpha);
      cageMat.color.lerp(_targetPrimary, lerpAlpha);
      ringMat.color.lerp(_targetSecondary, lerpAlpha);
      ring2Mat.color.lerp(_targetPrimary, lerpAlpha);
      nodeMat.color.lerp(_targetPrimary, lerpAlpha);
      partMat.color.lerp(_targetPrimary, lerpAlpha);

      primaryLight.position.x = Math.cos(t * 0.45) * 4.5;
      primaryLight.position.y = Math.sin(t * 0.35) * 3.0 + 1.0;
      secondaryLight.position.x = -Math.cos(t * 0.4) * 4.5;
      secondaryLight.position.y = -Math.sin(t * 0.3) * 2.5 - 0.5;

      sculpture.rotation.y += dt * 0.28;
      sculpture.rotation.x += dt * 0.14;
      coreMesh.rotation.y -= dt * 0.55;
      coreMesh.rotation.x += dt * 0.3;
      cage.rotation.y -= dt * 0.12;
      ring.rotation.z += dt * 0.16;
      ring2.rotation.y -= dt * 0.11;
      nodeInstances.rotation.y += dt * 0.09;
      particles.rotation.y += dt * 0.045;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, mouseX, 3.5, dt);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, mouseY, 3.5, dt);

      const targetZ = readyRef.current ? 7.2 + scrollProgress * 2.0 : 11.8;
      const targetY = readyRef.current ? -scrollProgress * 0.6 : 0.35;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, dt);

      renderer.render(scene, camera);

      if (!reducedMotion) {
        if (isSoftwareGl) {
          scheduleAfterSoftwareDraw(renderer.getContext(), tick, registerTimer, 80);
        } else {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible && active && !reducedMotion) {
        clock.getDelta();
        tick();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    renderer.render(scene, camera);
    if (!reducedMotion) {
      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer.getContext(), tick, registerTimer, 80);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    return () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
      for (const id of timerIds) clearTimeout(id);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      knotGeo.dispose();
      chromeMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      partGeo.dispose();
      partMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
