"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { useSiteCopy } from "@/components/providers/language-provider";

export function ContactSection({ property }: { property?: { title: string; code: string | null; slug: string } }) {
  const copy = useSiteCopy().contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    let frame = 0;
    let nextFrame = 0;

    function scrollToContact() {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(nextFrame);
      if (window.location.hash !== "#contact" && window.location.hash !== "#contact-form") return;

      frame = window.requestAnimationFrame(() => {
        nextFrame = window.requestAnimationFrame(() => {
          document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
        });
      });
    }

    scrollToContact();
    window.addEventListener("hashchange", scrollToContact);
    return () => {
      window.removeEventListener("hashchange", scrollToContact);
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(nextFrame);
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (!email.trim() && !phone.trim()) { setError(copy.contactRequired); return; }
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: property
            ? `Property: ${property.title}${property.code ? ` (${property.code})` : ""}\nURL: ${window.location.origin}/properties/${property.slug}\n\n${message.trim()}`
            : message.trim(),
        }),
      });
      if (!response.ok) throw new Error(copy.failure);
      setStatus("sent");
      setName(""); setEmail(""); setPhone(""); setMessage("");
    } catch { setStatus("idle"); setError(copy.failure); }
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="site-shell contact-layout">
        <div className="contact-intro">
          <span className="contact-icon"><MessageSquareText aria-hidden="true" /></span>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="contact-title">{copy.title}</h2>
          <p>{copy.copy}</p>
          {property && <p className="contact-property">{copy.aboutProperty}: <strong>{property.title}</strong>{property.code && ` (${property.code})`}</p>}
        </div>
        <form className="contact-card" id="contact-form" onSubmit={(event) => void submit(event)}>
          <div className="contact-card-top"><span>{copy.eyebrow}</span><ArrowUpRight aria-hidden="true" /></div>
          <div className="contact-fields">
            <label>{copy.name}<input type="text" placeholder={copy.namePlaceholder} autoComplete="name" maxLength={150} required value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label>{copy.email}<input type="email" placeholder={copy.emailPlaceholder} autoComplete="email" maxLength={320} value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label>{copy.phone}<input type="tel" placeholder={copy.phonePlaceholder} autoComplete="tel" maxLength={40} value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
            <label className="contact-message">{copy.message}<textarea placeholder={copy.messagePlaceholder} rows={4} maxLength={5000} required value={message} onChange={(event) => setMessage(event.target.value)} /></label>
          </div>
          <p className="contact-soon">{copy.contactHint}</p>
          <button className="button button-primary contact-submit" type="submit" disabled={status === "sending"}>
            {status === "sending" && <span className="loading-spinner loading-spinner-inline" aria-hidden="true" />}
            {status === "sending" ? copy.sending : copy.send}
            {status !== "sending" && <ArrowUpRight aria-hidden="true" />}
          </button>
          {error && <p className="contact-feedback" role="alert">{error}</p>}
          {status === "sent" && <p className="contact-feedback" role="status">{copy.success}</p>}
        </form>
      </div>
    </section>
  );
}
