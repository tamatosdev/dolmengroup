// End-to-end test of the forms API against the local PHP server and mock Odoo.
// Needs: the local API on :8080 and mock-odoo.js on :8070 (see README.md).
// Run: node dev/local-api/test-forms.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const API = process.env.API || "http://localhost:8080/mail/send.php";
const RECEIVED = path.join(__dirname, "received");
const MAIL_LOG = path.join(__dirname, "logs", "mail.log");
const CV = path.join(__dirname, "..", "..", "docs", "odoo", "sample-cv.pdf");
const unique = Date.now(); // keeps runs from tripping the 2-minute duplicate guard

const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok, detail });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const receivedFiles = () => (fs.existsSync(RECEIVED) ? fs.readdirSync(RECEIVED) : []);
const mailLog = () => (fs.existsSync(MAIL_LOG) ? fs.readFileSync(MAIL_LOG, "utf8") : "");

async function postJson(body, dryRun) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(dryRun ? { "X-Dry-Run": "1" } : {}) },
    body: JSON.stringify(body),
  });
  return { status: res.status, json: await res.json().catch(() => null) };
}

async function postCareer(fields, file, dryRun) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  if (file) form.append("resume", new Blob([file.data], { type: file.type }), file.name);
  const res = await fetch(API, { method: "POST", headers: dryRun ? { "X-Dry-Run": "1" } : {}, body: form });
  return { status: res.status, json: await res.json().catch(() => null) };
}

const expectKeys = (obj, keys) => keys.filter((k) => !(k in (obj || {})));
const META = ["form_name", "form_type", "source", "page_url", "submitted_at"];
const CONTACT_KEYS = [...META, "name", "phone", "email", "enquiry_type", "message", "consent", "consent_text"];
const CAREER_KEYS = [...META, "name", "phone", "email", "location", "position", "cover_letter", "consent", "consent_text", "resume_filename", "resume_mimetype", "resume_size_bytes", "resume_base64"];
const NEWSLETTER_KEYS = [...META, "email"];

