# Dolmen Group website → Odoo: form submissions

The website has three forms. Every submission is emailed to info@dolmengroup.com
**and** sent as JSON to an Odoo webhook, one webhook per form.

| Form | `form_name` | `form_type` | Suggested Odoo record |
|---|---|---|---|
| Contact (homepage and `/contact/`) | `Contact Form` | `contact` | CRM Lead (`crm.lead`) |
| Careers (`/career/`) | `Career Form` | `career` | Applicant (`hr.applicant`) + CV attachment |
| Newsletter (footer, every page) | `Newsletter Form` | `newsletter` | Mailing contact (`mailing.contact`) |

## What the client sets up in Odoo

Webhooks need **Odoo 17 or later** (Odoo Online, Odoo.sh or on-premise).

For each of the three forms:

1. Turn on developer mode, then go to **Settings → Technical → Automation → Automation Rules → New**.
2. **Model:** the record type from the table above (e.g. *Lead/Opportunity* for the contact form).
3. **Trigger:** *On webhook*. Odoo shows the webhook **URL**: copy it.
4. **Action:** *Execute Code*, with the code for that form below. The JSON the website sends is available as `payload`.
5. Save, and send the three URLs to the website team. They contain a secret token, so share them privately.

Use the Postman collection (folder 2) to send sample payloads to each URL and check that the records appear in Odoo.

> The code below uses standard field names. Field names can differ between Odoo versions and
> installed apps (for example `hr.applicant` changed in Odoo 18), so the Odoo team should check
> them against their database.

### Contact Form → CRM Lead

```python
env['crm.lead'].create({
    'name': 'Website enquiry - %s' % (payload.get('enquiry_type') or 'General'),
    'type': 'lead',
    'contact_name': payload.get('name'),
    'email_from': payload.get('email'),
    'phone': payload.get('phone'),
    'description': payload.get('message'),
})
```

### Career Form → Applicant (with CV)

```python
applicant = env['hr.applicant'].create({
    'name': '%s - %s' % (payload.get('position'), payload.get('name')),
    'partner_name': payload.get('name'),
    'email_from': payload.get('email'),
    'partner_phone': payload.get('phone'),
    'description': 'Location: %s\nPosition: %s\n\n%s' % (
        payload.get('location'), payload.get('position'), payload.get('cover_letter') or ''),
})
if payload.get('resume_base64'):
    env['ir.attachment'].create({
        'name': payload.get('resume_filename'),
        'datas': payload.get('resume_base64'),
        'mimetype': payload.get('resume_mimetype'),
        'res_model': 'hr.applicant',
        'res_id': applicant.id,
    })
```

### Newsletter Form → Mailing contact

```python
mailing_list = env['mailing.list'].search([('name', '=', 'Website Newsletter')], limit=1) \
    or env['mailing.list'].create({'name': 'Website Newsletter'})
contact = env['mailing.contact'].search([('email', '=', payload.get('email'))], limit=1)
if contact:
    contact.write({'list_ids': [(4, mailing_list.id)]})
else:
    env['mailing.contact'].create({'email': payload.get('email'), 'list_ids': [(4, mailing_list.id)]})
```

## The JSON the website sends

`POST <webhook URL>` with `Content-Type: application/json`. Every payload starts with:

| Field | Type | Example | Notes |
|---|---|---|---|
| `form_name` | string | `Contact Form` | Which form was submitted |
| `form_type` | string | `contact` | `contact`, `career` or `newsletter` |
| `source` | string | `Dolmen Group website` | Always the same |
| `page_url` | string | `https://dolmengroup.com/contact/` | Page the form was on; empty if the browser didn't send it |
| `submitted_at` | string | `2026-12-07T15:30:00+05:00` | ISO 8601, Pakistan time |

### Contact Form

