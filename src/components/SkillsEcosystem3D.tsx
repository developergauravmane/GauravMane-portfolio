import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SCENE_MOODS, type SceneMoodKey } from '../data/portfolio';
import { detectSoftwareWebGL, scheduleAfterSoftwareDraw } from '../lib/webgl';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SkillsEcosystem3DProps {
  pulseRef: MutableRefObject<number>;
  stageRef: MutableRefObject<HTMLDivElement | null>;
  resetSignalRef: MutableRefObject<number>;
  mood: SceneMoodKey;
}

const _targetPrimary = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _targetEmissive = new THREE.Color();

export function SkillsEcosystem3D({
  pulseRef,
  stageRef,
  resetSignalRef,
  mood,
}: SkillsEcosystem3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<SceneMoodKey>(mood);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const container = mountRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    let disposed = false;
    let cleanupScene: (() => void) | null = null;

    const initScene = () => {
      if (disposed) return;
      const isSoftwareGl = detectSoftwareWebGL();

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

      const getSize = () => ({
        width: container.clientWidth || stage.clientWidth || 800,
        height: container.clientHeight || stage.clientHeight || 420,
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

      const camera = new THREE.PerspectiveCamera(45, initial.width / initial.height, 0.1, 60);
      camera.position.z = 6.2;

      const initialMood = SCENE_MOODS.find((m) => m.id === moodRef.current) ?? SCENE_MOODS[0];

      const hemiLight = new THREE.HemisphereLight(initialMood.primaryHex, 0x10192a, 0.85);
      scene.add(hemiLight);
      const primaryPoint = new THREE.PointLight(initialMood.primaryHex, 20, 18, 1.5);
      primaryPoint.position.set(3, 2, 4);
      scene.add(primaryPoint);
      const secondaryPoint = new THREE.PointLight(initialMood.secondaryHex, 18, 18, 1.5);
      secondaryPoint.position.set(-3, -2, 3);
      scene.add(secondaryPoint);

      const group = new THREE.Group();
      scene.add(group);

      // Central metallic core + wireframe cage
      const coreGeo = new THREE.IcosahedronGeometry(0.72, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x16243d,
        metalness: 0.9,
        roughness: 0.18,
        emissive: initialMood.emissiveHex,
        emissiveIntensity: 0.72,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      const coreWireGeo = new THREE.IcosahedronGeometry(0.95, 0);
      const coreWireMat = new THREE.MeshBasicMaterial({
        color: initialMood.primaryHex,
        wireframe: true,
        transparent: true,
        opacity: 0.36,
      });
      const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
      group.add(coreWire);

      // 3 tilted orbital rings
      const orbitGeo1 = new THREE.TorusGeometry(2.15, 0.013, 12, 84);
      const orbitMat1 = new THREE.MeshBasicMaterial({
        color: initialMood.primaryHex,
        transparent: true,
        opacity: 0.32,
      });
      const orbit1 = new THREE.Mesh(orbitGeo1, orbitMat1);
      orbit1.rotation.x = Math.PI / 2.3;
      group.add(orbit1);

      const orbitMat2 = new THREE.MeshBasicMaterial({
        color: initialMood.secondaryHex,
        transparent: true,
        opacity: 0.26,
      });
      const orbit2 = new THREE.Mesh(orbitGeo1, orbitMat2);
      orbit2.rotation.x = -Math.PI / 2.5;
      orbit2.rotation.y = Math.PI / 3.5;
      group.add(orbit2);

      const orbitGeo3 = new THREE.TorusGeometry(2.85, 0.009, 10, 96);
      const orbitMat3 = new THREE.MeshBasicMaterial({
        color: initialMood.primaryHex,
        transparent: true,
        opacity: 0.2,
      });
      const orbit3 = new THREE.Mesh(orbitGeo3, orbitMat3);
      orbit3.rotation.x = Math.PI / 3.1;
      orbit3.rotation.z = Math.PI / 6;
      group.add(orbit3);

      // 8 orbiting octahedron nodes + neural constellation lines
      const nodeGeo = new THREE.OctahedronGeometry(0.16, 0);
      const nodeMatPrimary = new THREE.MeshBasicMaterial({
        color: initialMood.primaryHex,
        wireframe: true,
      });
      const nodeMatSecondary = new THREE.MeshBasicMaterial({
        color: initialMood.secondaryHex,
        wireframe: true,
      });
      const nodes: THREE.Mesh[] = [];
      const linePositions: number[] = [];

      for (let i = 0; i < 8; i++) {
        const mesh = new THREE.Mesh(nodeGeo, i % 2 === 0 ? nodeMatPrimary : nodeMatSecondary);
        const angle = (i / 8) * Math.PI * 2;
        const radius = i % 2 === 0 ? 2.15 : 2.75;
        const nx = Math.cos(angle) * radius;
        const ny = Math.sin(angle * 2) * 0.85;
        const nz = Math.sin(angle) * 1.15;
        mesh.position.set(nx, ny, nz);
        group.add(mesh);
        nodes.push(mesh);
        linePositions.push(0, 0, 0, nx, ny, nz);
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: initialMood.secondaryHex,
        transparent: true,
        opacity: 0.24,
      });
      const constellation = new THREE.LineSegments(lineGeo, lineMat);
      group.add(constellation);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Direct 360° drag-to-rotate with smooth inertia + hover tilt fallback
      let isDragging = false;
      let lastX = 0;
      let lastY = 0;
      let velX = 0;
      let velY = 0;
      let manualRotX = 0;
      let manualRotY = 0;
      let hoverTiltX = 0;
      let hoverTiltY = 0;
      let seenResetSignal = resetSignalRef.current;

      const handlePointerDown = (event: PointerEvent) => {
        const target = event.target as HTMLElement | null;
        // Let clicks on interactive buttons/links inside the stage behave normally
        if (target?.closest('button, a')) return;
        isDragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        velX = 0;
        velY = 0;
        stage.classList.add('cursor-grabbing');
        stage.setPointerCapture?.(event.pointerId);
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (isDragging) {
          const dx = event.clientX - lastX;
          const dy = event.clientY - lastY;
          lastX = event.clientX;
          lastY = event.clientY;
          velY = dx * 0.008;
          velX = dy * 0.008;
          manualRotY += velY;
          manualRotX = THREE.MathUtils.clamp(manualRotX + velX, -Math.PI * 0.45, Math.PI * 0.45);
          return;
        }
        if (reducedMotion) return;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        hoverTiltY = nx * 0.28;
        hoverTiltX = ny * 0.18;
      };

      const handlePointerUp = (event: PointerEvent) => {
        if (!isDragging) return;
        isDragging = false;
        stage.classList.remove('cursor-grabbing');
        if (stage.hasPointerCapture?.(event.pointerId)) {
          stage.releasePointerCapture(event.pointerId);
        }
      };

      const handlePointerLeave = () => {
        hoverTiltX = 0;
        hoverTiltY = 0;
      };

      stage.addEventListener('pointerdown', handlePointerDown);
      stage.addEventListener('pointermove', handlePointerMove);
      stage.addEventListener('pointerup', handlePointerUp);
      stage.addEventListener('pointercancel', handlePointerUp);
      stage.addEventListener('pointerleave', handlePointerLeave);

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
      let running = true;
      let pageVisible = !document.hidden;
      const clock = new THREE.Clock();

      const registerTimer = (id: number) => timerIds.push(id);

      const tick = () => {
        if (!running || !pageVisible) return;
        const dt = Math.min(clock.getDelta(), 0.05);

        if (resetSignalRef.current !== seenResetSignal) {
          seenResetSignal = resetSignalRef.current;
          manualRotX = 0;
          manualRotY = 0;
          velX = 0;
          velY = 0;
        }

        // Smooth mood color transitions
        const m = SCENE_MOODS.find((item) => item.id === moodRef.current) ?? SCENE_MOODS[0];
        _targetPrimary.setHex(m.primaryHex);
        _targetSecondary.setHex(m.secondaryHex);
        _targetEmissive.setHex(m.emissiveHex);

        const lerpAlpha = 1 - Math.exp(-5 * dt);
        hemiLight.color.lerp(_targetPrimary, lerpAlpha);
        primaryPoint.color.lerp(_targetPrimary, lerpAlpha);
        secondaryPoint.color.lerp(_targetSecondary, lerpAlpha);
        coreMat.emissive.lerp(_targetEmissive, lerpAlpha);
        coreWireMat.color.lerp(_targetPrimary, lerpAlpha);
        orbitMat1.color.lerp(_targetPrimary, lerpAlpha);
        orbitMat2.color.lerp(_targetSecondary, lerpAlpha);
        orbitMat3.color.lerp(_targetPrimary, lerpAlpha);
        nodeMatPrimary.color.lerp(_targetPrimary, lerpAlpha);
        nodeMatSecondary.color.lerp(_targetSecondary, lerpAlpha);
        lineMat.color.lerp(_targetSecondary, lerpAlpha);

        // Apply drag inertia or gentle auto-spin
        if (!isDragging) {
          velX *= Math.pow(0.08, dt);
          velY *= Math.pow(0.08, dt);
          manualRotX = THREE.MathUtils.clamp(manualRotX + velX, -Math.PI * 0.45, Math.PI * 0.45);
          manualRotY += velY + dt * (0.2 + pulseRef.current * 4.5);
        }

        pulseRef.current *= Math.pow(0.08, dt);

        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, manualRotY, 8, dt);
        group.rotation.x = THREE.MathUtils.damp(
          group.rotation.x,
          manualRotX + (isDragging ? 0 : hoverTiltX),
          6,
          dt,
        );
        group.rotation.z = THREE.MathUtils.damp(group.rotation.z, hoverTiltY * 0.28, 4, dt);

        coreMesh.rotation.y -= dt * 0.5;
        coreWire.rotation.x += dt * 0.3;
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].rotation.x += dt * 0.9;
          nodes[i].rotation.y += dt * (i % 2 === 0 ? 1.2 : -1.2);
        }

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
        if (pageVisible && running && !reducedMotion) {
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

      cleanupScene = () => {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        for (const id of timerIds) clearTimeout(id);
        stage.removeEventListener('pointerdown', handlePointerDown);
        stage.removeEventListener('pointermove', handlePointerMove);
        stage.removeEventListener('pointerup', handlePointerUp);
        stage.removeEventListener('pointercancel', handlePointerUp);
        stage.removeEventListener('pointerleave', handlePointerLeave);
        stage.classList.remove('cursor-grabbing');
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibility);

        coreGeo.dispose();
        coreMat.dispose();
        coreWireGeo.dispose();
        coreWireMat.dispose();
        orbitGeo1.dispose();
        orbitMat1.dispose();
        orbitMat2.dispose();
        orbitGeo3.dispose();
        orbitMat3.dispose();
        nodeGeo.dispose();
        nodeMatPrimary.dispose();
        nodeMatSecondary.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        envTarget.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              observer.disconnect();
              initScene();
              break;
            }
          }
        },
        { threshold: 0.08 },
      );
      observer.observe(stage);

      return () => {
        disposed = true;
        observer.disconnect();
        cleanupScene?.();
      };
    }

    initScene();
    return () => {
      disposed = true;
      cleanupScene?.();
    };
  }, [pulseRef, stageRef, resetSignalRef, reducedMotion]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
