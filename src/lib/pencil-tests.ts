import type { PencilDemo } from "./pencil-demos";
import type { PencilFocus } from "./pencil-views";

export type TestResult = "pass" | "fail";
export type TestAnswers = (TestResult | undefined)[];
export type JourneyAnswers = Record<number, TestAnswers>;

type TestCategory = {
  title: string;
  question: string;
  focus: PencilFocus;
  demo?: PencilDemo;
  description: string;
  checks: [string, string, string];
  principle: string;
  insight: string;
};

export const categories: TestCategory[] = [
  {
    title: "Visual Inspection",
    question: "Look it over.",
    focus: "whole",
    description: "Before you write a word, see what a quick look can tell you about the pencil.",
    checks: [
      "Does the pencil look straight?",
      "Is the body free of cracks and splinters?",
      "Is the graphite centered in the wood?",
    ],
    principle: "Static testing",
    insight:
      "You can spot problems before opening an app, just by looking at its design. Could you find a missing button in a sketch of a screen?",
  },
  {
    title: "Dimensions",
    question: "Is it the right size?",
    focus: "length",
    description:
      "Look at the length and width. Having an agreed size makes it easier to tell what fits.",
    checks: [
      "Does the length match what the maker lists?",
      "Is the body the same width along its straight sides?",
      "Does it fit a standard sharpener?",
    ],
    principle: "Requirements testing",
    insight:
      "If an app says a name can have up to 30 letters, you have something specific to check. ‘It should fit’ is harder to test.",
  },
  {
    title: "Weight",
    question: "Does it feel balanced?",
    focus: "balance",
    description:
      "Picture picking it up. A pencil can write perfectly and still feel awkward in your hand.",
    checks: [
      "Is it light enough to hold comfortably?",
      "Does it feel balanced in your grip?",
      "Would it stay comfortable after a few minutes?",
    ],
    principle: "Non-functional testing",
    insight:
      "An app might show the right answer but take ages to load it. How well something works matters as much as whether it works.",
  },
  {
    title: "Material",
    question: "What’s it made of?",
    focus: "wood",
    description:
      "Look where the paint ends. The wood holds the graphite in place and keeps it from wobbling.",
    checks: [
      "Does the exposed wood look solid?",
      "Is it free of knots or gaps?",
      "Does the graphite sit firmly in the wood?",
    ],
    principle: "Component testing",
    insight:
      "Check the pieces on their own before trying the whole thing. You could test a date picker before adding it to a booking page.",
  },
  {
    title: "Paint Quality",
    question: "Will the finish hold up?",
    focus: "finish",
    description:
      "Look along the painted barrel. Good paint looks even and stays put when you handle it.",
    checks: [
      "Does the paint cover the body evenly?",
      "Does your hand stay clean if you rub it gently?",
      "Does the paint stay put in normal use?",
    ],
    principle: "Quality attributes",
    insight:
      "Small details shape the experience. A page can work and still be hard to read if its colors don’t have enough contrast.",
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
      "Does the point hold up to normal use?",
    ],
    principle: "Functional testing",
    insight:
      "Start with the main job. If you tap Save in a notes app, does your note actually save?",
  },
  {
    title: "Sharpening",
    question: "Does it sharpen cleanly?",
    focus: "sharpening",
    description:
      "Look at where the wood meets the point. This is what the pencil and sharpener have to get right together.",
    checks: [
      "Does the wood sharpen without splitting?",
      "Does the point come out centered and usable?",
      "Would the graphite stay firm after another sharpening?",
    ],
    principle: "Integration testing",
    insight:
      "Two things can work separately but fail together. Does your calendar correctly open a meeting link from your email?",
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
      "Can you control how light or dark the marks are?",
    ],
    principle: "End-to-end testing",
    insight:
      "Try a task from start to finish. In a notes app, that means writing a note, saving it, and finding it again later.",
  },
  {
    title: "Eraser Performance",
    question: "Can you undo a mistake?",
    focus: "eraser",
    demo: "erase",
    description:
      "Switch ends and look at the eraser. A good pencil helps you fix a mistake without making a new one.",
    checks: [
      "Can the eraser lift an ordinary pencil mark?",
      "Does the paper stay intact when you erase?",
      "Does the eraser stay attached as you rub?",
    ],
    principle: "Recovery testing",
    insight:
      "Mistakes happen in apps, too. If you delete the wrong photo, can you get it back without losing anything else?",
  },
  {
    title: "Durability",
    question: "Will it last?",
    focus: "joint",
    description:
      "Look at the metal band that holds the eraser. Parts that look fine at first can loosen with everyday use.",
    checks: [
      "Would the body stay intact with everyday use?",
      "Does the metal band stay firmly attached?",
      "Would the pencil still write well as it gets shorter?",
    ],
    principle: "Endurance testing",
    insight:
      "Some problems only show up over time. An app that’s quick at first might slow down after you’ve used it all day.",
  },
  {
    title: "Drop Test",
    question: "What if it slips?",
    focus: "drop",
    demo: "drop",
    description:
      "Imagine it falling from a desk. The point is easy to spot, but a break inside the wood might only show up when you write.",
    checks: [
      "Would the body stay in one piece?",
      "Would the graphite still write afterward?",
      "Would the eraser and its band stay attached?",
    ],
    principle: "Resilience testing",
    insight:
      "An app might lose its internet connection. Would your work still be there when it reconnects?",
  },
  {
    title: "Stress Test",
    question: "What if you press too hard?",
    focus: "point",
    demo: "snap",
    description:
      "Imagine going past normal writing pressure. The point is where you’d notice trouble first. There’s no need to break your pencil.",
    checks: [
      "Would the point take a firmer stroke without snapping?",
      "Would several firm strokes make similar marks?",
      "If the point failed, would you notice right away?",
    ],
    principle: "Stress testing",
    insight:
      "What happens when far more people try to use an app than it was built for? The goal is to learn how it fails, not to expect it to do the impossible.",
  },
  {
    title: "Boundary Testing",
    question: "Where’s the limit?",
    focus: "grip",
    description:
      "Imagine the shortest pencil you could still hold. Now picture one a little shorter. Can you still use it?",
    checks: [
      "Could you still write at the shortest comfortable length?",
      "Does a very light stroke still leave a mark?",
      "Can a slightly blunt point still write?",
    ],
    principle: "Boundary testing",
    insight:
      "If a field holds 30 letters, try 29, 30, and 31. Checking both sides of the limit catches mistakes you’d miss in the middle.",
  },
  {
    title: "Negative Testing",
    question: "What if you use it wrong?",
    focus: "point",
    description:
      "Think about trying the point on a glossy surface instead of paper. Not every use is meant to work.",
    checks: [
      "Does the point leave little or no mark on a glossy surface, as expected?",
      "Would permanent ink stay put if you tried the eraser on it?",
      "Can you try writing with a blunt point without damaging the wood?",
    ],
    principle: "Negative testing",
    insight:
      "If you type letters into a phone-number field, the app should explain what it needs. Sometimes rejecting something is the right result.",
  },
  {
    title: "Packaging",
    question: "Is it ready to hand over?",
    focus: "box",
    description:
      "Look at the box, not just the pencil. It should protect what’s inside and tell you what you’re getting.",
    checks: [
      "Does the carton cover the point?",
      "Does the label describe what’s inside?",
      "Could you open the box without damaging the pencil?",
    ],
    principle: "Acceptance testing",
    insight:
      "A finished app needs to meet the people’s needs it was built for. Ask someone to try the actual task they want to do, not just click each button.",
  },
  {
    title: "Transportation",
    question: "Will it arrive in one piece?",
    focus: "shipping",
    description:
      "Look at the closed end of the box. Imagine the pencil moving around on its way to you.",
    checks: [
      "Would the package stay shut in ordinary handling?",
      "Would it keep the pencil from sliding around?",
      "Would the pencil still write when you unpack it?",
    ],
    principle: "Deployment testing",
    insight:
      "An app that works on its maker’s computer still has to reach yours. Can you install or update it and then open it successfully?",
  },
  {
    title: "Environmental Testing",
    question: "What if the room changes?",
    focus: "finish",
    description:
      "Imagine using the pencil in a cool room, a warm room, or with slightly damp hands. Keep it to everyday conditions.",
    checks: [
      "Would it write in a cool room?",
      "Would the body stay solid in a warm room?",
      "Would the paint stay put with slightly damp hands?",
    ],
    principle: "Compatibility testing",
    insight:
      "Try the same app on a phone, a laptop, and different browsers. It shouldn’t only work in the setup where it was built.",
  },
  {
    title: "Safety",
    question: "Could it hurt someone?",
    focus: "joint",
    description:
      "Look where the metal band meets the wood. Think about rough edges and small pieces that could come loose.",
    checks: [
      "Is the band free of sharp edges?",
      "Is the wood free of splinters where you’d hold it?",
      "Would any small detachable parts come with a clear warning?",
    ],
    principle: "Risk-based testing",
    insight:
      "Test the most serious problems first. Losing someone’s work matters more than a slightly crooked button.",
  },
  {
    title: "User Experience",
    question: "Is it easy to use?",
    focus: "grip",
    description:
      "Picture handing it to a new user. It should feel natural to hold and easy to understand.",
    checks: [
      "Does the grip feel comfortable?",
      "Can you find and read the grade on the barrel?",
      "Could a new user figure out how to write and erase?",
    ],
    principle: "Usability testing",
    insight:
      "Watch someone use an app without helping. The spots where they pause or get stuck tell you more than a list of working buttons.",
  },
  {
    title: "Reliability",
    question: "Will it work next time?",
    focus: "sharpening",
    description:
      "Try the same job again. After sharpening, you still expect the pencil to write as well as it did before.",
    checks: [
      "Do repeated strokes look about the same?",
      "Would the pencil still write well after another sharpening?",
      "Does the eraser work about as well the next time?",
    ],
    principle: "Regression testing",
    insight:
      "After changing an app, repeat a few checks that used to work. Improving one thing can accidentally break another.",
  },
  {
    title: "Exploratory Testing",
    question: "What haven’t you tried?",
    focus: "whole",
    description:
      "Zoom back out and follow your curiosity. Pick one thing the checklist hasn’t already shown you.",
    checks: [
      "Can you shade evenly by holding the point at an angle?",
      "Does it behave similarly on two kinds of paper?",
      "Can you think of a new check based on what you noticed?",
    ],
    principle: "Exploratory testing",
    insight:
      "Follow surprises instead of sticking to a script. If something feels odd in an app, try it again in a slightly different way to learn why.",
  },
];

export const testStops = [
  { part: "barrel", label: "Barrel", step: 4 },
  { part: "eraser", label: "Eraser", step: 8 },
  { part: "point", label: "Point", step: 5 },
  { part: "box", label: "Box", step: 14 },
] as const;

export function isComplete(results: TestAnswers, checkCount: number): boolean {
  return results.length === checkCount && Array.from(results).every(Boolean);
}

export function getCompletedTests(results: JourneyAnswers) {
  return categories.map((category, index) =>
    isComplete(results[index] ?? [], category.checks.length),
  );
}

export function getSummary(results: JourneyAnswers) {
  const values = Object.values(results).flat();
  return {
    passed: values.filter((value) => value === "pass").length,
    failed: values.filter((value) => value === "fail").length,
  };
}
