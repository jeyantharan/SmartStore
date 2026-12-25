"use client";

import { Send } from "lucide-react";
import { type FormEvent, useId, useState } from "react";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

const cls = "w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm transition-colors placeholder:text-ink-600 focus:border-blood focus:outline-none";

/** Sends the message through WhatsApp (no backend needed). */
export function ContactForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const text = `Hi ${siteConfig.name}!${name.trim() ? ` I'm ${name.trim()}.` : ""}\n\n${message.trim()}`;
    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor={`${id}-name`} className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-bone-muted">Your name</label>
        <input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} className={cls} placeholder="Name" autoComplete="name" />
      </div>
      <div>
        <label htmlFor={`${id}-msg`} className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-bone-muted">Message</label>
        <textarea id={`${id}-msg`} required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className={cls} placeholder="Ask about sizes, stock, delivery…" />
      </div>
      <Button type="submit" size="lg" className="w-full">
        Send on WhatsApp <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
