export const pencilDemos = {
  write: {
    button: "Show writing",
    label: "Making a mark",
    result: "The graphite leaves a line.",
    duration: 3500,
  },
  erase: {
    button: "Show erasing",
    label: "Erasing a mark",
    result: "The mark fades to a trace.",
    duration: 4050,
  },
  snap: {
    button: "Show the snap",
    label: "Pressing too hard",
    result: "The point snaps; the line stops.",
    duration: 3000,
  },
  drop: {
    button: "Show the drop",
    label: "Dropping the pencil",
    result: "It bounces. Will it still write?",
    duration: 2400,
  },
} as const;

export type PencilDemo = keyof typeof pencilDemos;
