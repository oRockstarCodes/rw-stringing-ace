// The 3D head on the home page. It looks towards the pointer, pulls a face while it is held,
// and hops when clicked. Loaded lazily, so three.js stays out of the main bundle.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { reducedMotion } from "@/lib/motion";
import { subdivide } from "./subdivide";

const MODEL = "/models/rocky-head.glb";
const HOLD_MS = 250; // a press longer than this is a hold, not a click
const HEADROOM = 48; // pixels between the top of the stage and the hair, room enough to hop

// The model's shape keys at rest. EyeY = 1 sits the eyes in the middle of the glasses.
const REST = { EyeX: 0, EyeY: 1, mouthY: 1, mouthfrown: 0, eyebrowY: 1, eyebrowrotate: 1 };
type Face = typeof REST;

const SPIN_SECONDS = 1.2;
const SPIN_TURNS = 3;
const DIZZY_SECONDS = 1.2;

// When `spin` turns true the head does one fast spin, as soon as it has loaded, then reels for
// a moment.
const HeroHead = ({ onReady, spin = false }: { onReady?: () => void; spin?: boolean }) => {
  const host = useRef<HTMLDivElement>(null);
  // A ref, so that asking for the spin doesn't rebuild the scene.
  const spinAsked = useRef(spin);
  spinAsked.current = spin;

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero stands on its own without the head
    }
    const still = reducedMotion();
    let disposed = false;
    let frame = 0;
    let visible = true;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.35;

    const addLight = (color: number, intensity: number, x: number, y: number, z: number) => {
      const light = new THREE.DirectionalLight(color, intensity);
      light.position.set(x, y, z);
      scene.add(light);
    };
    addLight(0xfff2e6, 1.7, 2, 3, 5); // key
    addLight(0xffc105, 4, -5, 1.5, -2); // gold rim
    addLight(0x5b7cff, 3, 5, 2, -2.5); // cool rim

    // rig turns and hops as a whole; inside it the model is centred on its own middle
    const rig = new THREE.Group();
    scene.add(rig);
    const size = new THREE.Vector3();
    const faces: THREE.Mesh[] = [];

    const face: Face = { ...REST };
    const look = { x: 0, y: 0 }; // pointer relative to the head, -1..1
    const gaze = { x: 0, y: 0 }; // the same for the eyes, which reach their limit much sooner
    let near = 0; // 1 with the pointer on the middle of the face, 0 well away from it
    const press = { active: false, at: 0 };
    let hopAt = -Infinity;
    let squash = 0;
    let turn = 0; // the part of the head's turn that follows the pointer
    let spun = 0; // how far through the start-up spin, 0..1
    let nod = 0; // the part of the head's tilt that follows the pointer
    let dizzy = 0; // how far through the dizzy spell after the spin, 0..1

    const applyFace = () => {
      for (const mesh of faces) {
        for (const [name, index] of Object.entries(mesh.morphTargetDictionary ?? {})) {
          if (name in face) mesh.morphTargetInfluences![index as number] = face[name as keyof Face];
        }
      }
    };

    const render = () => renderer.render(scene, camera);

    const fit = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Far enough back that the head fits the stage, with room to turn and hop.
      const height = Math.max(size.y / 0.82, size.x / (0.74 * camera.aspect));
      camera.position.z = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) + size.z / 2;
      // Hang the head from the top of the stage, so it overlaps the lettering the same amount
      // at every screen shape.
      const seen = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      camera.position.y = size.y / 2 - seen * (0.5 - HEADROOM / h);
      camera.updateProjectionMatrix();
      render();
    };

    let last = performance.now();
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = (from: number, to: number, speed: number) => THREE.MathUtils.damp(from, to, speed, dt);

      const holding = press.active && now - press.at > HOLD_MS;
      const hop = (now - hopAt) / 520; // 0..1 while hopping
      const hopping = hop >= 0 && hop < 1;

      // The spin is timed by summed frame steps, so a stalled frame doesn't skip part of it.
      if (spinAsked.current) spun = Math.min(spun + dt / SPIN_SECONDS, 1);
      // The reeling starts while the spin is still creeping to a stop, so there is no dead pause.
      if (spun > 0.8) dizzy = Math.min(dizzy + dt / DIZZY_SECONDS, 1);
      // How hard the head is reeling: builds up quickly once the spin stops, then wears off.
      const reel = Math.min(dizzy * 6, 1) * (1 - dizzy);
      const swirl = dizzy * DIZZY_SECONDS * Math.PI * 2; // one circle a second
      // The face is dizzy from the first frame of the spin, so the normal one never shows
      // between the spin stopping and the reeling.
      const woozy = spun > 0 && dizzy < 0.92;
      const roll = (spun * SPIN_SECONDS + dizzy * DIZZY_SECONDS) * Math.PI * 4; // the eyes, two circles a second

      const target: Face = holding
        ? { EyeX: 0, EyeY: 0.85, mouthY: 0.7, mouthfrown: 0.9, eyebrowY: 0.3, eyebrowrotate: 0 }
        : woozy
        ? {
            // Eyes rolling, mouth slack and sour, eyebrows up.
            EyeX: Math.cos(roll),
            EyeY: 1 + Math.sin(roll) * 0.9,
            mouthY: 0.7,
            mouthfrown: 0.7,
            eyebrowY: 1.6,
            eyebrowrotate: 0.2,
          }
        : {
            EyeX: gaze.x,
            // Looking down needs more travel than looking up to read through the glasses.
            EyeY: 1 - gaze.y * (gaze.y > 0 ? 1.8 : 0.5),
            // The mouth and eyebrows follow the pointer up and down, and he grins and
            // perks up as it comes close.
            mouthY: 1 - gaze.y * 0.5,
            mouthfrown: hopping ? -0.8 : -0.6 * near,
            eyebrowY: hopping ? 1.9 : 1 - gaze.y * 0.7 + near * 0.3,
            eyebrowrotate: 1 - gaze.x * 0.25 + near * 0.4,
          };
      for (const key of Object.keys(face) as (keyof Face)[]) {
        face[key] = ease(face[key], target[key], key.startsWith("Eye") ? 18 : 12);
      }
      applyFace();

      turn = ease(turn, look.x * 0.5, 6);
      // Fast at the start, settling at the end. Whole turns, so it finishes facing front.
      rig.rotation.y = turn + (1 - (1 - spun) ** 4) * SPIN_TURNS * Math.PI * 2;
      nod = ease(nod, look.y * 0.14, 6);
      // Dizzy: the top of the head circles.
      rig.rotation.x = nod + Math.cos(swirl) * 0.12 * reel;
      rig.rotation.z = Math.sin(swirl) * 0.24 * reel;
      squash = ease(squash, holding ? 1 : 0, 10);
      rig.scale.set(1 + squash * 0.05, 1 - squash * 0.07, 1 + squash * 0.05);
      rig.position.y = Math.sin(now / 900) * 0.025 + (hopping ? Math.sin(hop * Math.PI) * size.y * 0.05 : 0);
      render();
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (still || !visible || document.hidden || !faces.length) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const raycaster = new THREE.Raycaster();
    const onHead = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = -((e.clientY - r.top) / r.height) * 2 + 1;
      if (Math.abs(x) > 1 || Math.abs(y) > 1) return false;
      // Links, buttons and the header sit above the head and keep their own clicks.
      if ((e.target as Element).closest?.("a, button, header")) return false;
      raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
      return raycaster.intersectObject(rig, true).length > 0;
    };

    // Where the eyes are on screen, so "below him" means below his eyes.
    const eyeHeight = (r: DOMRect) => {
      const eyes = faces.find((mesh) => "EyeY" in (mesh.morphTargetDictionary ?? {}));
      if (!eyes) return r.top + r.height / 2;
      if (!eyes.geometry.boundingBox) eyes.geometry.computeBoundingBox();
      const at = eyes.localToWorld(eyes.geometry.boundingBox!.getCenter(new THREE.Vector3())).project(camera);
      return r.top + ((1 - at.y) / 2) * r.height;
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      look.x = THREE.MathUtils.clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1);
      look.y = THREE.MathUtils.clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1);
      gaze.x = THREE.MathUtils.clamp(look.x * 2.5, -1, 1);
      gaze.y = THREE.MathUtils.clamp((e.clientY - eyeHeight(r)) / (window.innerHeight * 0.2), -1, 1);
      const away = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      near = THREE.MathUtils.clamp(1.4 - away / (r.height * 0.6), 0, 1);
      if (e.pointerType === "mouse") document.body.style.cursor = onHead(e) ? "pointer" : "";
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !onHead(e)) return;
      press.active = true;
      press.at = performance.now();
    };
    const onUp = () => {
      if (press.active && performance.now() - press.at <= HOLD_MS) hopAt = performance.now();
      press.active = false;
    };
    const onCancel = () => {
      press.active = false;
    };
    // A long press on a phone would otherwise open the browser's menu or select the page text.
    const onMenu = (e: Event) => {
      if (press.active) e.preventDefault();
    };

    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onCancel);
      window.addEventListener("contextmenu", onMenu);
      document.addEventListener("selectstart", onMenu);
      document.addEventListener("visibilitychange", run);
    }

    const resize = new ResizeObserver(fit);
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(el);

    const freeModel = (root: THREE.Object3D) =>
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => m.dispose());
      });

    new GLTFLoader().load(
      MODEL,
      (gltf) => {
        if (disposed) return freeModel(gltf.scene);
        const model = gltf.scene;
        model.rotation.y = -Math.PI / 2; // the face points along +X in the file
        model.traverse((o: THREE.Object3D) => {
          const mesh = o as THREE.Mesh;
          if (!mesh.isMesh) return;
          // The file is flat shaded; smooth everything but the sharp edges.
          delete mesh.geometry.morphAttributes.normal;
          const flat = mesh.geometry;
          // The ears have so few faces that their outline shows corners, so they get more.
          mesh.geometry =
            mesh.name === "ear" ? subdivide(flat, 2) : toCreasedNormals(flat, THREE.MathUtils.degToRad(50));
          if (mesh.geometry !== flat) flat.dispose();
          if (mesh.morphTargetDictionary) faces.push(mesh);
          const material = mesh.material as THREE.MeshStandardMaterial;
          if (material.name === "lens") {
            Object.assign(material, { metalness: 0, roughness: 0.05, opacity: 0.08, depthWrite: false });
          }
          if (material.name === "hair") material.roughness = 0.42;
        });
        applyFace();
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model, true);
        box.getSize(size);
        model.position.sub(box.getCenter(new THREE.Vector3()));
        rig.add(model);
        fit();
        run();
        onReady?.();
      },
      undefined,
      (error) => console.error("Could not load the home page model", error),
    );

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("contextmenu", onMenu);
      document.removeEventListener("selectstart", onMenu);
      document.removeEventListener("visibilitychange", run);
      document.body.style.cursor = "";
      freeModel(rig);
      room.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={host} aria-hidden="true" className="h-full w-full" />;
};

export default HeroHead;
