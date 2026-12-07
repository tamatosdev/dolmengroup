# Dolmen Group website forms API

One endpoint receives all three website forms: **Contact**, **Career** and **Newsletter**.
For every valid submission it:

1. emails the submission to info@dolmengroup.com
2. sends it as JSON to the form's Odoo webhook (see [ODOO-INTEGRATION.md](ODOO-INTEGRATION.md))

The website's own forms call this API. You can also call it from Postman to test.

| | |
|---|---|
| **Live URL** | `https://dolmengroup.com/mail/send.php` |
| **Local URL** (testing) | `http://localhost:8080/mail/send.php` |
| **Method** | `POST` (and `OPTIONS` for CORS preflight) |
| **Response** | always JSON |
| **Auth** | none (it is a public website form) |
| **Choose the form** | the `type` field: `contact`, `career` or `newsletter` |

---

## Request headers

| Header | When | Value |
|---|---|---|
| `Content-Type` | Contact and Newsletter | `application/json` |
| `Content-Type` | Career | `multipart/form-data` (Postman sets it automatically for *form-data*) |
| `X-Dry-Run` | optional | `1` = test mode: validate and return the Odoo JSON, **send nothing** |

Instead of the header, you can add `?dry_run=1` to the URL.

---

## 1. Contact Form: `type = contact`

**Body:** raw JSON

| Field | Type | Required | Notes |
|---|---|---|---|
| `type` | string | yes | `contact` |
| `name` | string | yes | |
| `phone` | string | yes | |
| `email` | string | yes | must be a valid email |
| `enquiry` | string | no | the website sends one of: `Shopping Mall (Retail Outlets)`, `Shopping Mall (Activation, Carts & Kiosks)`, `Commercial Offices`, `Residential Project`, `General Queries` |
| `message` | string | yes | |
| `consent` | boolean | yes | must be `true` |

```json
{
  "type": "contact",
  "name": "Ali Khan",
  "phone": "+92 300 1234567",
  "email": "ali.khan@example.com",
  "enquiry": "Commercial Offices",
  "message": "I would like to know about office space availability.",
  "consent": true
}
```

**Success (200):**

```json
{ "ok": true, "message": "Message sent successfully." }
```

---

## 2. Career Form: `type = career`

**Body:** form-data (needed because of the CV file)

| Key | Kind | Required | Notes |
|---|---|---|---|
| `type` | text | yes | `career` |
| `name` | text | yes | |
| `phone` | text | yes | |
| `email` | text | yes | must be a valid email |
| `location` | text | no | the website sends one of: `Karachi`, `Lahore`, `Islamabad` |
| `category` | text | no | the position. The website sends one of: `HR & Talent`, `Finance & Accounts`, `Real Estate & Leasing`, `Mall Operations`, `Architecture & Design`, `Project Management`, `Marketing & PR` |
| `coverLetter` | text | no | up to 1,000 characters |
| `consent` | text | yes | `1` |
| `resume` | **file** | yes | PDF, DOC or DOCX, at most 5 MB |

**Success (200):**

```json
{ "ok": true, "message": "Application sent successfully." }
```

The email to info@ has the CV attached. Odoo receives the CV as base64 (`resume_base64`).

---

## 3. Newsletter Form: `type = newsletter`

**Body:** raw JSON

| Field | Type | Required | Notes |
|---|---|---|---|
| `type` | string | yes | `newsletter` |
| `email` | string | yes | must be a valid email |

```json
{ "type": "newsletter", "email": "ali.khan@example.com" }
```

**Success (200):**

```json
{ "ok": true, "message": "Subscribed successfully." }
```

---

## Field names: website API → Odoo JSON

The API renames a few fields and adds details before sending to Odoo:

