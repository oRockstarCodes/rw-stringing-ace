// The 3D line drawing from a course page's header in the wiki, without its chapter links.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import wikiScenes from "../../../wiki/components/MelonCourse3D.tsx?raw";
import { reducedMotion } from "@/lib/motion";

type Art = {
  ink: number[];
  rose: number[];
  paths: number[][][];
  dots: { path: number; speed: number; phase: number }[];
  size: number;
  reach: number;
  tilt?: number;
  yaw?: number;
  sway: number;
};
type Build = (n: number, rnd: () => number) => Art;

// The wiki inlines its scenes as one script string, so the shape builders are lifted out of it.
// shortcut: depends on the two markers below; move the builders to a shared file if the wiki's
// script is reorganised.
const source = wikiScenes.slice(wikiScenes.indexOf("// Seeded random numbers"), wikiScenes.indexOf("function mcScene("));
const wiki = new Function(source + "return { mcRng, mcClass, mcChip, mcCoil, mcBohr, mcPoly }")() as {
  mcRng: (seed: number) => () => number;
  mcClass: Build;
  mcChip: Build;
  mcCoil: Build;
  mcBohr: Build;
  mcPoly: (three: typeof THREE, n: number, rnd: () => number) => Art;
};

const BUILDERS: Record<string, Build> = {
  "COE 318": wiki.mcClass,
  "COE 328": wiki.mcChip,
  "ELE 302": wiki.mcCoil,
  "PCS 224": wiki.mcBohr,
};

const CourseScene = ({ code, chapters }: { code: string; chapters: number }) => {
  const host = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the box keeps its title
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(renderer.domElement);

    const css = getComputedStyle(el);
    const colour = (name: string) => new THREE.Color(css.getPropertyValue(name).trim());
    const seed = [...code].reduce((s, c) => (s * 31 + c.charCodeAt(0)) | 0, 5);
    const rnd = wiki.mcRng(seed);
    const art = BUILDERS[code]?.(chapters, rnd) ?? wiki.mcPoly(THREE, chapters, rnd);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 2, 0.1, 100);
    const tilt = new THREE.Group();
    const spin = new THREE.Group();
    tilt.rotation.x = art.tilt ?? 0;
    tilt.add(spin);
    scene.add(tilt);

    const owned: { dispose: () => void }[] = [];
    const lines = (points: number[], color: THREE.Color, opacity: number) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
      const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      owned.push(geometry, material);
      spin.add(new THREE.LineSegments(geometry, material));
    };
    lines(art.ink, colour("--m-ink"), 0.7);
    lines(art.rose, colour("--m-accent"), 0.95);

    // the signals that run along the drawing
    const dots = new Float32Array(art.dots.length * 3);
    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute("position", new THREE.BufferAttribute(dots, 3));
    const dotMaterial = new THREE.PointsMaterial({ color: colour("--m-accent"), size: 4, sizeAttenuation: false });
    owned.push(dotGeometry, dotMaterial);
    spin.add(new THREE.Points(dotGeometry, dotMaterial));

    const still = reducedMotion();
    let frame = 0;
    let visible = false;
    const draw = (seconds: number) => {
      art.dots.forEach((dot, i) => {
        const path = art.paths[dot.path];
        // speed can be negative (the atom's alternate orbits), so wrap into 0..1
        const at = ((((seconds * dot.speed + dot.phase) % 1) + 1) % 1) * (path.length - 1);
        const a = path[Math.floor(at)];
        const b = path[Math.min(Math.floor(at) + 1, path.length - 1)];
        for (let k = 0; k < 3; k++) dots[i * 3 + k] = a[k] + (b[k] - a[k]) * (at % 1);
      });
      dotGeometry.attributes.position.needsUpdate = true;
      spin.rotation.y = (art.yaw ?? 0) + Math.sin(seconds * 0.35) * art.sway;
      renderer.render(scene, camera);
    };
    const tick = (now: number) => {
      draw(now / 1000);
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still) draw(3);
      else if (visible) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const half = Math.max(art.size, art.reach / camera.aspect);
      camera.position.z = half / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.updateProjectionMatrix();
      run();
    });
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      owned.forEach((o) => o.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [code, chapters]);

  return <span ref={host} aria-hidden="true" className="block h-full w-full" />;
};

export default CourseScene;