(async () => {
  const contact = { type: "contact", name: "Ali Khan", phone: "+92 300 1234567", email: `ali.${unique}@example.com`, enquiry: "Commercial Offices", message: "Office space at The Harbour Front?", consent: true };
  const newsletter = { type: "newsletter", email: `news.${unique}@example.com` };
  const cvData = fs.readFileSync(CV);
  const cv = { name: "Sara Ahmed CV.pdf", type: "application/pdf", data: cvData };
  const career = { type: "career", name: "Sara Ahmed", phone: "+92 321 7654321", email: `sara.${unique}@example.com`, location: "Karachi", category: "Marketing & PR", coverLetter: "Five years in brand marketing.", consent: "1" };

  // 1. Dry runs: payload returned, nothing sent.
  const before = { files: receivedFiles().length, log: mailLog().length };
  let r = await postJson(contact, true);
  check("dry run: Contact Form", r.status === 200 && r.json?.dry_run && r.json.odoo_payload.form_name === "Contact Form" && !expectKeys(r.json.odoo_payload, CONTACT_KEYS).length, `missing: ${expectKeys(r.json?.odoo_payload, CONTACT_KEYS)}`);
  r = await postJson(newsletter, true);
  check("dry run: Newsletter Form", r.status === 200 && r.json?.odoo_payload.form_name === "Newsletter Form" && !expectKeys(r.json.odoo_payload, NEWSLETTER_KEYS).length);
  r = await postCareer(career, cv, true);
  check("dry run: Career Form", r.status === 200 && r.json?.odoo_payload.form_name === "Career Form" && !expectKeys(r.json.odoo_payload, CAREER_KEYS).length, `missing: ${expectKeys(r.json?.odoo_payload, CAREER_KEYS)}`);
  await sleep(500);
  check("dry runs sent nothing (no email, no Odoo)", receivedFiles().length === before.files && mailLog().length === before.log);

  // 2. Validation.
  r = await postJson({ ...contact, consent: false }, true);
  check("contact without consent -> 400", r.status === 400 && /agree/i.test(r.json?.error));
  r = await postJson({ ...contact, email: "not-an-email" }, true);
  check("contact with bad email -> 400", r.status === 400 && /valid email/i.test(r.json?.error));
  r = await postJson({ ...contact, message: "" }, true);
  check("contact without message -> 400", r.status === 400);
  r = await postJson({ type: "newsletter", email: "" }, true);
  check("newsletter without email -> 400", r.status === 400);
  r = await postCareer(career, null, true);
  check("career without CV -> 400", r.status === 400 && /upload your CV/i.test(r.json?.error));
  r = await postCareer(career, { name: "cv.txt", type: "text/plain", data: Buffer.from("hello") }, true);
  check("career with .txt CV -> 400", r.status === 400 && /PDF, DOC or DOCX/i.test(r.json?.error));
  r = await postCareer(career, { name: "big.pdf", type: "application/pdf", data: Buffer.alloc(5 * 1024 * 1024 + 10, 65) }, true);
  check("career with CV over 5 MB -> 400", r.status === 400 && /5 MB/i.test(r.json?.error), r.json?.error);

  // 3. Real submissions: emailed (to the log) and sent to mock Odoo.
  const start = new Set(receivedFiles());
  r = await postJson(contact, false);
  check("submit Contact Form -> 200", r.status === 200 && r.json?.ok, JSON.stringify(r.json));
  r = await postJson(newsletter, false);
  check("submit Newsletter Form -> 200", r.status === 200 && r.json?.ok, JSON.stringify(r.json));
  r = await postCareer(career, cv, false);
  check("submit Career Form -> 200", r.status === 200 && r.json?.ok, JSON.stringify(r.json));
  await sleep(800);

  const fresh = receivedFiles().filter((f) => !start.has(f));
  const read = (prefix) => fresh.filter((f) => f.startsWith(prefix)).map((f) => JSON.parse(fs.readFileSync(path.join(RECEIVED, f), "utf8")));
  const [c] = read("contact-"), [n] = read("newsletter-"), [k] = read("career-");
  check("Odoo got Contact Form with every field", c && !expectKeys(c, CONTACT_KEYS).length && c.name === contact.name && c.enquiry_type === contact.enquiry && c.message === contact.message && c.consent === true, c ? `missing: ${expectKeys(c, CONTACT_KEYS)}` : "nothing received");
  check("Odoo got Newsletter Form with every field", n && !expectKeys(n, NEWSLETTER_KEYS).length && n.email === newsletter.email);
  check("Odoo got Career Form with every field", k && !expectKeys(k, CAREER_KEYS).length && k.location === "Karachi" && k.position === "Marketing & PR" && k.cover_letter === career.coverLetter, k ? `missing: ${expectKeys(k, CAREER_KEYS)}` : "nothing received");
  if (k) {
    const decoded = Buffer.from(k.resume_base64, "base64");
    const same = crypto.createHash("sha256").update(decoded).digest("hex") === crypto.createHash("sha256").update(cvData).digest("hex");
    check("CV in Odoo payload is byte-identical to the uploaded file", same && k.resume_size_bytes === cvData.length && k.resume_mimetype === "application/pdf" && k.resume_filename === "Sara Ahmed CV.pdf", `${k.resume_filename} ${k.resume_size_bytes} bytes`);
  }
  check("submitted_at is Pakistan time (+05:00)", c && /\+05:00$/.test(c.submitted_at), c?.submitted_at);
  const log = mailLog();
  check("all three emails written to the mail log", log.includes(contact.email) && log.includes(newsletter.email) && log.includes(career.email) && log.includes("Attachment: Sara Ahmed CV.pdf"));

  // 4. Duplicate guard: same contact again within 2 minutes -> success, but not sent again.
  const beforeDup = receivedFiles().length;
  r = await postJson(contact, false);
  await sleep(500);
  check("duplicate Contact Form -> 200 but not sent to Odoo again", r.status === 200 && receivedFiles().length === beforeDup);

  // Report
  const width = Math.max(...results.map((x) => x.name.length));
  for (const x of results) console.log(`${x.ok ? "PASS" : "FAIL"}  ${x.name.padEnd(width)}  ${x.ok ? "" : x.detail}`);
  const failed = results.filter((x) => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
