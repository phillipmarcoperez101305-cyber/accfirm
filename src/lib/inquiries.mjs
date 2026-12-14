import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { join } from "node:path";

export function openInquiries(directory = process.env.INQUIRY_DIR || "./data") {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, "inquiries.sqlite"));
  db.exec(`
    PRAGMA busy_timeout = 3000;
    PRAGMA secure_delete = ON;
    CREATE TABLE IF NOT EXISTS inquiries (
      reference TEXT PRIMARY KEY,
      requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL,
      message TEXT NOT NULL
    );
    DELETE FROM inquiries WHERE requested_at < datetime('now', '-90 days');
  `);
  return db;
}

export function saveInquiry({ name, email, service, message }, directory) {
  const db = openInquiries(directory);
  try {
    const reference = "CC-" + randomBytes(6).toString("hex").toUpperCase();
    db.prepare(
      "INSERT INTO inquiries (reference, name, email, service, message) VALUES (?, ?, ?, ?, ?)",
    ).run(reference, name, email, service, message);
    return reference;
  } finally {
    db.close();
  }
}