| Sent to the API | Received by Odoo |
|---|---|
| `enquiry` | `enquiry_type` |
| `category` | `position` |
| `coverLetter` | `cover_letter` |
| `consent` (`true` / `1`) | `consent: true` and `consent_text` |
| `resume` (file) | `resume_filename`, `resume_mimetype`, `resume_size_bytes`, `resume_base64` |
| (added) | `form_name`, `form_type`, `source`, `page_url`, `submitted_at` |

`form_name` is `Contact Form`, `Career Form` or `Newsletter Form`. Full Odoo payloads and sample
JSON are in [ODOO-INTEGRATION.md](ODOO-INTEGRATION.md).

---

## Dry run (test mode)

With `X-Dry-Run: 1`, the API validates the request exactly as normal, then returns the JSON it
**would** send to Odoo. No email is sent and Odoo is not called. Use it to check fields safely,
even on the live site.

```json
{
  "ok": true,
  "dry_run": true,
  "message": "Dry run: nothing was emailed or sent to Odoo.",
  "odoo_webhook_configured": false,
  "odoo_payload": {
    "form_name": "Contact Form",
    "form_type": "contact",
    "source": "Dolmen Group website",
    "page_url": "",
    "submitted_at": "2026-12-07T15:30:00+05:00",
    "name": "Ali Khan",
    "phone": "+92 300 1234567",
    "email": "ali.khan@example.com",
    "enquiry_type": "Commercial Offices",
    "message": "I would like to know about office space availability.",
    "consent": true,
    "consent_text": "Agreed to the Privacy Policy and Terms of Service"
  }
}
```

- `odoo_webhook_configured`: `true` once that form's Odoo URL is set on the server.
- For the career form, `resume_base64` is shortened in the dry-run response to keep it readable.
  A real submission sends the whole file.

---

## Errors

Every error has the shape `{ "ok": false, "error": "<message>" }`.

| HTTP | `error` | Cause |
|---|---|---|
| 400 | `Please fill in all required fields.` | a required field is missing or empty (also when the body is empty) |
| 400 | `Please enter a valid email address.` | `email` is not a valid email |
| 400 | `Please agree to the Privacy Policy and Terms of Service.` | contact: `consent` missing or false |
| 400 | `Please agree to the Privacy Policy and Recruitment Terms.` | career: `consent` missing |
| 400 | `Please upload your CV.` | career: no `resume` file |
| 400 | `Please upload your CV as a PDF, DOC or DOCX file.` | career: wrong file type |
| 400 | `Your CV must be 5 MB or smaller.` | career: file too large |
| 400 | `Your CV could not be uploaded. Please try again.` | career: the upload failed |
| 405 | `Method not allowed` | not a POST |
| 500 | (mail error message) | the email could not be sent |

If no `type` is sent, the request is treated as a contact form.

---

## Behaviour

- **Order:** validate → email → Odoo. The response is returned after both.
- **Odoo down or returns an error:** the visitor still gets the success response, because the email
  went out. The failure is written to the server's PHP error log. It is not retried.
- **Duplicates:** an identical submission within 2 minutes (double click, resubmit) returns success
  but is emailed and sent to Odoo only once. Change any field to send it again.
- **Odoo timeout:** 20 seconds.
- **Time zone:** `submitted_at` is Pakistan time (`+05:00`).

---

## Testing with Postman

Import these files from this folder:

| File | What it is |
|---|---|
| `Dolmen-Forms-Odoo.postman_collection.json` | All requests: the three forms, a validation example, and sample Odoo webhook calls |
| `Dolmen-Local.postman_environment.json` | `base_url` = `http://localhost:8080` (local testing) |
| `Dolmen-Live.postman_environment.json` | `base_url` = `https://dolmengroup.com` |
| `sample-cv.pdf` | A small CV file for the career request |

1. Select the environment (top right in Postman).
2. Keep `dry_run = 1` to see the Odoo JSON without sending anything. Set `dry_run = 0` for a real submission.
3. For **Career Form**, open *Body → form-data* and choose a file for `resume` (for example `sample-cv.pdf`).
