import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Lightbulb,
  List,
  RotateCcw,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LabWelcome } from "@/components/lab-welcome";
import { PencilStage } from "@/components/pencil-stage";
import {
  categories,
  getCompletedTests,
  getSummary,
  type JourneyAnswers,
  type TestResult,
} from "@/lib/pencil-tests";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pencil Lab — How to test a pencil" },
      {
        name: "description",
        content:
          "Learn how software testing works by exploring one ordinary pencil in 3D. No experience needed.",
      },
      { property: "og:title", content: "Pencil Lab — How to test a pencil" },
      {
        property: "og:description",
        content:
          "An interactive field guide to software testing, starting with something you can hold in your hand.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const firstStep = categories[0]!;
const number = (value: number) => String(value).padStart(2, "0");

function Index() {
  const [step, setStep] = useState(0);
  const [results, setResults] = useState<JourneyAnswers>({});
  const [showWhole, setShowWhole] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const testTitle = useRef<HTMLHeadingElement>(null);
  const summaryTitle = useRef<HTMLHeadingElement>(null);
  const focusAfterNavigation = useRef<"test" | "view" | null>(null);

  const category = categories[step] ?? firstStep;
  const answers = results[step] ?? [];
  const completed = getCompletedTests(results);
  const completedCount = completed.filter(Boolean).length;
  const done = completedCount === categories.length;
  const isLast = step === categories.length - 1;
  const totals = getSummary(results);

  useEffect(() => {
    const navigation = focusAfterNavigation.current;
    if (!navigation) return;
    focusAfterNavigation.current = null;
    if (navigation === "view") window.scrollTo(0, 0);
    (showSummary ? summaryTitle : testTitle).current?.focus({ preventScroll: true });
  }, [step, showSummary]);

  function goToTest(next: number, focusHeading = true) {
    focusAfterNavigation.current = showSummary
      ? "view"
      : focusHeading && step !== next
        ? "test"
        : null;
    setStep(next);
    setShowWhole(false);
    setShowSummary(false);
  }

  function record(check: number, value: TestResult) {
    setResults((previous) => {
      const updated = Array.from({ length: category.checks.length }, (_, i) => previous[step]?.[i]);
      updated[check] = value;
      return { ...previous, [step]: updated };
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

  return (
    <div className="pencil-lab">
      <header className="lab-header">
        <div className="lab-shell lab-header-inner">
          <div className="lab-brand">
            <section className="lab-intro" aria-labelledby="lab-title">
              <div>
                <h1 id="lab-title">
                  How to test a <em>pencil</em>
                </h1>
              </div>
            </section>
          </div>
          <span className="lab-header-caption">
            Learn how software testing works with something you already know
          </span>
          <div className="lab-header-results">
            <span className="lab-progress" role="status">
              <ClipboardCheck size={15} aria-hidden="true" />
              <span>
                <strong>
                  {completedCount} / {categories.length}
                </strong>{" "}
                tests done
              </span>
            </span>
            <button
              className="lab-review"
              type="button"
              onClick={showSummary ? () => goToTest(step) : review}
            >
              {showSummary ? (
                <>
                  <ArrowLeft size={14} aria-hidden="true" /> Back to test
                </>
              ) : (
                <>
                  View summary <ArrowRight size={14} aria-hidden="true" />
                </>
              )}
            </button>
            <LabWelcome />
          </div>
        </div>
      </header>

      <main className="lab-shell lab-main">
        {showSummary ? (
          <section className="lab-summary" aria-labelledby="summary-title">
            <p className="lab-eyebrow">
              {done ? (
                <>
                  <Check size={15} aria-hidden="true" /> FIELD NOTES COMPLETE
                </>
              ) : (
                "FIELD NOTES"
              )}
            </p>
            <h1 id="summary-title" ref={summaryTitle} tabIndex={-1}>
              {done ? "That’s how you test a pencil." : "Lab summary"}
            </h1>
            <p>
              {totals.passed + totals.failed === 0 ? (
                "Your answers will appear here as you work through the tests."
              ) : (
                <>
                  {totals.passed} {totals.passed === 1 ? "check" : "checks"} went as expected.{" "}
                  {totals.failed} didn’t. Finding an issue is a useful result, not a wrong answer.
                </>
              )}
            </p>
            <aside className="software-note">
              <div className="software-copy">
                <strong>
                  <Lightbulb size={16} aria-hidden="true" /> TAKE IT WITH YOU
                </strong>
                <p>
                  Pick one thing an app should do. Try it normally, at its limit, and in an
                  unexpected way.
                </p>
              </div>
            </aside>
            <div className="lab-summary-actions">
              <h2 id="summary-notes-title">Your notes, test by test</h2>
              <button className="lab-back" type="button" onClick={reset}>
                <RotateCcw size={16} aria-hidden="true" /> Start over
              </button>
            </div>
            <table className="lab-summary-table" aria-labelledby="summary-notes-title">
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Your answer</th>
                </tr>
              </thead>
              {categories.map((item, index) => (
                <tbody key={item.title}>
                  <tr>
                    <th scope="rowgroup" colSpan={2}>
                      <button
                        className="lab-summary-test"
                        type="button"
                        onClick={() => goToTest(index)}
                      >
                        <span aria-hidden="true">{number(index + 1)}</span>
                        {item.title + " [" + item.principle + "]"}
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </th>
                  </tr>
                  {item.checks.map((question, check) => {
                    const answer = results[index]?.[check];
                    return (
                      <tr key={question}>
                        <th scope="row">{question}</th>
                        <td data-result={answer}>
                          {answer === "pass" ? "Yes" : answer === "fail" ? "No" : "Not answered"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </section>
        ) : (
          <>
            <section className="lab-intro" aria-labelledby="lab-title"></section>

            <div className="lab-workspace">
              <PencilStage
                step={step}
                focus={category.focus}
                demo={category.demo}
                showWhole={showWhole}
                onToggleWhole={() => setShowWhole((whole) => !whole)}
                onSelectTest={goToTest}
              />

              <section className="test-panel" aria-labelledby="test-title">
                <div className="test-top">
                  <p className="test-kicker">
                    <span>{number(step + 1)}</span>
                    {category.title}
                  </p>
                  <label className="test-picker">
                    <List size={14} aria-hidden="true" />
                    <span>All tests</span>
                    <ChevronDown size={13} aria-hidden="true" />
                    <select
                      aria-label="Choose a test"
                      value={step}
                      onChange={(event) => goToTest(Number(event.target.value), false)}
                    >
                      {categories.map((item, index) => (
                        <option value={index} key={item.title}>
                          {number(index + 1)} · {item.title}
                          {completed[index] ? " ✓" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <h2 id="test-title" ref={testTitle} tabIndex={-1}>
                  {category.question}
                </h2>
                <p className="test-description">{category.description}</p>
                <div className="check-heading">
                  <h3>What do you notice?</h3>
                  <span>
                    {answers.filter(Boolean).length} of {category.checks.length} checked
                  </span>
                </div>
                <ul className="lab-checks">
                  {category.checks.map((check, index) => (
                    <li key={check} className="lab-check">
                      <span className="check-text" id={`check-${index}`}>
                        {check}
                      </span>
                      <div
                        className="check-choices"
                        role="group"
                        aria-labelledby={`check-${index}`}
                      >
                        <button
                          type="button"
                          data-answer="yes"
                          aria-pressed={answers[index] === "pass"}
                          onClick={() => record(index, "pass")}
                        >
                          <Check size={13} aria-hidden="true" /> Yes
                        </button>
                        <button
                          type="button"
                          data-answer="no"
                          aria-pressed={answers[index] === "fail"}
                          onClick={() => record(index, "fail")}
                        >
                          <X size={13} aria-hidden="true" /> No
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <aside className="software-note">
                  <span className="software-icon">
                    <Lightbulb size={17} aria-hidden="true" />
                  </span>
                  <div className="software-copy">
                    <strong>IN SOFTWARE</strong>
                    <h3>{category.principle}</h3>
                    <p>{category.insight}</p>
                  </div>
                </aside>

                <details className="compact-note" key={step}>
                  <summary>
                    <Lightbulb size={14} aria-hidden="true" />
                    <span>
                      In software: <strong>{category.principle}</strong>
                    </span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="compact-note-body">
                    <p className="compact-note-context">{category.description}</p>
                    <p>{category.insight}</p>
                  </div>
                </details>

                <nav className="test-controls" aria-label="Test navigation">
                  <button
                    className="lab-back"
                    type="button"
                    disabled={step === 0}
                    onClick={() => goToTest(step - 1)}
                  >
                    <ArrowLeft size={15} aria-hidden="true" /> Previous
                  </button>
                  <button
                    className="lab-primary"
                    type="button"
                    disabled={!completed[step]}
                    onClick={next}
                    title={completed[step] ? undefined : "Mark each check to continue"}
                  >
                    {isLast ? (done ? "See results" : "Next unfinished test") : "Next test"}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </nav>
              </section>
            </div>
          </>
        )}
      </main>
      <footer className="lab-shell lab-footer">
        <span>
          <span>
            <strong></strong>
          </span>
        </span>
        <a className="lab-footer-mark" href="https://github.com/jalizadeh">Javad Alizadeh</a>
      </footer>
    </div>
  );
}
