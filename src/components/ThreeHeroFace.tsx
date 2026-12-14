import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ThreeHeroFaceProps {
  className?: string;
}

export const ThreeHeroFace: React.FC<ThreeHeroFaceProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL per Three.js guidelines
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 560;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.08, 3.8);

    // WebGL Renderer with alpha transparency
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Studio Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio 3-Point Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xfff8f2, 0x141822, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2e6, 2.2);
    keyLight.position.set(2.5, 3.2, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb2d2ea, 1.0);
    fillLight.position.set(-3.0, 1.5, 2.2);
    scene.add(fillLight);

    // Crisp rim lighting for silhouette definition
    const rimLight = new THREE.DirectionalLight(0xffffff, 2.5);
    rimLight.position.set(0, 3.5, -2.5);
    scene.add(rimLight);

    // =========================================================================
    // LOAD PHOTO TEXTURE WITH SEAMLESS VIGNETTE / ALPHA EDGE
    // =========================================================================
    const textureLoader = new THREE.TextureLoader();
    const photoTexture = textureLoader.load('/assets/aistudio/Gemini_Generated_Image_t94b73t94b73t94b_7319fffe.jpg');
    photoTexture.colorSpace = THREE.SRGBColorSpace;
    photoTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    // Crop the empty black side margins of the 1.244 landscape image to preserve exact 1:1 facial proportions
    photoTexture.repeat.set(0.704, 1.0);
    photoTexture.offset.set(0.148, 0.0);

    // Procedural Alpha Mask: Soft oval vignette fade that seamlessly merges into #0C0C0C
    const createVignetteAlphaTexture = () => {
      const size = 512;
      const cvs = document.createElement('canvas');
      cvs.width = size;
      cvs.height = size;
      const ctx = cvs.getContext('2d');
      if (!ctx) return null;

      // Radial gradient centered on face
      const grad = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.30, size * 0.5, size * 0.46, size * 0.495);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.74, 'rgba(255, 255, 255, 0.98)');
      grad.addColorStop(0.90, 'rgba(255, 255, 255, 0.45)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      const tex = new THREE.CanvasTexture(cvs);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    };

    const vignetteAlpha = createVignetteAlphaTexture();

    // Curved front face material (subtle convex curve for real specular response)
    const characterMaterial = new THREE.MeshStandardMaterial({
      map: photoTexture,
      alphaMap: vignetteAlpha,
      transparent: true,
      roughness: 0.42,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });

    // Dark rear casing material for the 3D medallion / coin bust
    const rearMat = new THREE.MeshStandardMaterial({
      color: 0x101216,
      roughness: 0.45,
      metalness: 0.7,
      transparent: true,
      opacity: 0.85,
    });

    // 3D Model Hierarchy
    const characterRoot = new THREE.Group();
    scene.add(characterRoot);

    // Head Pivot Group for dynamic turn and tilt
    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.4, 0);
    characterRoot.add(headPivot);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.42, 0);
    headPivot.add(headGroup);

    // Curved Portrait Relief Mesh (Subtle facial convex dome)
    const planeGeo = new THREE.PlaneGeometry(2.35, 2.7, 48, 48);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Subtle convex facial curve so studio lights glance across the nose & cheeks
      const depth = -Math.pow(x / 1.15, 2) * 0.16 - Math.pow(y / 1.35, 2) * 0.08 + 0.08;
      pos.setZ(i, depth);
    }
    planeGeo.computeVertexNormals();

    const facePlate = new THREE.Mesh(planeGeo, characterMaterial);
    facePlate.position.set(0, 0.05, 0.05);
    facePlate.castShadow = !isSoftwareGl;
    headGroup.add(facePlate);

    // Back Solid Curved Shell (matching convex relief)
    const backGeo = new THREE.PlaneGeometry(2.32, 2.68, 24, 24);
    const backPos = backGeo.attributes.position;
    for (let i = 0; i < backPos.count; i++) {
      const x = backPos.getX(i);
      const y = backPos.getY(i);
      const depth = -Math.pow(x / 1.15, 2) * 0.16 - Math.pow(y / 1.35, 2) * 0.08 + 0.02;
      backPos.setZ(i, depth);
    }
    backGeo.computeVertexNormals();

    const backMesh = new THREE.Mesh(backGeo, rearMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.set(0, 0.05, -0.04);
    headGroup.add(backMesh);

    // Soft Radial Contact Shadow underneath
    const shadowGeo = new THREE.PlaneGeometry(2.8, 2.8);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 10, 64, 64, 60);
      grad.addColorStop(0, 'rgba(0,0,0,0.85)');
      grad.addColorStop(0.5, 'rgba(0,0,0,0.3)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.75;
    scene.add(contactShadow);

    characterRoot.position.set(0, -0.05, 0);

    // =========================================================================
    // POINTER TRACKING & DYNAMIC HEAD TURN / GAZE
    // =========================================================================
    const mouseNorm = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent | MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseNorm.x = nx;
      mouseNorm.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // =========================================================================
    // RENDER LOOP
    // =========================================================================
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const render = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const time = clock.getElapsedTime();

      // Exponential damping for silky smooth motion (k = 6.0)
      const dampFactor = 1 - Math.exp(-6.0 * delta);

      // Subtle organic breathing micro-movements
      const idleYaw = Math.sin(time * 1.2) * 0.035;
      const idlePitch = Math.cos(time * 0.9) * 0.02;

      // Target head angles (yaw and pitch)
      const targetHeadY = mouseNorm.x * 0.36 + idleYaw; // Yaw left/right
      const targetHeadX = -mouseNorm.y * 0.20 + idlePitch; // Pitch up/down

      currentRot.y += (targetHeadY - currentRot.y) * dampFactor;
      currentRot.x += (targetHeadX - currentRot.x) * dampFactor;

      // Apply rotation to head pivot
      headPivot.rotation.y = currentRot.y;
      headPivot.rotation.x = currentRot.x;
      headPivot.rotation.z = -currentRot.y * 0.08; // Subtle natural lateral tilt

      // Gentle organic idle breathing & micro-bobbing
      const idleBob = Math.sin(time * 1.8) * 0.02;
      characterRoot.position.y = -0.05 + idleBob;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(render);
      } else {
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    // =========================================================================
    // CLEANUP & RESOURCE DISPOSAL
    // =========================================================================
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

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

      if (scene.environment) {
        scene.environment.dispose();
      }
      photoTexture.dispose();
      if (vignetteAlpha) vignetteAlpha.dispose();

      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full select-none cursor-pointer flex items-center justify-center ${className}`}
      data-cursor="pointer"
      data-magnetic="true"
    />
  );
};
