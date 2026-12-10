import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { WELCOME_DISMISSED_KEY } from "@/components/lab-welcome";
import { categories } from "@/lib/pencil-tests";
import { Route } from "@/routes/index";

const Lab = Route.options.component!;
const inspection = categories[0]!;
const dimensions = categories[1]!;

function headerButton(name: string) {
  return within(screen.getByRole("banner")).getByRole("button", { name });
}

function openSummary() {
  fireEvent.click(headerButton("View summary"));
  return within(screen.getByRole("table", { name: "Your notes, test by test" }));
}

function answerButton(question: string, answer: "Yes" | "No") {
  return within(screen.getByRole("group", { name: question })).getByRole("button", {
    name: answer,
  });
}

function answerCell(table: ReturnType<typeof openSummary>, question: string) {
  return within(table.getByText(question, { selector: "th" }).closest("tr")!).getByRole("cell");
}

describe("Lab summary", () => {
  beforeEach(() => window.localStorage.setItem(WELCOME_DISMISSED_KEY, "1"));

  it("opens before any tests are complete and lists every check in order", () => {
    render(<Lab />);

    const table = openSummary();
    const questions = categories.flatMap((category) => category.checks);

    expect(screen.getByRole("heading", { name: "Lab summary" })).toHaveFocus();
    expect(
      table
        .getAllByRole("rowheader")
        .filter((header) => header.getAttribute("scope") === "row")
        .map((header) => header.textContent),
    ).toEqual(questions);
    expect(table.getAllByRole("cell").map((cell) => cell.textContent)).toEqual(
      questions.map(() => "Not answered"),
    );
  });

  it("pairs each check with its answer and lets you resume or revisit a test", () => {
    render(<Lab />);

    fireEvent.click(answerButton(inspection.checks[2], "No"));
    fireEvent.change(screen.getByRole("combobox", { name: "Choose a test" }), {
      target: { value: "1" },
    });
    fireEvent.click(answerButton(dimensions.checks[0], "Yes"));

    let table = openSummary();
    expect(answerCell(table, inspection.checks[2])).toHaveTextContent(/^No$/);
    expect(answerCell(table, dimensions.checks[0])).toHaveTextContent(/^Yes$/);
    expect(answerCell(table, inspection.checks[0])).toHaveTextContent(/^Not answered$/);

    fireEvent.click(headerButton("Back to test"));
    expect(screen.getByRole("heading", { name: dimensions.question })).toHaveFocus();
    expect(answerButton(dimensions.checks[0], "Yes")).toHaveAttribute("aria-pressed", "true");

    table = openSummary();
    fireEvent.click(table.getByRole("button", { name: inspection.title }));
    expect(screen.getByRole("heading", { name: inspection.question })).toHaveFocus();
    expect(answerButton(inspection.checks[2], "No")).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(answerButton(inspection.checks[2], "Yes"));
    expect(answerCell(openSummary(), inspection.checks[2])).toHaveTextContent(/^Yes$/);
  });
});
