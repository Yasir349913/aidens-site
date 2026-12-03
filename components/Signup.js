"use client";
import { useState } from "react";

// Set NEXT_PUBLIC_FORM_URL (e.g. a Formspree endpoint) in .env.local to collect real emails.
const FORM_URL = process.env.NEXT_PUBLIC_FORM_URL;

export default function Signup({ source = "cheatsheet", score = null }) {
  const [state, setState] = useState("idle");
  async function onSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("sending");
    try {
      if (FORM_URL) {
        const r = await fetch(FORM_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email, source, score }),
        });
        if (!r.ok) throw new Error("bad response");
      }
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done") {
    return (
      <p className="why">
        {FORM_URL
          ? "Thanks, you're on the list. "
          : "Design concept: no email was stored. "}
        <a href="/cheatsheet">Open the cheat sheet now</a> (print or save as
        PDF).
      </p>
    );
  }
  return (
    <form onSubmit={onSubmit} className="signup">
      <label htmlFor={`email-${source}`}>Email address</label>
      <input
        id={`email-${source}`}
        name="email"
        type="email"
        required
        placeholder="you@example.com"
      />
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Send me the cheat sheet"}
      </button>
      {state === "error" && (
        <p className="small">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
