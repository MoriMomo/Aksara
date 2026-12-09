"use client";

import { useState } from "react";
import { site } from "@/content/site";
import type { Dictionary } from "@/i18n/get-dictionary";

export function NewsletterForm({ dict }: { dict: Dictionary["newsletter"] }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "unavailable">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    if (!site.mailchimpAction) {
      setStatus("unavailable");
      return;
    }

    // Submit directly to Mailchimp's embedded form endpoint in a new tab
    const form = e.currentTarget as HTMLFormElement;
    form.submit();
    setStatus("sent");
    setEmail("");
  };

  return (
    <div>
      <h3 className="font-serif text-2xl font-normal text-bone">{dict.title}</h3>
      <p className="mt-2 text-base text-sand/85">{dict.body}</p>

      <form
        action={site.mailchimpAction || undefined}
        method="post"
        target="_blank"
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          name="EMAIL"
          autoComplete="email"
          spellCheck={false}
          aria-label={dict.placeholder}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={dict.placeholder}
          className="flex-1 border-b border-sand/40 bg-transparent py-2.5 text-base text-bone placeholder:text-sand/65 focus:border-bone focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-[8px] border border-sand/60 px-5 py-2.5 text-sm font-medium text-bone transition-colors duration-150 hover:bg-bone hover:text-charcoal"
        >
          {dict.submit}
        </button>
      </form>

      <div aria-live="polite">
        {status === "sent" && (
          <p className="mt-3 text-sm text-sand">{dict.thanks}</p>
        )}
        {status === "unavailable" && (
          <p className="mt-3 text-sm text-sand/85">{dict.unavailable}</p>
        )}
      </div>
    </div>
  );
}
