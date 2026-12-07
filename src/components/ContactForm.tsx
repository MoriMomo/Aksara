"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { buildContactMessage, waLink } from "@/lib/whatsapp";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildContactMessage(name, message, dict.wa);
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="eyebrow block">{dict.contact.name}</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
        />
      </div>
      <div>
        <label className="eyebrow block">{dict.contact.message}</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field resize-none"
        />
      </div>
      <button type="submit" className="btn btn-solid">
        {dict.contact.submit}
      </button>
    </form>
  );
}
