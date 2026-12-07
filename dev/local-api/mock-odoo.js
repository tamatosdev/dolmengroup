// Mock Odoo webhook server for local testing: saves every JSON body it receives to
// dev/local-api/received/<form>-<time>.json and answers like Odoo ({"status":"ok"}).
// Run: node dev/local-api/mock-odoo.js   (listens on http://localhost:8070)
const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 8070);
const dir = path.join(__dirname, "received");
fs.mkdirSync(dir, { recursive: true });

http
  .createServer((req, res) => {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const form = (req.url.split("/").pop() || "unknown").replace(/[^a-z0-9_-]/gi, "");
      let parsed;
      try {
        parsed = JSON.parse(body);
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "error", message: "body is not JSON" }));
        console.log(`${new Date().toISOString()} ${req.method} ${req.url} -> 400 (not JSON)`);
        return;
      }
      const file = path.join(dir, `${form}-${Date.now()}.json`);
      fs.writeFileSync(file, JSON.stringify(parsed, null, 2));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok" }));
      console.log(`${new Date().toISOString()} ${req.method} ${req.url} -> saved ${path.basename(file)} (${Object.keys(parsed).length} fields)`);
    });
  })
  .listen(port, () => console.log(`Mock Odoo listening on http://localhost:${port}/web/hook/<form>`));
