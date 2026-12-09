import { n as __toESM } from "../_runtime.mjs";
import { n as pencilDemos, r as pencilViews, t as hasPencilBox } from "./pencil-views-CQINEDXz.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as ArrowLeft, a as Pencil, c as Lightbulb, d as Crosshair, f as ClipboardCheck, g as ArrowRight, h as Box, i as Play, l as Layers2, m as Check, n as RotateCw, o as Maximize2, p as ChevronDown, r as RotateCcw, s as List, t as X, u as Eraser } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-pYTXEvCm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PencilIllustration({ focus }) {
	const id = (0, import_react.useId)();
	const fill = (name) => `url(#${id}-${name})`;
	const view = pencilViews[focus];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		"aria-hidden": "true",
		viewBox: "-7.35 -3.36 14.7 6.72",
		className: "specimen-illustration",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: `${id}-paint`,
				x2: "0%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#ffdc71" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".26",
						stopColor: "#ffbd36"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".29",
						stopColor: "#fbb52e"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".7",
						stopColor: "#e79b20"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".73",
						stopColor: "#ce7a16"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#aa5612"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: `${id}-wood`,
				x2: "0%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#ffe3bb" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".42",
						stopColor: "#ecb47d"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#b87547"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: `${id}-metal`,
				x2: "0%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#9994a5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".22",
						stopColor: "#f3eef7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".45",
						stopColor: "#b3b0bd"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".67",
						stopColor: "#898395"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#514e60"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: `${id}-rubber`,
				x2: "0%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#ffd2cb" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: ".53",
						stopColor: "#eb9aa6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#b9657b"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: `${id}-shadow`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					stopColor: "#483466",
					stopOpacity: ".33"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					stopColor: "#483466",
					stopOpacity: "0"
				})]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
			className: "illustration-zoom",
			style: { transform: `scale(${view.zoom})` },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: "rotate(-24)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					className: "illustration-zoom",
					style: { transform: `translate(${-view.x}px, ${view.y}px)` },
					children: [
						hasPencilBox(focus) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							transform: "translate(0 -1.04)",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M-5.49-.68l.29-.18H5.69l-.2.18z",
									fill: "#f2d5aa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M5.49-.68l.2-.18v1.36l-.2.18z",
									fill: "#b18d62"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									x: "-5.49",
									y: "-.68",
									width: "10.98",
									height: "1.36",
									fill: "#e2c091"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M-4.2-.68V.68",
									stroke: "#6b5375",
									strokeWidth: ".04"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M4.12-.68h1.37V.68H4.12z",
									fill: "#3e3156"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: "-3.65",
									y: ".09",
									fontFamily: "Georgia, serif",
									fontSize: ".52",
									fontWeight: "700",
									fill: "#3e3156",
									children: "Pencil Lab"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: "-3.62",
									y: ".43",
									fontFamily: "monospace",
									fontSize: ".21",
									fill: "#3e3156",
									children: "GRAPHITE PENCIL / SPECIMEN 01"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: "4.8",
									y: ".18",
									textAnchor: "middle",
									fontFamily: "monospace",
									fontSize: ".45",
									fill: "#fff2d1",
									children: "HB"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: ".16",
							cy: ".61",
							rx: "6.25",
							ry: ".59",
							fill: fill("shadow")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M-5.34 0L-4.97-.072v.144z",
							fill: "#34313d"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M-4.99-.065L-4.07-.316l.1.026v.58l-.1.026L-4.99.065z",
							fill: fill("wood")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M-4.94-.04L-4.03-.218M-4.94.025L-4.03.171M-4.83.075L-4.03.272M-4.79-.029l.76-.104",
							stroke: "#a7623b",
							strokeWidth: ".009",
							opacity: ".68"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M-4.10-.273l.075-.063H3.81v.672h-7.835l-.075-.063z",
							fill: fill("paint")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M-4-.145H3.67",
							stroke: "#fff1a0",
							strokeWidth: ".01",
							opacity: ".7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "-.24",
							y: ".052",
							fill: "#8b4e21",
							fontFamily: "Georgia, serif",
							fontWeight: "700",
							fontSize: ".185",
							children: "PENCIL LAB"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M.95-.005h1.14",
							stroke: "#965121",
							strokeWidth: ".01"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "2.25",
							y: ".052",
							fill: "#8b4e21",
							fontFamily: "monospace",
							fontSize: ".16",
							children: "N° 01"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "2.81",
							y: "-.103",
							width: ".37",
							height: ".21",
							rx: ".011",
							stroke: "#965121",
							strokeWidth: ".01",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "2.89",
							y: ".052",
							fill: "#8b4e21",
							fontFamily: "monospace",
							fontSize: ".16",
							children: "HB"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M4.56-.32h.61q.167 0 .167.17v.3q0 .17-.167.17h-.61z",
							fill: fill("rubber")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "3.64",
							y: "-.36",
							width: ".98",
							height: ".72",
							rx: ".054",
							fill: fill("metal")
						}),
						[
							3.69,
							3.84,
							3.96,
							4.24,
							4.36,
							4.54
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: `M${x}-.34v.68`,
							stroke: "#716a7c",
							strokeWidth: ".021",
							opacity: ".7"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: `M${x + .023}-.33v.66`,
							stroke: "#f5ecff",
							strokeWidth: ".015",
							opacity: ".76"
						})] }, x))
					]
				})
			})
		})]
	});
}
var categories = [
	{
		title: "Visual Inspection",
		question: "Look it over.",
		focus: "whole",
		description: "Before you write a word, see what a quick look can tell you about the pencil.",
		checks: [
			"Does the pencil look straight?",
			"Is the body free of cracks and splinters?",
			"Is the graphite centered in the wood?"
		],
		principle: "Static testing",
		insight: "You can spot problems before opening an app, just by looking at its design. Could you find a missing button in a sketch of a screen?"
	},
	{
		title: "Dimensions",
		question: "Is it the right size?",
		focus: "length",
		description: "Look at the length and width. Having an agreed size makes it easier to tell what fits.",
		checks: [
			"Does the length match what the maker lists?",
			"Is the body the same width along its straight sides?",
			"Does it fit a standard sharpener?"
		],
		principle: "Requirements testing",
		insight: "If an app says a name can have up to 30 letters, you have something specific to check. ‘It should fit’ is harder to test."
	},
	{
		title: "Weight",
		question: "Does it feel balanced?",
		focus: "balance",
		description: "Picture picking it up. A pencil can write perfectly and still feel awkward in your hand.",
		checks: [
			"Is it light enough to hold comfortably?",
			"Does it feel balanced in your grip?",
			"Would it stay comfortable after a few minutes?"
		],
		principle: "Non-functional testing",
		insight: "An app might show the right answer but take ages to load it. How well something works matters as much as whether it works."
	},
	{
		title: "Material",
		question: "What’s it made of?",
		focus: "wood",
		description: "Look where the paint ends. The wood holds the graphite in place and keeps it from wobbling.",
		checks: [
			"Does the exposed wood look solid?",
			"Is it free of knots or gaps?",
			"Does the graphite sit firmly in the wood?"
		],
		principle: "Component testing",
		insight: "Check the pieces on their own before trying the whole thing. You could test a date picker before adding it to a booking page."
	},
	{
		title: "Paint Quality",
		question: "Will the finish hold up?",
		focus: "finish",
		description: "Look along the painted barrel. Good paint looks even and stays put when you handle it.",
		checks: [
			"Does the paint cover the body evenly?",
			"Does your hand stay clean if you rub it gently?",
			"Does the paint stay put in normal use?"
		],
		principle: "Quality attributes",
		insight: "Small details shape the experience. A page can work and still be hard to read if its colors don’t have enough contrast."
	},
	{
		title: "Graphite Quality",
		question: "Does it make a mark?",
		focus: "point",
		demo: "write",
		description: "Zoom in on the graphite. A clear mark is the pencil’s most basic promise.",
		checks: [
			"Does it leave the mark you expect?",
			"Does a light stroke leave an even line?",
			"Does the point hold up to normal use?"
		],
		principle: "Functional testing",
		insight: "Start with the main job. If you tap Save in a notes app, does your note actually save?"
	},
	{
		title: "Sharpening",
		question: "Does it sharpen cleanly?",
		focus: "sharpening",
		description: "Look at where the wood meets the point. This is what the pencil and sharpener have to get right together.",
		checks: [
			"Does the wood sharpen without splitting?",
			"Does the point come out centered and usable?",
			"Would the graphite stay firm after another sharpening?"
		],
		principle: "Integration testing",
		insight: "Two things can work separately but fail together. Does your calendar correctly open a meeting link from your email?"
	},
	{
		title: "Writing Performance",
		question: "Can you write a note?",
		focus: "point",
		demo: "write",
		description: "Try the job you bought the pencil for: writing a few words on ordinary paper.",
		checks: [
			"Are the letters clear enough to read?",
			"Does the pencil move smoothly across the page?",
			"Can you control how light or dark the marks are?"
		],
		principle: "End-to-end testing",
		insight: "Try a task from start to finish. In a notes app, that means writing a note, saving it, and finding it again later."
	},
	{
		title: "Eraser Performance",
		question: "Can you undo a mistake?",
		focus: "eraser",
		demo: "erase",
		description: "Switch ends and look at the eraser. A good pencil helps you fix a mistake without making a new one.",
		checks: [
			"Can the eraser lift an ordinary pencil mark?",
			"Does the paper stay intact when you erase?",
			"Does the eraser stay attached as you rub?"
		],
		principle: "Recovery testing",
		insight: "Mistakes happen in apps, too. If you delete the wrong photo, can you get it back without losing anything else?"
	},
	{
		title: "Durability",
		question: "Will it last?",
		focus: "joint",
		description: "Look at the metal band that holds the eraser. Parts that look fine at first can loosen with everyday use.",
		checks: [
			"Would the body stay intact with everyday use?",
			"Does the metal band stay firmly attached?",
			"Would the pencil still write well as it gets shorter?"
		],
		principle: "Endurance testing",
		insight: "Some problems only show up over time. An app that’s quick at first might slow down after you’ve used it all day."
	},
	{
		title: "Drop Test",
		question: "What if it slips?",
		focus: "drop",
		demo: "drop",
		description: "Imagine it falling from a desk. The point is easy to spot, but a break inside the wood might only show up when you write.",
		checks: [
			"Would the body stay in one piece?",
			"Would the graphite still write afterward?",
			"Would the eraser and its band stay attached?"
		],
		principle: "Resilience testing",
		insight: "An app might lose its internet connection. Would your work still be there when it reconnects?"
	},
	{
		title: "Stress Test",
		question: "What if you press too hard?",
		focus: "point",
		demo: "snap",
		description: "Imagine going past normal writing pressure. The point is where you’d notice trouble first. There’s no need to break your pencil.",
		checks: [
			"Would the point take a firmer stroke without snapping?",
			"Would several firm strokes make similar marks?",
			"If the point failed, would you notice right away?"
		],
		principle: "Stress testing",
		insight: "What happens when far more people try to use an app than it was built for? The goal is to learn how it fails, not to expect it to do the impossible."
	},
	{
		title: "Boundary Testing",
		question: "Where’s the limit?",
		focus: "grip",
		description: "Imagine the shortest pencil you could still hold. Now picture one a little shorter. Can you still use it?",
		checks: [
			"Could you still write at the shortest comfortable length?",
			"Does a very light stroke still leave a mark?",
			"Can a slightly blunt point still write?"
		],
		principle: "Boundary testing",
		insight: "If a field holds 30 letters, try 29, 30, and 31. Checking both sides of the limit catches mistakes you’d miss in the middle."
	},
	{
		title: "Negative Testing",
		question: "What if you use it wrong?",
		focus: "point",
		description: "Think about trying the point on a glossy surface instead of paper. Not every use is meant to work.",
		checks: [
			"Does the point leave little or no mark on a glossy surface, as expected?",
			"Would permanent ink stay put if you tried the eraser on it?",
			"Can you try writing with a blunt point without damaging the wood?"
		],
		principle: "Negative testing",
		insight: "If you type letters into a phone-number field, the app should explain what it needs. Sometimes rejecting something is the right result."
	},
	{
		title: "Packaging",
		question: "Is it ready to hand over?",
		focus: "box",
		description: "Look at the box, not just the pencil. It should protect what’s inside and tell you what you’re getting.",
		checks: [
			"Does the carton cover the point?",
			"Does the label describe what’s inside?",
			"Could you open the box without damaging the pencil?"
		],
		principle: "Acceptance testing",
		insight: "A finished app needs to meet the people’s needs it was built for. Ask someone to try the actual task they want to do, not just click each button."
	},
	{
		title: "Transportation",
		question: "Will it arrive in one piece?",
		focus: "shipping",
		description: "Look at the closed end of the box. Imagine the pencil moving around on its way to you.",
		checks: [
			"Would the package stay shut in ordinary handling?",
			"Would it keep the pencil from sliding around?",
			"Would the pencil still write when you unpack it?"
		],
		principle: "Deployment testing",
		insight: "An app that works on its maker’s computer still has to reach yours. Can you install or update it and then open it successfully?"
	},
	{
		title: "Environmental Testing",
		question: "What if the room changes?",
		focus: "finish",
		description: "Imagine using the pencil in a cool room, a warm room, or with slightly damp hands. Keep it to everyday conditions.",
		checks: [
			"Would it write in a cool room?",
			"Would the body stay solid in a warm room?",
			"Would the paint stay put with slightly damp hands?"
		],
		principle: "Compatibility testing",
		insight: "Try the same app on a phone, a laptop, and different browsers. It shouldn’t only work in the setup where it was built."
	},
	{
		title: "Safety",
		question: "Could it hurt someone?",
		focus: "joint",
		description: "Look where the metal band meets the wood. Think about rough edges and small pieces that could come loose.",
		checks: [
			"Is the band free of sharp edges?",
			"Is the wood free of splinters where you’d hold it?",
			"Would any small detachable parts come with a clear warning?"
		],
		principle: "Risk-based testing",
		insight: "Test the most serious problems first. Losing someone’s work matters more than a slightly crooked button."
	},
	{
		title: "User Experience",
		question: "Is it easy to use?",
		focus: "grip",
		description: "Picture handing it to a new user. It should feel natural to hold and easy to understand.",
		checks: [
			"Does the grip feel comfortable?",
			"Can you find and read the grade on the barrel?",
			"Could a new user figure out how to write and erase?"
		],
		principle: "Usability testing",
		insight: "Watch someone use an app without helping. The spots where they pause or get stuck tell you more than a list of working buttons."
	},
	{
		title: "Reliability",
		question: "Will it work next time?",
		focus: "sharpening",
		description: "Try the same job again. After sharpening, you still expect the pencil to write as well as it did before.",
		checks: [
			"Do repeated strokes look about the same?",
			"Would the pencil still write well after another sharpening?",
			"Does the eraser work about as well the next time?"
		],
		principle: "Regression testing",
		insight: "After changing an app, repeat a few checks that used to work. Improving one thing can accidentally break another."
	},
	{
		title: "Exploratory Testing",
		question: "What haven’t you tried?",
		focus: "whole",
		description: "Zoom back out and follow your curiosity. Pick one thing the checklist hasn’t already shown you.",
		checks: [
			"Can you shade evenly by holding the point at an angle?",
			"Does it behave similarly on two kinds of paper?",
			"Can you think of a new check based on what you noticed?"
		],
		principle: "Exploratory testing",
		insight: "Follow surprises instead of sticking to a script. If something feels odd in an app, try it again in a slightly different way to learn why."
	}
];
var testStops = [
	{
		part: "barrel",
		label: "Barrel",
		step: 4
	},
	{
		part: "eraser",
		label: "Eraser",
		step: 8
	},
	{
		part: "point",
		label: "Point",
		step: 5
	},
	{
		part: "box",
		label: "Box",
		step: 14
	}
];
function isComplete(results, checkCount) {
	return results.length === checkCount && Array.from(results).every(Boolean);
}
function getCompletedTests(results) {
	return categories.map((category, index) => isComplete(results[index] ?? [], category.checks.length));
}
function getSummary(results) {
	const values = Object.values(results).flat();
	return {
		passed: values.filter((value) => value === "pass").length,
		failed: values.filter((value) => value === "fail").length
	};
}
var stopIcons = {
	barrel: Layers2,
	eraser: Eraser,
	point: Pencil,
	box: Box
};
var keyTurns = /* @__PURE__ */ new Map([
	["ArrowUp", ["x", .13]],
	["ArrowDown", ["x", -.13]],
	["ArrowLeft", ["y", -.13]],
	["ArrowRight", ["y", .13]],
	["q", ["z", .13]],
	["e", ["z", -.13]]
]);
function PencilStage({ step, focus, demo, showWhole, onToggleWhole, onSelectTest }) {
	const view = showWhole ? "whole" : focus;
	const helpId = (0, import_react.useId)();
	const canvas = (0, import_react.useRef)(null);
	const renderer = (0, import_react.useRef)(null);
	const latestView = (0, import_react.useRef)(view);
	const pointers = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [live, setLive] = (0, import_react.useState)(false);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [playback, setPlayback] = (0, import_react.useState)(null);
	const demoInfo = demo ? pencilDemos[demo] : null;
	const showingDemo = live && playback !== null && demoInfo !== null;
	const focusText = `${pencilViews[view].label}: a yellow wooden pencil with a graphite point, silver band, and pink eraser${hasPencilBox(view) ? ", beside its labeled cardboard box" : ""}.`;
	(0, import_react.useEffect)(() => {
		latestView.current = view;
		renderer.current?.focus(view);
		setPlayback(null);
	}, [step, view]);
	(0, import_react.useEffect)(() => {
		const node = canvas.current;
		if (!node || !window.WebGL2RenderingContext || !window.ResizeObserver) return;
		let cancelled = false;
		function wheel(event) {
			if (event.ctrlKey || !event.cancelable || !event.deltaY) return;
			const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 380 : 1;
			const distance = Math.max(-220, Math.min(220, event.deltaY * units));
			if (renderer.current?.zoom(Math.exp(-distance * .0024))) event.preventDefault();
		}
		import("./pencil-renderer-dHzmq7dW.mjs").then(({ mountPencil }) => {
			if (cancelled) return;
			renderer.current = mountPencil(node, latestView.current, () => setLive(false));
			node.addEventListener("wheel", wheel, { passive: false });
			setLive(true);
		}).catch(() => {});
		return () => {
			cancelled = true;
			node.removeEventListener("wheel", wheel);
			renderer.current?.dispose();
			renderer.current = null;
		};
	}, []);
	function resetView() {
		renderer.current?.focus(view);
		setPlayback(null);
	}
	function playDemo() {
		if (!demo || !renderer.current) return;
		setPlayback("playing");
		renderer.current.play(demo, () => setPlayback("finished"));
	}
	function startDrag(event) {
		if (!live || event.button !== 0 || pointers.current.size >= 2) return;
		pointers.current.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		event.currentTarget.setPointerCapture(event.pointerId);
		setDragging(true);
	}
	function moveDrag(event) {
		const previous = pointers.current.get(event.pointerId);
		if (!previous) return;
		const x = event.clientX;
		const y = event.clientY;
		pointers.current.set(event.pointerId, {
			x,
			y
		});
		const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
		if (other) {
			const before = Math.hypot(previous.x - other.x, previous.y - other.y);
			const after = Math.hypot(x - other.x, y - other.y);
			if (before > 8 && after > 8) {
				renderer.current?.zoom(after / before);
				const angle = Math.atan2(previous.y - other.y, previous.x - other.x) - Math.atan2(y - other.y, x - other.x);
				renderer.current?.rotate("z", Math.atan2(Math.sin(angle), Math.cos(angle)));
			}
		} else if (event.shiftKey) renderer.current?.rotate("z", (previous.x - x) * .012);
		else {
			renderer.current?.rotate("y", (x - previous.x) * .012);
			renderer.current?.rotate("x", (y - previous.y) * .012);
		}
	}
	function endDrag(event) {
		pointers.current.delete(event.pointerId);
		if (!pointers.current.size) setDragging(false);
	}
	function keyDown(event) {
		if (!live || event.altKey || event.metaKey || event.ctrlKey) return;
		const turn = keyTurns.get(event.key) ?? keyTurns.get(event.key.toLowerCase());
		if (turn && !showingDemo) renderer.current?.rotate(...turn);
		else if (event.key === "+" || event.key === "=") renderer.current?.zoom(1.18);
		else if (event.key === "-" || event.key === "_") renderer.current?.zoom(1 / 1.18);
		else if (event.key === "Home" || event.key === "Escape" && showingDemo) resetView();
		else return;
		event.preventDefault();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "specimen",
		"aria-label": "Pencil viewer",
		"data-live": live,
		"data-demo": showingDemo,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "specimen-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "specimen-ident",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "specimen-index",
						children: "01"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "The specimen" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HB graphite pencil" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "specimen-head-actions",
					children: [live && demoInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "specimen-demo",
						onClick: playDemo,
						"aria-label": showingDemo ? `Replay: ${demoInfo.label}` : void 0,
						children: [showingDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {
							size: 13,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							size: 13,
							"aria-hidden": "true"
						}), showingDemo ? "Replay" : demoInfo.button]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "viewer-badge",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), live ? "3D VIEW" : "PENCIL VIEW"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "specimen-marks",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "specimen-plot",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "specimen-viewport",
				role: live ? void 0 : "img",
				"aria-label": live ? void 0 : focusText,
				children: [!live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilIllustration, { focus: view }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvas,
					"aria-hidden": live ? void 0 : true,
					"aria-label": showingDemo ? demoInfo.label : focusText,
					"aria-describedby": live ? helpId : void 0,
					tabIndex: live ? 0 : -1,
					className: "specimen-canvas",
					"data-dragging": dragging,
					onPointerDown: startDrag,
					onPointerMove: moveDrag,
					onPointerUp: endDrag,
					onPointerCancel: endDrag,
					onLostPointerCapture: endDrag,
					onKeyDown: keyDown
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				id: helpId,
				children: showingDemo ? "Use plus and minus to zoom, or Escape to return to the pencil." : "Drag or use the arrow keys to rotate. Shift-drag or press Q or E to turn clockwise or counterclockwise. Scroll, pinch, or press plus or minus to zoom. Home resets the view."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Tests by pencil part",
				className: "specimen-stops",
				children: testStops.map(({ part, label, step: destination }) => {
					const Icon = stopIcons[part];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `specimen-stop stop-${part}`,
						"aria-current": step === destination ? "step" : void 0,
						onClick: () => {
							if (step === destination && !showWhole) resetView();
							onSelectTest(destination);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							size: 14,
							"aria-hidden": "true"
						}), label]
					}, part);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "specimen-foot",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "focus-label",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
						size: 17,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: showingDemo ? playback === "finished" ? "WHAT HAPPENED" : "WATCH THE TEST" : "IN FOCUS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: showingDemo ? playback === "finished" ? demoInfo.result : demoInfo.label : pencilViews[view].label })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "specimen-tools",
					children: [live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => renderer.current?.rotate("z", -Math.PI / 6),
						disabled: showingDemo,
						"aria-label": "Rotate pencil clockwise",
						title: "Rotate clockwise (Z axis)",
						className: "tool-button",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {
							size: 16,
							"aria-hidden": "true"
						})
					}), showingDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: resetView,
						className: "tool-button tool-fit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
							size: 16,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to pencil" })]
					}) : focus !== "whole" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onToggleWhole,
						className: "tool-button tool-fit",
						children: [showWhole ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
							size: 16,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {
							size: 15,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showWhole ? "Refocus" : "See whole pencil" })]
					}) : live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "drag-hint",
						title: "Shift-drag to roll. On touch screens, pinch to zoom and twist to roll.",
						children: "Drag to rotate · Scroll to zoom"
					})]
				})]
			})
		]
	});
}
var firstStep = categories[0];
var number = (value) => String(value).padStart(2, "0");
function Index() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [results, setResults] = (0, import_react.useState)({});
	const [showWhole, setShowWhole] = (0, import_react.useState)(false);
	const [showSummary, setShowSummary] = (0, import_react.useState)(false);
	const testTitle = (0, import_react.useRef)(null);
	const summaryTitle = (0, import_react.useRef)(null);
	const focusAfterNavigation = (0, import_react.useRef)(null);
	const category = categories[step] ?? firstStep;
	const answers = results[step] ?? [];
	const completed = getCompletedTests(results);
	const completedCount = completed.filter(Boolean).length;
	const done = completedCount === categories.length;
	const isLast = step === categories.length - 1;
	const totals = getSummary(results);
	(0, import_react.useEffect)(() => {
		const navigation = focusAfterNavigation.current;
		if (!navigation) return;
		focusAfterNavigation.current = null;
		if (navigation === "view") window.scrollTo(0, 0);
		(showSummary ? summaryTitle : testTitle).current?.focus({ preventScroll: true });
	}, [step, showSummary]);
	function goToTest(next, focusHeading = true) {
		focusAfterNavigation.current = showSummary ? "view" : focusHeading && step !== next ? "test" : null;
		setStep(next);
		setShowWhole(false);
		setShowSummary(false);
	}
	function record(check, value) {
		setResults((previous) => {
			const updated = Array.from({ length: category.checks.length }, (_, i) => previous[step]?.[i]);
			updated[check] = value;
			return {
				...previous,
				[step]: updated
			};
		});
	}
	function review() {
		focusAfterNavigation.current = "view";
		setShowSummary(true);
	}
	function next() {
		if (!completed[step]) return;
		if (!isLast) goToTest(step + 1);
		else if (done) review();
		else goToTest(completed.findIndex((complete) => !complete));
	}
	function reset() {
		setResults({});
		goToTest(0);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pencil-lab",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "lab-header",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lab-shell lab-header-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lab-brand",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
								className: "lab-intro",
								"aria-labelledby": "lab-title",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									id: "lab-title",
									children: ["How to test a ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "pencil" })]
								}) })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "lab-header-caption",
							children: "Learn how software testing works with something you already know"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lab-header-results",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "lab-progress",
								role: "status",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
									size: 15,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
										completedCount,
										" / ",
										categories.length
									] }),
									" ",
									"tests done"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "lab-review",
								type: "button",
								onClick: showSummary ? () => goToTest(step) : review,
								children: showSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
									size: 14,
									"aria-hidden": "true"
								}), " Back to test"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["View summary ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 14,
									"aria-hidden": "true"
								})] })
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "lab-shell lab-main",
				children: showSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lab-summary",
					"aria-labelledby": "summary-title",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lab-eyebrow",
							children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 15,
								"aria-hidden": "true"
							}), " FIELD NOTES COMPLETE"] }) : "FIELD NOTES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "summary-title",
							ref: summaryTitle,
							tabIndex: -1,
							children: done ? "That’s how you test a pencil." : "Lab summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: totals.passed + totals.failed === 0 ? "Your answers will appear here as you work through the tests." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							totals.passed,
							" ",
							totals.passed === 1 ? "check" : "checks",
							" went as expected.",
							" ",
							totals.failed,
							" didn’t. Finding an issue is a useful result, not a wrong answer."
						] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: "software-note",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "software-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
									size: 16,
									"aria-hidden": "true"
								}), " TAKE IT WITH YOU"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pick one thing an app should do. Try it normally, at its limit, and in an unexpected way." })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lab-summary-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "summary-notes-title",
								children: "Your notes, test by test"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "lab-back",
								type: "button",
								onClick: reset,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
									size: 16,
									"aria-hidden": "true"
								}), " Start over"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "lab-summary-table",
							"aria-labelledby": "summary-notes-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Question"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Your answer"
							})] }) }), categories.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "rowgroup",
								colSpan: 2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "lab-summary-test",
									type: "button",
									onClick: () => goToTest(index),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: number(index + 1)
										}),
										item.title,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
											size: 14,
											"aria-hidden": "true"
										})
									]
								})
							}) }), item.checks.map((question, check) => {
								const answer = results[index]?.[check];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "row",
									children: question
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									"data-result": answer,
									children: answer === "pass" ? "Yes" : answer === "fail" ? "No" : "Not answered"
								})] }, question);
							})] }, item.title))]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "lab-intro",
					"aria-labelledby": "lab-title"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lab-workspace",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilStage, {
						step,
						focus: category.focus,
						demo: category.demo,
						showWhole,
						onToggleWhole: () => setShowWhole((whole) => !whole),
						onSelectTest: goToTest
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "test-panel",
						"aria-labelledby": "test-title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "test-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "test-kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number(step + 1) }), category.title]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "test-picker",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
											size: 14,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All tests" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 13,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											"aria-label": "Choose a test",
											value: step,
											onChange: (event) => goToTest(Number(event.target.value), false),
											children: categories.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: index,
												children: [
													number(index + 1),
													" · ",
													item.title,
													completed[index] ? " ✓" : ""
												]
											}, item.title))
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "test-title",
								ref: testTitle,
								tabIndex: -1,
								children: category.question
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "test-description",
								children: category.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "check-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What do you notice?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									answers.filter(Boolean).length,
									" of ",
									category.checks.length,
									" checked"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "lab-checks",
								children: category.checks.map((check, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "lab-check",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "check-text",
										id: `check-${index}`,
										children: check
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "check-choices",
										role: "group",
										"aria-labelledby": `check-${index}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-answer": "yes",
											"aria-pressed": answers[index] === "pass",
											onClick: () => record(index, "pass"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 13,
												"aria-hidden": "true"
											}), " Yes"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-answer": "no",
											"aria-pressed": answers[index] === "fail",
											onClick: () => record(index, "fail"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
												size: 13,
												"aria-hidden": "true"
											}), " No"]
										})]
									})]
								}, check))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "software-note",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "software-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 17,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "software-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "IN SOFTWARE" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: category.principle }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: category.insight })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "compact-note",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 14,
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["In software: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: category.principle })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 14,
										"aria-hidden": "true"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "compact-note-body",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "compact-note-context",
										children: category.description
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: category.insight })]
								})]
							}, step),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "test-controls",
								"aria-label": "Test navigation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "lab-back",
									type: "button",
									disabled: step === 0,
									onClick: () => goToTest(step - 1),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
										size: 15,
										"aria-hidden": "true"
									}), " Previous"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "lab-primary",
									type: "button",
									disabled: !completed[step],
									onClick: next,
									title: completed[step] ? void 0 : "Mark each check to continue",
									children: [isLast ? done ? "See results" : "Next unfinished test" : "Next test", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										"aria-hidden": "true"
									})]
								})]
							})
						]
					})]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "lab-shell lab-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {}) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lab-footer-mark",
					children: "Javad Alizadeh"
				})]
			})
		]
	});
}
//#endregion
export { Index as component };
