"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import arrowRight from "../../assets/arrow-right.svg";
import { submitMail } from "./submit-mail";

export default function NewsletterForm() {
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [newsletterFeedback, setNewsletterFeedback] = useState("");

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "");

    setNewsletterStatus("loading");
    setNewsletterFeedback("");

    const result = await submitMail({
      type: "newsletter",
      email,
    });

    if (!result.ok) {
      setNewsletterStatus("error");
      setNewsletterFeedback(result.error || "Something went wrong. Please try again.");
      return;
    }

    setNewsletterStatus("success");
    setNewsletterFeedback(result.message || "Subscribed successfully.");
    form.reset();
  };

  return (
    <>
      <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
        <label className="sr-only" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Type your email"
          required
          suppressHydrationWarning
        />
        <button type="submit" disabled={newsletterStatus === "loading"}>
          {newsletterStatus === "loading" ? "Sending..." : "Subscribe"}
          <Image src={arrowRight} alt="" aria-hidden="true" />
        </button>
      </form>
      {newsletterFeedback ? (
        <p className={`newsletter-feedback is-${newsletterStatus}`} role="status">
          {newsletterFeedback}
        </p>
      ) : null}
    </>
  );
}
