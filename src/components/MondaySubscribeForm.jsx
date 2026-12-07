
"use client";

import { useState } from "react";

export default function MondaySubscribeForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!consent) {
      setMessage("Please agree to receive On a Monday emails.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          email,
          consent,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Subscription failed.");
      }

      setStatus("success");
      setMessage(data.message);
      setFirstName("");
      setEmail("");
      setConsent(false);
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong. Try again.");
    }
  }

  return (
    <form className="monday-form" onSubmit={handleSubmit}>
      <div className="monday-form-field monday-form-name-field">
        <input
          type="text"
          placeholder="Enter your first name"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          required
          disabled={status === "loading"}
          aria-label="First name"
          autoComplete="given-name"
        />
      </div>

      <div className="monday-form-field">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={status === "loading"}
          aria-label="Email address"
          autoComplete="email"
        />

        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Subscribing..." : "Subscribe"}
          {status !== "loading" && <span> ↗</span>}
        </button>
      </div>

      <label className="monday-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          disabled={status === "loading"}
        />
        <span>
          I agree to receive On a Monday editions and related BTG emails.
          I can unsubscribe at any time.
        </span>
      </label>

      {message && (
        <p
          className={`monday-form-message ${status}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      )}
    </form>
  );
}
