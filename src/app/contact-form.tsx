"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import arrowDown from "../../assets/arrow-down.svg";
import arrowRight from "../../assets/arrow-right.svg";
import type { ContactFormFields } from "../sanity/pages";
import { submitMail } from "./submit-mail";

type ContactFormProps = { enquiries: string[]; fields: ContactFormFields };

function FormFields({ enquiries, fields }: ContactFormProps) {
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
          <span>{fields.nameLabel} *</span>
          <input
            type="text"
            name="name"
            placeholder={fields.namePlaceholder}
            required
            autoComplete="name"
            suppressHydrationWarning
          />
        </label>
        <label className="contact-talk-field">
          <span>{fields.phoneLabel} *</span>
          <input
            type="tel"
            name="phone"
            placeholder={fields.phonePlaceholder}
            required
            autoComplete="tel"
            suppressHydrationWarning
          />
        </label>
      </div>

      <label className="contact-talk-field">
        <span>{fields.emailLabel} *</span>
        <input
          type="email"
          name="email"
          placeholder={fields.emailPlaceholder}
          required
          autoComplete="email"
          suppressHydrationWarning
        />
      </label>

      <label className="contact-talk-field contact-talk-select">
        <span>{fields.enquiryLabel}</span>
        <select name="enquiry" defaultValue={enquiries[0]} required suppressHydrationWarning>
          {enquiries.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Image className="contact-talk-select-arrow" src={arrowDown} alt="" aria-hidden="true" />
      </label>

      <label className="contact-talk-field">
        <span>{fields.messageLabel} *</span>
        <textarea
          name="message"
          placeholder={fields.messagePlaceholder}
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
        {status === "loading" ? "Sending..." : fields.button}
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

export default function ContactForm({ enquiries, fields }: ContactFormProps) {
  // Mount form after hydration so password-manager extensions cannot alter SSR HTML.
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    setFormReady(true);
  }, []);

  return formReady ? <FormFields enquiries={enquiries} fields={fields} /> : <div className="contact-talk-form" aria-hidden="true" />;
}