| Field | Type | Required | Values |
|---|---|---|---|
| `name` | string | yes | |
| `phone` | string | yes | as typed, e.g. `+92 300 1234567` |
| `email` | string | yes | validated email |
| `enquiry_type` | string | yes (the form always sends one) | `Shopping Mall (Retail Outlets)`, `Shopping Mall (Activation, Carts & Kiosks)`, `Commercial Offices`, `Residential Project`, `General Queries` |
| `message` | string | yes | free text |
| `consent` | boolean | yes | always `true` (the form can't be sent without it) |
| `consent_text` | string | yes | `Agreed to the Privacy Policy and Terms of Service` |

```json
{
  "form_name": "Contact Form",
  "form_type": "contact",
  "source": "Dolmen Group website",
  "page_url": "https://dolmengroup.com/contact/",
  "submitted_at": "2026-12-07T15:30:00+05:00",
  "name": "Ali Khan",
  "phone": "+92 300 1234567",
  "email": "ali.khan@example.com",
  "enquiry_type": "Commercial Offices",
  "message": "I would like to know about office space availability at The Harbour Front.",
  "consent": true,
  "consent_text": "Agreed to the Privacy Policy and Terms of Service"
}
```

### Career Form

| Field | Type | Required | Values |
|---|---|---|---|
| `name` | string | yes | |
| `phone` | string | yes | |
| `email` | string | yes | validated email |
| `location` | string | yes | `Karachi`, `Lahore`, `Islamabad` |
| `position` | string | yes | `HR & Talent`, `Finance & Accounts`, `Real Estate & Leasing`, `Mall Operations`, `Architecture & Design`, `Project Management`, `Marketing & PR` |
| `cover_letter` | string | no | up to 1,000 characters; `""` if left empty |
| `consent` | boolean | yes | always `true` |
| `consent_text` | string | yes | `Agreed to the Privacy Policy and Recruitment Terms` |
| `resume_filename` | string | yes | e.g. `Sara Ahmed CV.pdf` |
| `resume_mimetype` | string | yes | `application/pdf`, `application/msword` or `application/vnd.openxmlformats-officedocument.wordprocessingml.document` |
| `resume_size_bytes` | integer | yes | at most 5,242,880 (5 MB) |
| `resume_base64` | string | yes | the CV file, base64-encoded (no `data:` prefix) |

```json
{
  "form_name": "Career Form",
  "form_type": "career",
  "source": "Dolmen Group website",
  "page_url": "https://dolmengroup.com/career/",
  "submitted_at": "2026-12-07T15:30:00+05:00",
  "name": "Sara Ahmed",
  "phone": "+92 321 7654321",
  "email": "sara.ahmed@example.com",
  "location": "Karachi",
  "position": "Marketing & PR",
  "cover_letter": "I have five years of experience in brand marketing for retail destinations.",
  "consent": true,
  "consent_text": "Agreed to the Privacy Policy and Recruitment Terms",
  "resume_filename": "Sara Ahmed CV.pdf",
  "resume_mimetype": "application/pdf",
  "resume_size_bytes": 193,
  "resume_base64": "JVBERi0xLjQKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+…"
}
```

### Newsletter Form

| Field | Type | Required |
|---|---|---|
| `email` | string | yes (validated) |

```json
{
  "form_name": "Newsletter Form",
  "form_type": "newsletter",
  "source": "Dolmen Group website",
  "page_url": "https://dolmengroup.com/",
  "submitted_at": "2026-12-07T15:30:00+05:00",
  "email": "ali.khan@example.com"
}
```

## Behaviour

- **Order:** the email is sent first, then the Odoo webhook is called.
- **If Odoo is down or returns an error:** the visitor still sees "sent successfully" (the email
  went out) and the failure is written to the web server's PHP error log. It is not retried.
- **Duplicates:** an identical submission within 2 minutes (double click, resubmit) is sent once.
- **Timeout:** the website waits up to 20 seconds for Odoo.

## Testing with Postman

Import `Dolmen-Forms-Odoo.postman_collection.json`.

- **Folder 1, website API.** Calls `https://dolmengroup.com/mail/send.php`. With the collection variable
  `dry_run = 1` (header `X-Dry-Run: 1`), the API validates the form and returns the exact JSON it
  would send to Odoo, and **sends nothing**. Set `dry_run = 0` to really submit (email + Odoo).
  For the career form, choose a file for `resume` (`sample-cv.pdf` is included).
- **Folder 2, Odoo webhooks.** Sends the sample payloads straight to the Odoo URLs. Put the three
  URLs in the collection variables first.

## Website configuration (for the website team)

On the server, add the URLs to `public_html/mail/config.local.php`. This file is not in git and is
not overwritten when a new build is uploaded:

```php
<?php
return [
  'odoo_webhooks' => [
    'contact' => 'https://YOUR-ODOO.odoo.com/web/hook/...',
    'career' => 'https://YOUR-ODOO.odoo.com/web/hook/...',
    'newsletter' => 'https://YOUR-ODOO.odoo.com/web/hook/...',
  ],
];
```

A form with an empty URL is emailed only.
