"use client";

import type { FormEvent } from "react";
import { LuArrowUpRight } from "react-icons/lu";

const CONTACT_EMAIL = "hello@bytnext.com";

export function ContactSection() {
  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Service: ${form.get("service")}`,
      "",
      String(form.get("message")),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact-section" id="contact-form">
      <div className="contact-intro">
        <p className="contact-eyebrow">05 / START A CONVERSATION</p>
        <h2>Have a next move<br />in mind?</h2>
        <p>Tell us what you’re working toward. We’ll help you find the right way to build, connect, and launch.</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">{CONTACT_EMAIL}</a>
      </div>
      <form className="contact-form" onSubmit={submitContact}>
        <div className="contact-form-row">
          <label>Your name<input autoComplete="name" name="name" placeholder="Jane Smith" required /></label>
          <label>Work email<input autoComplete="email" name="email" type="email" placeholder="jane@company.com" required /></label>
        </div>
        <label>What can we help with?
          <select name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Software development</option><option>VPS or dedicated servers</option>
            <option>Proxy access</option><option>AI / machine learning</option><option>Something else</option>
          </select>
        </label>
        <label>Tell us a little about your project<textarea name="message" placeholder="A few details about your goals, timeline, or requirements…" rows={4} required /></label>
        <div className="contact-submit-row">
          <button type="submit">Send your enquiry <LuArrowUpRight aria-hidden="true" /></button>
          <span>Your email app will open with your message ready to send.</span>
        </div>
      </form>
    </section>
  );
}

export function NewsletterForm() {
  function submitSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("newsletter-email"));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Newsletter subscription")}&body=${encodeURIComponent(`Please subscribe ${email} to BytNext updates.`)}`;
  }

  return (
    <form className="footer-newsletter" onSubmit={submitSubscription}>
      <label htmlFor="newsletter-email">Get occasional BytNext updates</label>
      <div><input id="newsletter-email" name="newsletter-email" type="email" autoComplete="email" placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><LuArrowUpRight aria-hidden="true" /></button></div>
      <small>Your email app will open to confirm your subscription.</small>
    </form>
  );
}
