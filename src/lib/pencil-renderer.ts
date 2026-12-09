import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { makeDemoScene, snappedTip } from "./pencil-demo-scene";
import { pencilDemos, type PencilDemo } from "./pencil-demos";
import { hasPencilBox, pencilViews, type PencilFocus } from "./pencil-views";

const axes = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};

export type PencilRenderer = {
  focus: (view: PencilFocus) => void;
  rotate: (axis: keyof typeof axes, angle: number) => void;
  zoom: (factor: number) => boolean;
  play: (demo: PencilDemo, onDone: () => void) => void;
  dispose: () => void;
};

function texture(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) paint(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function lathe(profile: [number, number][], sides = 48) {
  return new THREE.LatheGeometry(
    profile.map(([x, radius]) => new THREE.Vector2(radius, x)),
    sides,
  )
    .rotateY(sides === 6 ? Math.PI / 6 : 0)
    .rotateZ(-Math.PI / 2);
}

function carvedWood() {
  const rings = [
    [-4.96, 0.069, 0],
    [-4.65, 0.155, 0],
    [-4.25, 0.268, 0.72],
    [-3.99, 0.341, 1],
  ] as const;
  const vertices: number[] = [];
  const uv: number[] = [];
  const faces: number[] = [];
  const sides = 96;
  for (const [ring, [x, radius, hexMix]] of rings.entries()) {
    for (let side = 0; side <= sides; side++) {
      const turn = side / sides;
      const angle = turn * Math.PI * 2;
      const fromFace = ((angle + Math.PI / 6) % (Math.PI / 3)) - Math.PI / 6;
      const hex = Math.cos(Math.PI / 6) / Math.cos(fromFace);
      const r = radius * THREE.MathUtils.lerp(1, hex, hexMix);
      vertices.push(x, r * Math.sin(angle), r * Math.cos(angle));
      uv.push(ring / (rings.length - 1), turn);
      if (ring === 0 || side === 0) continue;
      const d = ring * (sides + 1) + side;
      const c = d - 1;
      const b = d - sides - 1;
      const a = b - 1;
      faces.push(a, c, b, c, d, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

function makePencil() {
  const model = new THREE.Group();
  const lacquer = new THREE.MeshPhysicalMaterial({
    color: "#f0a422",
    roughness: 0.38,
    clearcoat: 0.62,
    clearcoatRoughness: 0.28,
    flatShading: true,
  });
  const barrel = lathe(
    [
      [-4.1, 0.317],
      [-4.025, 0.342],
      [3.76, 0.342],
      [3.81, 0.312],
    ],
    6,
  );
  model.add(new THREE.Mesh(barrel, lacquer));

  const stamp = texture(1024, 90, (ctx) => {
    ctx.fillStyle = "#7e3b0e";
    ctx.font = "bold 48px Georgia";
    ctx.fillText("JA. PENCIL", 30, 63);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#9e551d";
    ctx.beginPath();
    ctx.moveTo(360, 48);
    ctx.lineTo(690, 48);
    ctx.stroke();
    ctx.font = "bold 44px monospace";
    ctx.fillText("N° 01", 730, 62);
    ctx.strokeRect(900, 13, 106, 60);
    ctx.fillText("HB", 928, 61);
  });
  const lettering = new THREE.Mesh(
    new THREE.PlaneGeometry(3.55, 0.31),
    new THREE.MeshBasicMaterial({
      map: stamp,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
    }),
  );
  lettering.position.set(1.42, 0, 0.298);
  model.add(lettering);

  const grain = texture(384, 256, (ctx) => {
    const tone = ctx.createLinearGradient(0, 0, 384, 0);
    tone.addColorStop(0, "#d29b63");
    tone.addColorStop(0.44, "#ebba88");
    tone.addColorStop(1, "#edbf8f");
    ctx.fillStyle = tone;
    ctx.fillRect(0, 0, 384, 256);
    // Fine longitudinal grain, seeded by index so the model is the same every visit.
    for (let i = 0; i < 170; i++) {
      const y = (i * 53.77) % 256;
      const start = ((i * 31.73) % 132) - 40;
      ctx.strokeStyle = i % 3 === 0 ? "#8b451f36" : "#fff3c545";
      ctx.lineWidth = i % 11 === 0 ? 2.2 : 0.9;
      ctx.beginPath();
      ctx.moveTo(start, y);
      ctx.bezierCurveTo(115, y + Math.sin(i) * 5, 225, y - 2, 292 + (i % 5) * 26, y + 2);
      ctx.stroke();
    }
  });
  model.add(
    new THREE.Mesh(carvedWood(), new THREE.MeshStandardMaterial({ map: grain, roughness: 0.86 })),
  );
  const graphite = new THREE.MeshStandardMaterial({
    color: "#34313d",
    roughness: 0.57,
    metalness: 0.14,
  });
  const { point, seam } = snappedTip;
  model.add(
    new THREE.Mesh(
      lathe([
        [seam, 0],
        [seam, 0.045],
        [-4.955, 0.072],
        [-4.92, 0.071],
      ]),
      graphite,
    ),
  );
  const tipGeometry = lathe([
    [0, 0],
    [0.025, 0.019],
    [0.1, 0.029],
    [seam - point, 0.045],
    [seam - point, 0],
  ]);
  const tip = new THREE.Mesh(tipGeometry, graphite);
  tip.position.x = point;
  model.add(tip);
  const loosePoint = new THREE.Mesh(tipGeometry.clone(), graphite.clone());

  const metal = new THREE.MeshStandardMaterial({
    color: "#c7c4d4",
    metalness: 0.87,
    roughness: 0.29,
  });
  const band: [number, number][] = [
    [3.64, 0.306],
    [3.65, 0.341],
    [3.685, 0.369],
    [3.73, 0.365],
    [3.78, 0.345],
  ];
  for (const x of [3.82, 3.94, 4.22, 4.34]) {
    band.push([x, 0.344], [x + 0.021, 0.359], [x + 0.05, 0.358], [x + 0.072, 0.344]);
  }
  band.push([4.46, 0.345], [4.51, 0.368], [4.57, 0.368], [4.61, 0.342], [4.61, 0.312]);
  model.add(new THREE.Mesh(lathe(band), metal));
  model.add(
    new THREE.Mesh(
      lathe([
        [4.56, 0.312],
        [4.64, 0.329],
        [5.19, 0.321],
        [5.26, 0.31],
        [5.31, 0.271],
        [5.333, 0.197],
        [5.337, 0],
      ]),
      new THREE.MeshPhysicalMaterial({
        color: "#ed929f",
        roughness: 0.76,
        sheen: 0.26,
        sheenColor: "#ffa8ad",
      }),
    ),
  );
  return { model, tip, loosePoint };
}

function makeCarton() {
  const group = new THREE.Group();
  const label = texture(1024, 160, (ctx) => {
    ctx.fillStyle = "#e7cb9c";
    ctx.fillRect(0, 0, 1024, 160);
    ctx.fillStyle = "#393054";
    ctx.fillRect(122, 0, 3, 160);
    ctx.fillRect(888, 0, 136, 160);
    ctx.font = "bold 60px Georgia";
    ctx.fillText("JA. Pencil", 166, 80);
    ctx.font = "bold 24px monospace";
    ctx.fillText("GRAPHITE PENCIL / SPECIMEN 01", 170, 121);
    ctx.fillStyle = "#f7e7be";
    ctx.font = "bold 56px monospace";
    ctx.fillText("HB", 922, 101);
  });
  const kraft = new THREE.MeshStandardMaterial({ color: "#ba9565", roughness: 0.9 });
  const printed = new THREE.MeshStandardMaterial({ map: label, roughness: 0.85 });
  group.add(
    new THREE.Mesh(new THREE.BoxGeometry(10.98, 1.36, 0.79), [
      kraft,
      kraft,
      kraft,
      kraft,
      printed,
      kraft,
    ]),
  );
  group.position.set(0, 1.05, -0.77);
  return group;
}

export function mountPencil(
  canvas: HTMLCanvasElement,
  initial: PencilFocus,
  onLost: () => void,
): PencilRenderer {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.035);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.77;
  room.dispose();
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xfff7e8, 0xc8b6e7, 1.3));
  const key = new THREE.DirectionalLight(0xfff4da, 2.5);
  key.position.set(-3, 7, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe6e2ff, 0.9);
  rim.position.set(7, -3, 4);
  scene.add(rim);

  const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.14, 0.42, "ZYX"));
  const neutral = tilt.clone().multiply(new THREE.Quaternion().setFromAxisAngle(axes.x, 0.11));
  const { model, tip, loosePoint } = makePencil();
  const carton = makeCarton();
  carton.position.applyQuaternion(tilt);
  carton.quaternion.copy(tilt);
  const demoScene = makeDemoScene(model, tip, loosePoint);
  scene.add(model, carton, demoScene.group);

  const shadowMap = texture(256, 64, (ctx) => {
    ctx.scale(1, 0.25);
    const fade = ctx.createRadialGradient(128, 128, 5, 128, 128, 128);
    fade.addColorStop(0, "#3c2a646c");
    fade.addColorStop(0.36, "#3c2a6447");
    fade.addColorStop(1, "#3c2a6400");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 256, 256);
  });
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(12.5, 1.18),
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  scene.add(shadow);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 70);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const target = new THREE.Vector3();
  const current = new THREE.Vector3();
  const pivotTarget = new THREE.Vector3();
  const pivot = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const positionOffset = new THREE.Vector3();
  const orientation = neutral.clone();
  const rotationTarget = neutral.clone();
  const turn = new THREE.Quaternion();
  let desiredZoom: number = pencilViews[initial].zoom;
  let zoom = desiredZoom;
  let width = 1;
  let height = 1;
  let frame = 0;
  let lastTime = 0;
  let lost = false;
  let demo: { name: PencilDemo; start: number; onDone: (() => void) | null } | null = null;

  function aim(view: PencilFocus) {
    const { x, y } = pencilViews[view];
    target.set(x, y, 0).applyQuaternion(tilt);
    const boxed = hasPencilBox(view);
    pivotTarget.set(boxed ? 0 : x, 0, 0);
    carton.visible = boxed;
    rotationTarget.copy(neutral);
    desiredZoom = pencilViews[view].zoom;
  }

  function updateShadow() {
    direction.copy(axes.x).applyQuaternion(model.quaternion);
    shadow.rotation.z = Math.atan2(direction.y, direction.x);
    shadow.scale.x = Math.max(0.1, Math.hypot(direction.x, direction.y)) * model.scale.x;
    shadow.position.set(model.position.x + 0.16, model.position.y - 0.57, demo ? 0.008 : -7);
    shadow.material.opacity = demo ? 0.55 : 1;
  }

  function render(now: number) {
    frame = 0;
    const delta = lastTime ? Math.min(now - lastTime, 48) : 16.7;
    lastTime = now;
    const amount = motion.matches ? 1 : 1 - Math.exp(-delta / 108);
    current.lerp(target, amount);
    zoom = THREE.MathUtils.lerp(zoom, desiredZoom, amount);
    let isMoving =
      current.distanceToSquared(target) > 0.00001 || Math.abs(zoom - desiredZoom) > 0.001;
    if (demo) {
      const progress = motion.matches
        ? 1
        : Math.min(1, (now - demo.start) / pencilDemos[demo.name].duration);
      demoScene.render(demo.name, progress);
      if (progress === 1 && demo.onDone) {
        const done = demo.onDone;
        demo.onDone = null;
        done();
      }
      isMoving ||= progress < 1;
    } else {
      pivot.lerp(pivotTarget, amount);
      orientation.slerp(rotationTarget, amount);
      isMoving ||=
        pivot.distanceToSquared(pivotTarget) > 0.00001 ||
        orientation.angleTo(rotationTarget) > 0.002;
      if (!isMoving) {
        current.copy(target);
        zoom = desiredZoom;
        pivot.copy(pivotTarget);
        orientation.copy(rotationTarget);
      }
      // Keep the part being inspected in place as the pencil rotates about it.
      model.quaternion.copy(orientation);
      model.position
        .copy(pivot)
        .applyQuaternion(tilt)
        .sub(positionOffset.copy(pivot).applyQuaternion(orientation));
    }
    updateShadow();
    const aspect = width / height;
    const baseHalfWidth = demo
      ? Math.max(demo.name === "snap" ? 4.65 : 5.85, 2.45 * aspect)
      : Math.max(7.35, 3.36 * aspect);
    const halfWidth = baseHalfWidth / zoom;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfWidth / aspect;
    camera.bottom = -camera.top;
    camera.position.set(current.x, current.y, 28);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (isMoving) schedule();
    else lastTime = 0;
  }

  function schedule() {
    if (!lost && !frame) frame = requestAnimationFrame(render);
  }

  function resize() {
    width = Math.max(canvas.clientWidth, 1);
    height = Math.max(canvas.clientHeight, 1);
    renderer.setSize(width, height, false);
    schedule();
  }

  const observer = new ResizeObserver(resize);
  function contextLost(event: Event) {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(frame);
    onLost();
  }
  canvas.addEventListener("webglcontextlost", contextLost);
  observer.observe(canvas);
  aim(initial);
  current.copy(target);
  pivot.copy(pivotTarget);
  resize();
  cancelAnimationFrame(frame);
  render(performance.now());

  return {
    focus(view) {
      if (demo) {
        demo = null;
        demoScene.hide();
        zoom = pencilViews[view].zoom;
      }
      aim(view);
      schedule();
    },
    rotate(axis, angle) {
      if (demo) return;
      turn.setFromAxisAngle(axes[axis], angle);
      rotationTarget.premultiply(turn).normalize();
      schedule();
    },
    zoom(factor) {
      const next = THREE.MathUtils.clamp(desiredZoom * factor, demo ? 0.66 : 0.75, demo ? 3.4 : 7);
      if (next === desiredZoom) return false;
      desiredZoom = next;
      schedule();
      return true;
    },
    play(name, onDone) {
      demo = { name, start: performance.now(), onDone };
      carton.visible = false;
      current.copy(target.set(name === "snap" ? 0.48 : 0.38, name === "drop" ? 0 : 0.49, 0));
      zoom = desiredZoom = 1;
      schedule();
    },
    dispose() {
      lost = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", contextLost);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials: THREE.Material[] = Array.isArray(object.material)
          ? object.material
          : [object.material];
        for (const mat of new Set(materials)) {
          if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshBasicMaterial)
            mat.map?.dispose();
          mat.dispose();
        }
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}
