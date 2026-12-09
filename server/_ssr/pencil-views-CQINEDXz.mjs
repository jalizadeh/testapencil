//#region node_modules/.nitro/vite/services/ssr/assets/pencil-views-CQINEDXz.js
var pencilDemos = {
	write: {
		button: "Show writing",
		label: "Making a mark",
		result: "The graphite leaves a line.",
		duration: 3500
	},
	erase: {
		button: "Show erasing",
		label: "Erasing a mark",
		result: "The mark fades to a trace.",
		duration: 4050
	},
	snap: {
		button: "Show the snap",
		label: "Pressing too hard",
		result: "The point snaps; the line stops.",
		duration: 3e3
	},
	drop: {
		button: "Show the drop",
		label: "Dropping the pencil",
		result: "It bounces. Will it still write?",
		duration: 2400
	}
};
var pencilViews = {
	whole: {
		label: "Whole pencil",
		x: 0,
		y: 0,
		zoom: 1
	},
	length: {
		label: "End to end",
		x: 0,
		y: 0,
		zoom: 1.16
	},
	balance: {
		label: "Center of the pencil",
		x: 0,
		y: 0,
		zoom: 1.73
	},
	wood: {
		label: "Exposed wood",
		x: -4.23,
		y: 0,
		zoom: 3.15
	},
	finish: {
		label: "Painted barrel",
		x: 1.28,
		y: 0,
		zoom: 3.1
	},
	point: {
		label: "Graphite point",
		x: -4.86,
		y: 0,
		zoom: 3.65
	},
	sharpening: {
		label: "Wood and graphite",
		x: -4.39,
		y: 0,
		zoom: 2.72
	},
	eraser: {
		label: "Eraser and metal band",
		x: 4.54,
		y: 0,
		zoom: 3.42
	},
	joint: {
		label: "Metal band",
		x: 4.04,
		y: 0,
		zoom: 3.62
	},
	drop: {
		label: "Point and casing",
		x: -3.77,
		y: 0,
		zoom: 1.92
	},
	grip: {
		label: "Where you hold it",
		x: -2.86,
		y: 0,
		zoom: 2.54
	},
	box: {
		label: "Pencil box and label",
		x: .7,
		y: 1.05,
		zoom: 1.48
	},
	shipping: {
		label: "Closed pencil box",
		x: -2.8,
		y: 1.05,
		zoom: 1.93
	}
};
function hasPencilBox(focus) {
	return focus === "box" || focus === "shipping";
}
//#endregion
export { pencilDemos as n, pencilViews as r, hasPencilBox as t };
