import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openInquiries, saveInquiry } from "../src/lib/inquiries.mjs";
import { createThrottle, readInquiry } from "../src/lib/consultation.ts";

const input = {
  name: "  Jamie O'Neil ",
  email: "jamie@example.com",
  service: "payroll",
  message: " Help with payslips ",
  consent: "on",
  website: "",
};
function parse(values) {
  return readInquiry(
    new Request("http://localhost/api/consultations/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, ...values }),
    }),
  );
}

test("maps services and trims name and message", async () => {
  assert.deepEqual(await parse({}), {
    name: "Jamie O'Neil",
    email: input.email,
    service: "Payroll Services",
    message: "Help with payslips",
  });
  assert.equal((await parse({ service: "general", message: "" })).service, "General consultation");
});

test("rejects invalid, oversized, unsolicited and incomplete requests", async () => {
  for (const values of [
    { consent: undefined },
    { website: "spam" },
    { email: "wrong" },
    { name: " " },
    { service: "fake" },
    { name: "Amy\nBcc: someone@example.com" },
    { message: "x".repeat(1201) },
    { extra: "x".repeat(9000) },
    { message: [] },
  ])
    assert.equal(await parse(values), null);
});

test("throttles short bursts, independently by client", () => {
  const allow = createThrottle();
  for (let i = 0; i < 10; i++) assert.equal(allow("a", 100), true);
  assert.equal(allow("a", 100), false);
  assert.equal(allow("b", 100), true);
  assert.equal(allow("a", 60100), true);
});

test("persists across connections and clears records after 90 days", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "inquiries-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const reference = saveInquiry(await parse({}), dir);
  const db = openInquiries(dir);
  assert.match(reference, /^CC-[A-F0-9]{12}$/);
  assert.equal(
    db.prepare("SELECT name FROM inquiries WHERE reference=?").get(reference).name,
    "Jamie O'Neil",
  );
  db.exec("UPDATE inquiries SET requested_at = datetime('now', '-91 days')");
  db.close();
  const reopened = openInquiries(dir);
  assert.equal(reopened.prepare("SELECT COUNT(*) AS n FROM inquiries").get().n, 0);
  reopened.close();
});
