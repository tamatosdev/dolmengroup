import Image from "next/image";
import { getContactPage } from "../sanity/pages";
import { getSiteSettings } from "../sanity/site";
import ContactForm from "./contact-form";
import { BrushText } from "./heading";

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M2.25 4.5h13.5v9H2.25v-9Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="m2.25 5.25 6.75 5.25L15.75 5.25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M6.2 3.6c.3-.7 1.1-.9 1.7-.5l1.3.9c.6.4.7 1.2.3 1.8l-.5.8c.7 1.3 1.8 2.4 3.1 3.1l.8-.5c.6-.4 1.4-.3 1.8.3l.9 1.3c.4.6.2 1.4-.5 1.7-.9.4-2 .6-3.1.2C8.8 12 6 9.2 5.3 6.1c-.4-1.1-.2-2.2.9-3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M9 1.75c2.9 0 5.25 2.25 5.25 5.1 0 3.4-3.6 7.55-4.9 8.9a.5.5 0 0 1-.7 0C7.35 14.4 3.75 10.25 3.75 6.85 3.75 4 6.1 1.75 9 1.75Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="9" cy="6.75" r="1.75" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default async function ContactTalk() {
  const [{ email, phone, address, officeImage }, { formHeading, formText, enquiries, formFields }] = await Promise.all([
    getSiteSettings(),
    getContactPage(),
  ]);

  return (
    <section className="contact-talk" id="contact" aria-labelledby="talk-to-us-title">
      <div className="contact-talk-info">
        <h2 id="talk-to-us-title">
          <BrushText heading={{ text: formHeading }} />
        </h2>
        <p className="contact-talk-intro">{formText}</p>

        <div className="contact-talk-details">
          <div className="contact-talk-detail">
            <h3>Contact</h3>
            <a href={`mailto:${email}`}>
              <MailIcon />
              {email}
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`}>
              <PhoneIcon />
              {phone}
            </a>
          </div>

          <div className="contact-talk-detail">
            <h3>Address</h3>
            <p>
              <PinIcon />
              <span>{address}</span>
            </p>
          </div>
        </div>

        <div className="contact-talk-map">
          <Image
            src={officeImage.src}
            alt="Dolmen Group head office location"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      <ContactForm enquiries={enquiries} fields={formFields} />
    </section>
  );
}
