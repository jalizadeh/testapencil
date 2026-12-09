import { i as performance_default } from "../_libs/h3-v2+rou3+srvx+unenv.mjs";
import { n as pencilDemos, r as pencilViews, t as hasPencilBox } from "./pencil-views-CQINEDXz.mjs";
import { C as Scene, S as SRGBColorSpace, T as Vector3, _ as MeshPhysicalMaterial, a as BufferGeometry, b as PlaneGeometry, c as Euler, d as HemisphereLight, f as LatheGeometry, g as MeshBasicMaterial, h as Mesh, i as BoxGeometry, l as Float32BufferAttribute, m as MathUtils, n as PMREMGenerator, o as CanvasTexture, p as LinearFilter, r as WebGLRenderer, s as DirectionalLight, t as RoomEnvironment, u as Group, v as MeshStandardMaterial, w as Vector2, x as Quaternion, y as OrthographicCamera } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pencil-renderer-dHzmq7dW.js
var TIP = -5.34;
var SNAP = -5.12;
var ERASER = 5.337;
var PAPER_WIDTH = 10.6;
var PAPER_HEIGHT = 4.4;
var PAPER_Y = -.72;
var AXIS = new Vector3(1, 0, 0);
var { clamp, lerp, smoothstep } = MathUtils;
function trace(demo, t, point) {
	if (demo === "snap") return point.set(lerp(-2.65, .76, t), -.71 + Math.sin(t * Math.PI * 2) * .13, .027);
	const phase = t * 8 * Math.PI;
	return point.set(lerp(-2.85, 2.45, t) + Math.sin(phase) * .26, -.79 + (Math.cos(phase) - 1) * .25 + Math.sin(phase * .5) * .07, .027);
}
function makeDemoScene(model, attachedPoint, loosePoint) {
	const group = new Group();
	group.visible = false;
	const marks = document.createElement("canvas");
	marks.width = 960;
	marks.height = 384;
	const ctx = marks.getContext("2d");
	const map = new CanvasTexture(marks);
	map.colorSpace = SRGBColorSpace;
	map.generateMipmaps = false;
	map.minFilter = LinearFilter;
	const sheet = new Mesh(new PlaneGeometry(PAPER_WIDTH, PAPER_HEIGHT), new MeshBasicMaterial({ map }));
	sheet.position.set(0, PAPER_Y, 0);
	const sheetShadow = new Mesh(new PlaneGeometry(10.65, 4.45), new MeshBasicMaterial({
		color: "#b2a4ba",
		transparent: true,
		opacity: .37
	}));
	sheetShadow.position.set(.055, -.7849999999999999, -.015);
	loosePoint.visible = false;
	group.add(sheetShadow, sheet, loosePoint);
	const point = new Vector3();
	const linePoint = new Vector3();
	const direction = new Vector3();
	const offset = new Vector3();
	const roll = new Quaternion();
	let paperKey = "";
	function draw(demo, written, erased) {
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
				const y = i * 81.3 % h;
				ctx.beginPath();
				ctx.moveTo(0, y);
				ctx.bezierCurveTo(w * .4, y - 9, w * .55, y + 3, w, y + 6);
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
		function stroke(from, to, color, width) {
			if (!ctx || to <= from) return;
			const segments = Math.ceil((to - from) * 112);
			ctx.beginPath();
			for (let i = 0; i <= segments; i++) {
				trace(demo, lerp(from, to, i / segments), linePoint);
				const x = (.5 + linePoint.x / PAPER_WIDTH) * w;
				const y = (.5 - (linePoint.y - PAPER_Y) / PAPER_HEIGHT) * h;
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
		if (demo === "snap") stroke(.42, written, "#3b333bab", 5.2);
		map.needsUpdate = true;
	}
	function placeEnd(end, vertical, erasing = false) {
		const sign = erasing ? -1 : 1;
		direction.set(sign * .37, sign * vertical, sign * .77).normalize();
		model.quaternion.setFromUnitVectors(AXIS, direction).multiply(roll.setFromAxisAngle(AXIS, erasing ? 2.85 : .17));
		model.position.copy(point).sub(offset.set(end * model.scale.x, 0, 0).applyQuaternion(model.quaternion));
	}
	return {
		group,
		render(demo, progress) {
			group.visible = true;
			model.scale.setScalar(demo === "drop" ? .73 : .85);
			attachedPoint.visible = true;
			loosePoint.visible = false;
			const action = smoothstep(progress, .1, .76);
			const lift = smoothstep(progress, .8, 1);
			if (demo === "write" || demo === "erase") {
				const erasing = demo === "erase";
				trace(demo, action, point);
				if (erasing) {
					point.y += Math.sin(action * Math.PI * 24) * .11;
					point.z += .105;
				}
				point.z += .94 * (1 - smoothstep(progress, 0, .11)) + lift * .76;
				placeEnd(erasing ? ERASER : TIP, .48 + .05 * Math.sin(action * Math.PI * 4), erasing);
				draw(demo, erasing ? 1 : action, erasing ? action : 0);
			} else if (demo === "snap") {
				const snapAt = .58;
				const stroke = smoothstep(progress, .09, snapAt);
				const after = smoothstep(progress, snapAt, .91);
				const travel = clamp((progress - snapAt) / .27, 0, 1);
				trace(demo, stroke, point);
				point.z += .82 * (1 - smoothstep(progress, 0, .09));
				point.y += after * .6;
				point.x -= after * .14;
				point.z += after * .45;
				placeEnd(TIP, lerp(.55, .32, stroke) + after * .29);
				if (progress >= snapAt) {
					attachedPoint.visible = false;
					loosePoint.visible = true;
					loosePoint.position.set(.76 + travel * .95, -.71 - travel * .55, .045 + .45 * Math.sin(travel * Math.PI));
					loosePoint.rotation.set(travel * 2.4, (1 - travel) * -.9, travel * 3.5 + .21);
					loosePoint.scale.setScalar(.85);
				}
				draw(demo, stroke, 0);
			} else {
				const fall = clamp((progress - .06) / .42, 0, 1);
				const bounce = clamp((progress - .48) / .41, 0, 1);
				const hop = Math.abs(Math.sin(bounce * Math.PI * 2)) * (1 - bounce);
				model.position.set(lerp(-.49, .41, fall) + bounce * .22, lerp(1.15, -.82, fall * fall) - bounce * .2, .27 + (1 - fall * fall) * 2.6 + hop * .62);
				model.rotation.set(.17 + hop * 1.18, 0, lerp(-.47, .23, fall) - bounce * .13);
				draw(demo, 0, 0);
			}
		},
		hide() {
			group.visible = false;
			attachedPoint.visible = true;
			loosePoint.visible = false;
			model.scale.setScalar(1);
		}
	};
}
var snappedTip = {
	point: TIP,
	seam: SNAP
};
var axes = {
	x: new Vector3(1, 0, 0),
	y: new Vector3(0, 1, 0),
	z: new Vector3(0, 0, 1)
};
function texture(width, height, paint) {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (ctx) paint(ctx);
	const map = new CanvasTexture(canvas);
	map.colorSpace = SRGBColorSpace;
	map.anisotropy = 4;
	return map;
}
function lathe(profile, sides = 48) {
	return new LatheGeometry(profile.map(([x, radius]) => new Vector2(radius, x)), sides).rotateY(sides === 6 ? Math.PI / 6 : 0).rotateZ(-Math.PI / 2);
}
function carvedWood() {
	const rings = [
		[
			-4.96,
			.069,
			0
		],
		[
			-4.65,
			.155,
			0
		],
		[
			-4.25,
			.268,
			.72
		],
		[
			-3.99,
			.341,
			1
		]
	];
	const vertices = [];
	const uv = [];
	const faces = [];
	const sides = 96;
	for (const [ring, [x, radius, hexMix]] of rings.entries()) for (let side = 0; side <= sides; side++) {
		const turn = side / sides;
		const angle = turn * Math.PI * 2;
		const fromFace = (angle + Math.PI / 6) % (Math.PI / 3) - Math.PI / 6;
		const hex = Math.cos(Math.PI / 6) / Math.cos(fromFace);
		const r = radius * MathUtils.lerp(1, hex, hexMix);
		vertices.push(x, r * Math.sin(angle), r * Math.cos(angle));
		uv.push(ring / (rings.length - 1), turn);
		if (ring === 0 || side === 0) continue;
		const d = ring * 97 + side;
		const c = d - 1;
		const b = d - sides - 1;
		const a = b - 1;
		faces.push(a, c, b, c, d, b);
	}
	const geometry = new BufferGeometry();
	geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
	geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
	geometry.setIndex(faces);
	geometry.computeVertexNormals();
	return geometry;
}
function makePencil() {
	const model = new Group();
	const lacquer = new MeshPhysicalMaterial({
		color: "#f0a422",
		roughness: .38,
		clearcoat: .62,
		clearcoatRoughness: .28,
		flatShading: true
	});
	const barrel = lathe([
		[-4.1, .317],
		[-4.025, .342],
		[3.76, .342],
		[3.81, .312]
	], 6);
	model.add(new Mesh(barrel, lacquer));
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
	const lettering = new Mesh(new PlaneGeometry(3.55, .31), new MeshBasicMaterial({
		map: stamp,
		transparent: true,
		depthWrite: false,
		opacity: .82
	}));
	lettering.position.set(1.42, 0, .298);
	model.add(lettering);
	const grain = texture(384, 256, (ctx) => {
		const tone = ctx.createLinearGradient(0, 0, 384, 0);
		tone.addColorStop(0, "#d29b63");
		tone.addColorStop(.44, "#ebba88");
		tone.addColorStop(1, "#edbf8f");
		ctx.fillStyle = tone;
		ctx.fillRect(0, 0, 384, 256);
		for (let i = 0; i < 170; i++) {
			const y = i * 53.77 % 256;
			const start = i * 31.73 % 132 - 40;
			ctx.strokeStyle = i % 3 === 0 ? "#8b451f36" : "#fff3c545";
			ctx.lineWidth = i % 11 === 0 ? 2.2 : .9;
			ctx.beginPath();
			ctx.moveTo(start, y);
			ctx.bezierCurveTo(115, y + Math.sin(i) * 5, 225, y - 2, 292 + i % 5 * 26, y + 2);
			ctx.stroke();
		}
	});
	model.add(new Mesh(carvedWood(), new MeshStandardMaterial({
		map: grain,
		roughness: .86
	})));
	const graphite = new MeshStandardMaterial({
		color: "#34313d",
		roughness: .57,
		metalness: .14
	});
	const { point, seam } = snappedTip;
	model.add(new Mesh(lathe([
		[seam, 0],
		[seam, .045],
		[-4.955, .072],
		[-4.92, .071]
	]), graphite));
	const tipGeometry = lathe([
		[0, 0],
		[.025, .019],
		[.1, .029],
		[seam - point, .045],
		[seam - point, 0]
	]);
	const tip = new Mesh(tipGeometry, graphite);
	tip.position.x = point;
	model.add(tip);
	const loosePoint = new Mesh(tipGeometry.clone(), graphite.clone());
	const metal = new MeshStandardMaterial({
		color: "#c7c4d4",
		metalness: .87,
		roughness: .29
	});
	const band = [
		[3.64, .306],
		[3.65, .341],
		[3.685, .369],
		[3.73, .365],
		[3.78, .345]
	];
	for (const x of [
		3.82,
		3.94,
		4.22,
		4.34
	]) band.push([x, .344], [x + .021, .359], [x + .05, .358], [x + .072, .344]);
	band.push([4.46, .345], [4.51, .368], [4.57, .368], [4.61, .342], [4.61, .312]);
	model.add(new Mesh(lathe(band), metal));
	model.add(new Mesh(lathe([
		[4.56, .312],
		[4.64, .329],
		[5.19, .321],
		[5.26, .31],
		[5.31, .271],
		[5.333, .197],
		[5.337, 0]
	]), new MeshPhysicalMaterial({
		color: "#ed929f",
		roughness: .76,
		sheen: .26,
		sheenColor: "#ffa8ad"
	})));
	return {
		model,
		tip,
		loosePoint
	};
}
function makeCarton() {
	const group = new Group();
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
	const kraft = new MeshStandardMaterial({
		color: "#ba9565",
		roughness: .9
	});
	const printed = new MeshStandardMaterial({
		map: label,
		roughness: .85
	});
	group.add(new Mesh(new BoxGeometry(10.98, 1.36, .79), [
		kraft,
		kraft,
		kraft,
		kraft,
		printed,
		kraft
	]));
	group.position.set(0, 1.05, -.77);
	return group;
}
function mountPencil(canvas, initial, onLost) {
	const renderer = new WebGLRenderer({
		canvas,
		antialias: true,
		alpha: true
	});
	renderer.toneMapping = 7;
	renderer.setClearColor(0, 0);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	const room = new RoomEnvironment();
	const environment = pmrem.fromScene(room, .035);
	scene.environment = environment.texture;
	scene.environmentIntensity = .77;
	room.dispose();
	pmrem.dispose();
	scene.add(new HemisphereLight(16775144, 13154023, 1.3));
	const key = new DirectionalLight(16774362, 2.5);
	key.position.set(-3, 7, 8);
	scene.add(key);
	const rim = new DirectionalLight(15131391, .9);
	rim.position.set(7, -3, 4);
	scene.add(rim);
	const tilt = new Quaternion().setFromEuler(new Euler(0, -.14, .42, "ZYX"));
	const neutral = tilt.clone().multiply(new Quaternion().setFromAxisAngle(axes.x, .11));
	const { model, tip, loosePoint } = makePencil();
	const carton = makeCarton();
	carton.position.applyQuaternion(tilt);
	carton.quaternion.copy(tilt);
	const demoScene = makeDemoScene(model, tip, loosePoint);
	scene.add(model, carton, demoScene.group);
	const shadowMap = texture(256, 64, (ctx) => {
		ctx.scale(1, .25);
		const fade = ctx.createRadialGradient(128, 128, 5, 128, 128, 128);
		fade.addColorStop(0, "#3c2a646c");
		fade.addColorStop(.36, "#3c2a6447");
		fade.addColorStop(1, "#3c2a6400");
		ctx.fillStyle = fade;
		ctx.fillRect(0, 0, 256, 256);
	});
	const shadow = new Mesh(new PlaneGeometry(12.5, 1.18), new MeshBasicMaterial({
		map: shadowMap,
		transparent: true,
		depthWrite: false,
		toneMapped: false
	}));
	scene.add(shadow);
	const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 70);
	const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const target = new Vector3();
	const current = new Vector3();
	const pivotTarget = new Vector3();
	const pivot = new Vector3();
	const direction = new Vector3();
	const positionOffset = new Vector3();
	const orientation = neutral.clone();
	const rotationTarget = neutral.clone();
	const turn = new Quaternion();
	let desiredZoom = pencilViews[initial].zoom;
	let zoom = desiredZoom;
	let width = 1;
	let height = 1;
	let frame = 0;
	let lastTime = 0;
	let lost = false;
	let demo = null;
	function aim(view) {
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
		shadow.scale.x = Math.max(.1, Math.hypot(direction.x, direction.y)) * model.scale.x;
		shadow.position.set(model.position.x + .16, model.position.y - .57, demo ? .008 : -7);
		shadow.material.opacity = demo ? .55 : 1;
	}
	function render(now) {
		frame = 0;
		const delta = lastTime ? Math.min(now - lastTime, 48) : 16.7;
		lastTime = now;
		const amount = motion.matches ? 1 : 1 - Math.exp(-delta / 108);
		current.lerp(target, amount);
		zoom = MathUtils.lerp(zoom, desiredZoom, amount);
		let isMoving = current.distanceToSquared(target) > 1e-5 || Math.abs(zoom - desiredZoom) > .001;
		if (demo) {
			const progress = motion.matches ? 1 : Math.min(1, (now - demo.start) / pencilDemos[demo.name].duration);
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
			isMoving ||= pivot.distanceToSquared(pivotTarget) > 1e-5 || orientation.angleTo(rotationTarget) > .002;
			if (!isMoving) {
				current.copy(target);
				zoom = desiredZoom;
				pivot.copy(pivotTarget);
				orientation.copy(rotationTarget);
			}
			model.quaternion.copy(orientation);
			model.position.copy(pivot).applyQuaternion(tilt).sub(positionOffset.copy(pivot).applyQuaternion(orientation));
		}
		updateShadow();
		const aspect = width / height;
		const halfWidth = (demo ? Math.max(demo.name === "snap" ? 4.65 : 5.85, 2.45 * aspect) : Math.max(7.35, 3.36 * aspect)) / zoom;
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
	function contextLost(event) {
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
	render(performance_default.now());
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
			const next = MathUtils.clamp(desiredZoom * factor, demo ? .66 : .75, demo ? 3.4 : 7);
			if (next === desiredZoom) return false;
			desiredZoom = next;
			schedule();
			return true;
		},
		play(name, onDone) {
			demo = {
				name,
				start: performance_default.now(),
				onDone
			};
			carton.visible = false;
			current.copy(target.set(name === "snap" ? .48 : .38, name === "drop" ? 0 : .49, 0));
			zoom = desiredZoom = 1;
			schedule();
		},
		dispose() {
			lost = true;
			cancelAnimationFrame(frame);
			observer.disconnect();
			canvas.removeEventListener("webglcontextlost", contextLost);
			scene.traverse((object) => {
				if (!(object instanceof Mesh)) return;
				object.geometry.dispose();
				const materials = Array.isArray(object.material) ? object.material : [object.material];
				for (const mat of new Set(materials)) {
					if (mat instanceof MeshStandardMaterial || mat instanceof MeshBasicMaterial) mat.map?.dispose();
					mat.dispose();
				}
			});
			environment.dispose();
			renderer.dispose();
		}
	};
}
//#endregion
export { mountPencil };
