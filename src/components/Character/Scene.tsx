import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import loadCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

function disposeCharacter(character: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  const skeletons = new Set<THREE.Skeleton>();
  character.traverse((object) => {
    if (object instanceof THREE.SkinnedMesh) skeletons.add(object.skeleton);
    if (!(object instanceof THREE.Mesh)) return;
    geometries.add(object.geometry);
    const meshMaterials = Array.isArray(object.material) ? object.material : [object.material];
    meshMaterials.forEach((material: THREE.Material) => materials.add(material));
  });
  materials.forEach((material) => {
    Object.values(material).forEach((value) => {
      if (value instanceof THREE.Texture) textures.add(value);
    });
    material.dispose();
  });
  textures.forEach((texture) => texture.dispose());
  geometries.forEach((geometry) => geometry.dispose());
  skeletons.forEach((skeleton) => skeleton.dispose());
}

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const container = canvasDiv.current;
    const hoverDiv = hoverDivRef.current;
    if (!container || !hoverDiv) return;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = container;
      const pixelRatio = window.devicePixelRatio;
      if (renderer.domElement.width !== Math.floor(width * pixelRatio) ||
          renderer.domElement.height !== Math.floor(height * pixelRatio)) {
        renderer.setDrawingBufferSize(width, height, pixelRatio);
      }
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("resize", resize);

    let character: THREE.Object3D | undefined;
    let headBone: THREE.Object3D | undefined;
    let screenLight: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
    let mixer: THREE.AnimationMixer | undefined;
    let removeHover: (() => void) | undefined;
    let clearBlink: (() => void) | undefined;
    let introTimer: number | undefined;
    let disposed = false;
    const light = setLighting(scene);
    const progress = setProgress(setLoading);
    const timelineContext = gsap.context(() => {});

    const setup = async () => {
      if (disposed) return;
      const gltf = await loadCharacter(() => disposed);
      if (!gltf) return;
      if (disposed) {
        disposeCharacter(gltf.scene);
        return;
      }
      character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);
      if (disposed) return;
      timelineContext.add(() => {
        const clearIntensity = setCharTimeline(gltf.scene, camera);
        setAllTimeline();
        return clearIntensity;
      });
      const animations = setAnimations(gltf);
      removeHover = animations.hover(gltf, hoverDiv);
      mixer = animations.mixer;
      scene.add(character);
      headBone = character.getObjectByName("spine006");
      screenLight = character.getObjectByName("screenlight") as typeof screenLight;
      ScrollTrigger.refresh();
      await progress.loaded();
      if (disposed) return;
      introTimer = window.setTimeout(() => {
        timelineContext.add(light.turnOnLights);
        clearBlink = animations.startIntro();
      }, 2500);
    };
    queueMicrotask(() => {
      setup().catch((error) => {
        if (disposed) return;
        console.error("Error loading GLTF model:", error);
        progress.clear();
      });
    });

    const mouse = { x: 0, y: 0 };
    const interpolation = { x: 0.1, y: 0.2 };
    const setMouse = (x: number, y: number) => Object.assign(mouse, { x, y });
    const onMouseMove = (event: MouseEvent) => handleMouseMove(event, setMouse);
    const landingDiv = document.getElementById("landingDiv");
    let touchTimer: number | undefined;
    let cancelTouchReset: (() => void) | undefined;
    let trackTouch = false;
    const onTouchStart = () => {
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => { trackTouch = true; }, 200);
    };
    const onTouchMove = (event: TouchEvent) => {
      if (trackTouch) handleTouchMove(event, setMouse);
    };
    const onTouchEnd = () => {
      window.clearTimeout(touchTimer);
      trackTouch = false;
      cancelTouchReset?.();
      cancelTouchReset = handleTouchEnd((x, y, interpolationX, interpolationY) => {
        setMouse(x, y);
        Object.assign(interpolation, { x: interpolationX, y: interpolationY });
      });
    };
    document.addEventListener("mousemove", onMouseMove, { passive: true });
    landingDiv?.addEventListener("touchstart", onTouchStart, { passive: true });
    landingDiv?.addEventListener("touchmove", onTouchMove, { passive: true });
    landingDiv?.addEventListener("touchend", onTouchEnd);
    landingDiv?.addEventListener("touchcancel", onTouchEnd);

    let frame = 0;
    let visible = false;
    let previousTime: number | undefined;
    const animate = (now: number) => {
      if (headBone) {
        handleHeadRotation(headBone, mouse.x, mouse.y, interpolation.x, interpolation.y, THREE.MathUtils.lerp);
      }
      if (screenLight) light.setPointLight(screenLight);
      mixer?.update(previousTime === undefined ? 0 : (now - previousTime) / 1000);
      previousTime = now;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    const updatePlayback = () => {
      if (visible && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = undefined;
      }
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.001;
      updatePlayback();
    }, { threshold: 0.001 });
    visibilityObserver.observe(container);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", updatePlayback);
      document.removeEventListener("mousemove", onMouseMove);
      landingDiv?.removeEventListener("touchstart", onTouchStart);
      landingDiv?.removeEventListener("touchmove", onTouchMove);
      landingDiv?.removeEventListener("touchend", onTouchEnd);
      landingDiv?.removeEventListener("touchcancel", onTouchEnd);
      window.clearTimeout(touchTimer);
      window.clearTimeout(introTimer);
      cancelTouchReset?.();
      clearBlink?.();
      removeHover?.();
      progress.stop();
      timelineContext.revert();
      mixer?.stopAllAction();
      if (character) disposeCharacter(character);
      light.dispose();
      scene.clear();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};

export default Scene;
