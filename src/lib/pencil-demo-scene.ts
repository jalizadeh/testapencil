import * as THREE from "three";
import type { PencilDemo } from "./pencil-demos";

// The pencil rests on, or makes contact with, an XY surface viewed from above (+Z).
const TIP = -5.34;
const SNAP = -5.12;
const ERASER = 5.337;
const PAPER_WIDTH = 10.6;
const PAPER_HEIGHT = 4.4;
const PAPER_Y = -0.72;
const AXIS = new THREE.Vector3(1, 0, 0);
const { clamp, lerp, smoothstep } = THREE.MathUtils;

function trace(demo: PencilDemo, t: number, point: THREE.Vector3) {
  if (demo === "snap") {
    return point.set(lerp(-2.65, 0.76, t), -0.71 + Math.sin(t * Math.PI * 2) * 0.13, 0.027);
  }
  const phase = t * 8 * Math.PI;
  return point.set(
    lerp(-2.85, 2.45, t) + Math.sin(phase) * 0.26,
    -0.79 + (Math.cos(phase) - 1) * 0.25 + Math.sin(phase * 0.5) * 0.07,
    0.027,
  );
}

export function makeDemoScene(
  model: THREE.Group,
  attachedPoint: THREE.Mesh,
  loosePoint: THREE.Mesh,
) {
  const group = new THREE.Group();
  group.visible = false;
  const marks = document.createElement("canvas");
  marks.width = 960;
  marks.height = 384;
  const ctx = marks.getContext("2d");
  const map = new THREE.CanvasTexture(marks);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(PAPER_WIDTH, PAPER_HEIGHT),
    new THREE.MeshBasicMaterial({ map }),
  );
  sheet.position.set(0, PAPER_Y, 0);
  const sheetShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(PAPER_WIDTH + 0.05, PAPER_HEIGHT + 0.05),
    new THREE.MeshBasicMaterial({ color: "#b2a4ba", transparent: true, opacity: 0.37 }),
  );
  sheetShadow.position.set(0.055, PAPER_Y - 0.065, -0.015);
  loosePoint.visible = false;
  group.add(sheetShadow, sheet, loosePoint);

  const point = new THREE.Vector3();
  const linePoint = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const roll = new THREE.Quaternion();
  let paperKey = "";

  function draw(demo: PencilDemo, written: number, erased: number) {
    if (!ctx) return;
    const key = `${demo}/${written.toFixed(3)}/${erased.toFixed(3)}`;
    if (key === paperKey) return;
    paperKey = key;
    const w = marks.width;
    const h = marks.height;
    ctx.fillStyle = demo === "drop" ? "#e6c5a4" : "#fffaf0";
    ctx.fillRect(0, 0, w, h);
    if (demo === "drop") {
      ctx.strokeStyle = "#b2876926";
      for (let i = 0; i < 20; i++) {
        const y = (i * 81.3) % h;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w * 0.4, y - 9, w * 0.55, y + 3, w, y + 6);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = "#ddd5e882";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = 30; y < h; y += 37) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.strokeStyle = "#e3a8aa85";
      ctx.moveTo(88, 0);
      ctx.lineTo(88, h);
      ctx.stroke();
    }

    function stroke(from: number, to: number, color: string, width: number) {
      if (!ctx || to <= from) return;
      const segments = Math.ceil((to - from) * 112);
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        trace(demo, lerp(from, to, i / segments), linePoint);
        const x = (0.5 + linePoint.x / PAPER_WIDTH) * w;
        const y = (0.5 - (linePoint.y - PAPER_Y) / PAPER_HEIGHT) * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    stroke(0, erased, "#524a521a", 3);
    stroke(erased, written, "#514b5680", 4.2);
    stroke(erased, written, "#4b454ce0", 2.2);
    if (demo === "snap") stroke(0.42, written, "#3b333bab", 5.2);
    map.needsUpdate = true;
  }

  function placeEnd(end: number, vertical: number, erasing = false) {
    const sign = erasing ? -1 : 1;
    direction.set(sign * 0.37, sign * vertical, sign * 0.77).normalize();
    model.quaternion
      .setFromUnitVectors(AXIS, direction)
      .multiply(roll.setFromAxisAngle(AXIS, erasing ? 2.85 : 0.17));
    model.position
      .copy(point)
      .sub(offset.set(end * model.scale.x, 0, 0).applyQuaternion(model.quaternion));
  }

  return {
    group,
    render(demo: PencilDemo, progress: number) {
      group.visible = true;
      model.scale.setScalar(demo === "drop" ? 0.73 : 0.85);
      attachedPoint.visible = true;
      loosePoint.visible = false;
      const action = smoothstep(progress, 0.1, 0.76);
      const lift = smoothstep(progress, 0.8, 1);
      if (demo === "write" || demo === "erase") {
        const erasing = demo === "erase";
        trace(demo, action, point);
        if (erasing) {
          point.y += Math.sin(action * Math.PI * 24) * 0.11;
          point.z += 0.105; // Let the rounded eraser end touch the surface, not bury it.
        }
        point.z += 0.94 * (1 - smoothstep(progress, 0, 0.11)) + lift * 0.76;
        placeEnd(erasing ? ERASER : TIP, 0.48 + 0.05 * Math.sin(action * Math.PI * 4), erasing);
        draw(demo, erasing ? 1 : action, erasing ? action : 0);
      } else if (demo === "snap") {
        const snapAt = 0.58;
        const stroke = smoothstep(progress, 0.09, snapAt);
        const after = smoothstep(progress, snapAt, 0.91);
        const travel = clamp((progress - snapAt) / 0.27, 0, 1);
        trace(demo, stroke, point);
        point.z += 0.82 * (1 - smoothstep(progress, 0, 0.09));
        point.y += after * 0.6;
        point.x -= after * 0.14;
        point.z += after * 0.45;
        placeEnd(TIP, lerp(0.55, 0.32, stroke) + after * 0.29);
        if (progress >= snapAt) {
          attachedPoint.visible = false;
          loosePoint.visible = true;
          loosePoint.position.set(
            0.76 + travel * 0.95,
            -0.71 - travel * 0.55,
            0.045 + 0.45 * Math.sin(travel * Math.PI),
          );
          loosePoint.rotation.set(travel * 2.4, (1 - travel) * -0.9, travel * 3.5 + 0.21);
          loosePoint.scale.setScalar(0.85);
        }
        draw(demo, stroke, 0);
      } else {
        const fall = clamp((progress - 0.06) / 0.42, 0, 1);
        const bounce = clamp((progress - 0.48) / 0.41, 0, 1);
        const hop = Math.abs(Math.sin(bounce * Math.PI * 2)) * (1 - bounce);
        model.position.set(
          lerp(-0.49, 0.41, fall) + bounce * 0.22,
          lerp(1.15, -0.82, fall * fall) - bounce * 0.2,
          0.27 + (1 - fall * fall) * 2.6 + hop * 0.62,
        );
        // Rotate in the plane of the tabletop so neither end clips through it.
        model.rotation.set(0.17 + hop * 1.18, 0, lerp(-0.47, 0.23, fall) - bounce * 0.13);
        draw(demo, 0, 0);
      }
    },
    hide() {
      group.visible = false;
      attachedPoint.visible = true;
      loosePoint.visible = false;
      model.scale.setScalar(1);
    },
  };
}

// The loose fragment geometry is centered at the original far end of the graphite.
export const snappedTip = { point: TIP, seam: SNAP } as const;
