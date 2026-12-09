// Positions are in model space, along the pencil from the point (−X) to the eraser (+X).
export const pencilViews = {
  whole: { label: "Whole pencil", x: 0, y: 0, zoom: 1 },
  length: { label: "End to end", x: 0, y: 0, zoom: 1.16 },
  balance: { label: "Center of the pencil", x: 0, y: 0, zoom: 1.73 },
  wood: { label: "Exposed wood", x: -4.23, y: 0, zoom: 3.15 },
  finish: { label: "Painted barrel", x: 1.28, y: 0, zoom: 3.1 },
  point: { label: "Graphite point", x: -4.86, y: 0, zoom: 3.65 },
  sharpening: { label: "Wood and graphite", x: -4.39, y: 0, zoom: 2.72 },
  eraser: { label: "Eraser and metal band", x: 4.54, y: 0, zoom: 3.42 },
  joint: { label: "Metal band", x: 4.04, y: 0, zoom: 3.62 },
  drop: { label: "Point and casing", x: -3.77, y: 0, zoom: 1.92 },
  grip: { label: "Where you hold it", x: -2.86, y: 0, zoom: 2.54 },
  box: { label: "Pencil box and label", x: 0.7, y: 1.05, zoom: 1.48 },
  shipping: { label: "Closed pencil box", x: -2.8, y: 1.05, zoom: 1.93 },
} as const;

export type PencilFocus = keyof typeof pencilViews;

export function hasPencilBox(focus: PencilFocus) {
  return focus === "box" || focus === "shipping";
}
