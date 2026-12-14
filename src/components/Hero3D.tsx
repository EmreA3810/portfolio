import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Hero3DProps {
  className?: string;
  modelUrl?: string;
}

/**
 * Helper that loads the character image and removes the dark studio background
 * via edge flood-fill so only the character silhouette is visible.
 */
function createCharacterCutoutCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const cvs = document.createElement('canvas');
  const w = 1024;
  const h = Math.round((w / img.naturalWidth) * img.naturalHeight);
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  if (!ctx) return cvs;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const totalPixels = w * h;
  const isBg = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let qHead = 0;
  let qTail = 0;

  const getLum = (idx: number) => {
    const p = idx * 4;
    return data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
  };

  // Seed flood-fill from outer border pixels
  for (let x = 0; x < w; x++) {
    const topIdx = x;
    if (getLum(topIdx) < 28) {
      isBg[topIdx] = 1;
      queue[qTail++] = topIdx;
    }
  }
  for (let y = 1; y < h; y++) {
    const leftIdx = y * w;
    const rightIdx = y * w + (w - 1);
    if (getLum(leftIdx) < 28) {
      isBg[leftIdx] = 1;
      queue[qTail++] = leftIdx;
    }
    if (getLum(rightIdx) < 28) {
      isBg[rightIdx] = 1;
      queue[qTail++] = rightIdx;
    }
  }

  // BFS flood-fill through contiguous dark background pixels
  while (qHead < qTail) {
    const curr = queue[qHead++];
    const cx = curr % w;
    const cy = (curr - cx) / w;

    const neighbors = [
      cy > 0 ? curr - w : -1,
      cy < h - 1 ? curr + w : -1,
      cx > 0 ? curr - 1 : -1,
      cx < w - 1 ? curr + 1 : -1,
    ];

    for (let n = 0; n < 4; n++) {
      const nIdx = neighbors[n];
      if (nIdx !== -1 && !isBg[nIdx]) {
        if (getLum(nIdx) < 24) {
          isBg[nIdx] = 1;
          queue[qTail++] = nIdx;
        }
      }
    }
  }

  // Apply alpha mask and subtle exposure darkening (0.82x) for natural skin tone
  for (let i = 0; i < totalPixels; i++) {
    const pIdx = i * 4;
    const y = Math.floor(i / w);

    if (isBg[i]) {
      data[pIdx + 3] = 0;
    } else {
      const lum = getLum(i);
      let a = 255;
      if (lum < 36) {
        a = Math.min(255, Math.max(0, Math.round(((lum - 14) / 22) * 255)));
      }
      if (y > h * 0.88) {
        const bottomFactor = Math.max(0, (h - y) / (h * 0.12));
        a = Math.min(a, Math.round(bottomFactor * 255));
      }
      data[pIdx + 3] = a;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return cvs;
}

export const Hero3D: React.FC<Hero3DProps> = ({ className = '', modelUrl }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      // Create WebGLRenderer safely without calling loseContext() which can cause browser context blocking
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
        });
      } catch {
        // WebGL is blocked or unavailable in this browser tab; activate 2D/3D-perspective fallback
        setUseFallback(true);
        return;
      }
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setUseFallback(true);
      return;
    }

    // Check if running on software renderer without losing context
    const isSoftwareGl = (() => {
      try {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 620;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.06, 4.3);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.80;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const domElement = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };
    domElement.addEventListener('webglcontextlost', handleContextLost, false);

    container.appendChild(domElement);

    // Studio Environment Reflections
    let envTexture: THREE.Texture | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();
    } catch {
      // Ignore environment map errors on restricted GPUs
    }

    // Balanced Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xffeedd, 0x14161c, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffedd6, 0.80);
    keyLight.position.set(2.2, 2.8, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa8cce6, 0.35);
    fillLight.position.set(-2.8, 1.2, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.70);
    rimLight.position.set(0, 3.5, -2.5);
    scene.add(rimLight);

    const gltfLoader = new GLTFLoader();

    // Character Bust Hierarchy
    const characterRoot = new THREE.Group();
    scene.add(characterRoot);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.3, 0);
    characterRoot.add(headPivot);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.32, 0);
    headPivot.add(headGroup);

    const planeGeo = new THREE.PlaneGeometry(2.38, 2.72, 32, 32);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const depth = -Math.pow(x / 1.2, 2) * 0.035 - Math.pow(y / 1.4, 2) * 0.02 + 0.02;
      pos.setZ(i, depth);
    }
    planeGeo.computeVertexNormals();

    const faceMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xd2d2d2),
      roughness: 0.82,
      metalness: 0.0,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true,
    });

    const faceMesh = new THREE.Mesh(planeGeo, faceMaterial);
    faceMesh.position.set(0, 0.05, 0.05);
    faceMesh.castShadow = !isSoftwareGl;
    headGroup.add(faceMesh);

    let cutoutCanvasTexture: THREE.CanvasTexture | null = null;
    let isDisposed = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/aistudio/Gemini_Generated_Image_t94b73t94b73t94b_7319fffe.jpg';

    img.onload = () => {
      if (isDisposed || !renderer) return;
      const cvs = createCharacterCutoutCanvas(img);

      cutoutCanvasTexture = new THREE.CanvasTexture(cvs);
      cutoutCanvasTexture.colorSpace = THREE.SRGBColorSpace;
      cutoutCanvasTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      cutoutCanvasTexture.repeat.set(0.704, 1.0);
      cutoutCanvasTexture.offset.set(0.148, 0.0);

      faceMaterial.map = cutoutCanvasTexture;
      faceMaterial.needsUpdate = true;
    };

    if (modelUrl) {
      gltfLoader.load(modelUrl, (gltf) => {
        if (!isDisposed) {
          headGroup.add(gltf.scene);
        }
      });
    }

    characterRoot.position.set(0, -0.05, 0);

    const mouseNorm = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0, z: 0 };

    const handlePointerMove = (e: PointerEvent | MouseEvent) => {
      mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      if (isDisposed || !renderer) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const time = clock.getElapsedTime();

      const dampFactor = 1 - Math.exp(-4.5 * delta);
      const idleYaw = Math.sin(time * 1.2) * 0.015;
      const idlePitch = Math.cos(time * 0.9) * 0.01;

      const targetHeadY = mouseNorm.x * 0.065 + idleYaw;
      const targetHeadX = -mouseNorm.y * 0.04 + idlePitch;
      const targetHeadZ = -mouseNorm.x * 0.012;

      currentRot.y += (targetHeadY - currentRot.y) * dampFactor;
      currentRot.x += (targetHeadX - currentRot.x) * dampFactor;
      currentRot.z += (targetHeadZ - currentRot.z) * dampFactor;

      headPivot.rotation.set(currentRot.x, currentRot.y, currentRot.z);

      const idleBob = Math.sin(time * 1.8) * 0.015;
      characterRoot.position.y = -0.05 + idleBob;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });

      if (envTexture) envTexture.dispose();
      if (cutoutCanvasTexture) cutoutCanvasTexture.dispose();

      renderer?.dispose();
      if (container && domElement.parentNode === container) {
        container.removeChild(domElement);
      }
    };
  }, [modelUrl, useFallback]);

  // Resilient 2D Canvas + 3D CSS Perspective Fallback if WebGL context is blocked by the browser
  useEffect(() => {
    if (!useFallback) return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;

    let isCancelled = false;
    let frameId = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/aistudio/Gemini_Generated_Image_t94b73t94b73t94b_7319fffe.jpg';

    img.onload = () => {
      if (isCancelled || !canvas) return;
      const cutout = createCharacterCutoutCanvas(img);
      const cropX = Math.round(cutout.width * 0.148);
      const cropW = Math.round(cutout.width * 0.704);
      canvas.width = cropW;
      canvas.height = cutout.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.filter = 'brightness(0.84) contrast(1.04)';
        ctx.drawImage(
          cutout,
          cropX,
          0,
          cropW,
          cutout.height,
          0,
          0,
          cropW,
          cutout.height
        );
      }
    };

    const mouseNorm = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0, z: 0 };

    const handlePointerMove = (e: PointerEvent | MouseEvent) => {
      mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const startTime = performance.now();
    const animateFallback = (now: number) => {
      if (isCancelled || !canvas) return;
      const time = (now - startTime) * 0.001;

      const idleYaw = Math.sin(time * 1.2) * 0.85;
      const idlePitch = Math.cos(time * 0.9) * 0.55;
      const idleBob = Math.sin(time * 1.8) * 4.5;

      const targetY = mouseNorm.x * 4.2 + idleYaw;
      const targetX = mouseNorm.y * 2.6 + idlePitch;
      const targetZ = -mouseNorm.x * 0.7;

      currentRot.y += (targetY - currentRot.y) * 0.08;
      currentRot.x += (targetX - currentRot.x) * 0.08;
      currentRot.z += (targetZ - currentRot.z) * 0.08;

      canvas.style.transform = `perspective(900px) translate3d(0, ${idleBob.toFixed(
        2
      )}px, 0) rotateX(${currentRot.x.toFixed(2)}deg) rotateY(${currentRot.y.toFixed(
        2
      )}deg) rotateZ(${currentRot.z.toFixed(2)}deg)`;

      frameId = requestAnimationFrame(animateFallback);
    };

    frameId = requestAnimationFrame(animateFallback);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [useFallback]);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full select-none cursor-pointer flex items-center justify-center ${className}`}
      data-cursor="pointer"
      data-magnetic="true"
    >
      {useFallback && (
        <canvas
          ref={fallbackCanvasRef}
          className="w-full h-full object-contain pointer-events-none will-change-transform"
        />
      )}
    </div>
  );
};
