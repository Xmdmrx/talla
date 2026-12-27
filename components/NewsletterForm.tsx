"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

export default function NewsletterForm({ locale, dict }: { locale: "ar" | "en"; dict: Dictionary }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  if (state === "done") {
    return (
      <p className="mt-6 text-sm text-burgundy">
        {locale === "ar" ? "شكرًا لاشتراكك! 🤎" : "Thank you for subscribing! 🤎"}
      </p>
    );
  }

  return (
    <form
      className="mx-auto mt-6 flex max-w-md"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!email.includes("@")) return;
        setState("sending");
        try {
          await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
        } finally {
          setState("done");
        }
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={dict.home.emailPlaceholder}
        className="w-full border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-gold"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="shrink-0 bg-burgundy px-6 text-sm text-ivory transition-colors hover:bg-burgundy-dark disabled:opacity-60"
      >
        {dict.home.subscribe}
      </button>
    </form>
  );
}
