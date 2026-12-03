"use client";
import { useState } from "react";
import { questions } from "../data/quiz";
import Signup from "./Signup";

export default function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = i >= questions.length;
  const q = questions[i];

  const choose = (k) => {
    if (pick !== null) return;
    setPick(k);
    if (k === q.c) setScore(score + 1);
  };
  const next = () => {
    setPick(null);
    setI(i + 1);
  };
  const restart = () => {
    setI(0);
    setPick(null);
    setScore(0);
  };

  if (done) {
    return (
      <div className="quiz">
        <h3>
          You scored {score} out of {questions.length}
        </h3>
        <p className="why">
          Want the terminal cheat sheet so you can review the ones you missed?
        </p>
        <Signup source="quiz" score={score} />
        <p style={{ marginTop: 16 }}>
          <button className="btn ghost dk" onClick={restart}>
            Try again
          </button>
        </p>
      </div>
    );
  }
  return (
    <div className="quiz">
      <p className="count">
        Question {i + 1} of {questions.length}
      </p>
      <h3>{q.q}</h3>
      <div className="opts">
        {q.a.map((opt, k) => (
          <button
            key={opt}
            onClick={() => choose(k)}
            className={
              pick === null
                ? "opt"
                : k === q.c
                  ? "opt right"
                  : k === pick
                    ? "opt wrong"
                    : "opt"
            }
          >
            {opt}
          </button>
        ))}
      </div>
      {pick !== null && (
        <p className="why">
          {pick === q.c ? "Correct. " : "Not quite. "}
          {q.why}
        </p>
      )}
      {pick !== null && (
        <button className="btn" onClick={next}>
          {i === questions.length - 1 ? "See score" : "Next question"}
        </button>
      )}
    </div>
  );
}
