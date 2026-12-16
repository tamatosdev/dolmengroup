"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import arrowDown from "../../assets/arrow-down.svg";
import arrowRight from "../../assets/arrow-right.svg";
import { submitMail } from "./submit-mail";

const enquiryOptions = [
  "Shopping Mall (Retail Outlets)",
  "Shopping Mall (Activation, Carts & Kiosks)",
  "Commercial Offices",
  "Residential Project",
  "General Queries",
];

function FormFields() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("consent") !== "yes") {
      setStatus("error");
      setFeedback("Please agree to the Privacy Policy and Terms of Service.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    const result = await submitMail({
      type: "contact",
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      enquiry: String(formData.get("enquiry") || ""),
      message: String(formData.get("message") || ""),
      consent: true,
    });

    if (!result.ok) {
      setStatus("error");
      setFeedback(result.error || "Something went wrong. Please try again.");
      return;
    }

    setStatus("success");
    setFeedback(result.message || "Message sent successfully.");
    form.reset();
  };

  return (
    <form className="contact-talk-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-talk-form-row">
        <label className="contact-talk-field">
          <span>Name *</span>
          <input
            type="text"
            name="name"
            placeholder="Insert your name"
            required
            autoComplete="name"
            suppressHydrationWarning
          />
        </label>
        <label className="contact-talk-field">
          <span>Phone Number *</span>
          <input
            type="tel"
            name="phone"
            placeholder="+92 333 000-0000"
            required
            autoComplete="tel"
            suppressHydrationWarning
          />
        </label>
      </div>

      <label className="contact-talk-field">
        <span>Email *</span>
        <input
          type="email"
          name="email"
          placeholder="myemail@email.com"
          required
          autoComplete="email"
          suppressHydrationWarning
        />
      </label>

      <label className="contact-talk-field contact-talk-select">
        <span>What is your enquiry about?</span>
        <select name="enquiry" defaultValue={enquiryOptions[0]} required suppressHydrationWarning>
          {enquiryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Image className="contact-talk-select-arrow" src={arrowDown} alt="" aria-hidden="true" />
      </label>

      <label className="contact-talk-field">
        <span>Message *</span>
        <textarea
          name="message"
          placeholder="Type your message..."
          rows={6}
          required
          suppressHydrationWarning
        />
      </label>

      <label className="contact-talk-consent">
        <input type="checkbox" name="consent" value="yes" required suppressHydrationWarning />
        <span>
          I agree to the <a href="#privacy-policy">Privacy Policy</a> and{" "}
          <a href="#terms-of-service">Terms of Service</a>, and consent to my information being used to
          respond to my inquiry.
        </span>
      </label>

      <button className="contact-talk-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Message"}
        <Image src={arrowRight} alt="" aria-hidden="true" />
      </button>

      {feedback ? (
        <p className={`contact-talk-feedback is-${status}`} role="status">
          {feedback}
        </p>
      ) : null}
    </form>
  );
}

export default function ContactForm() {
  // Mount form after hydration so password-manager extensions cannot alter SSR HTML.
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    setFormReady(true);
  }, []);

  return formReady ? <FormFields /> : <div className="contact-talk-form" aria-hidden="true" />;
}
