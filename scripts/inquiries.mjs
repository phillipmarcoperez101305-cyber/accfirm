import { openInquiries } from "../src/lib/inquiries.mjs";

const db = openInquiries();
try {
  const rows = db
    .prepare(
      `
    SELECT reference, datetime(requested_at, '+8 hours') AS requested_ph_time,
      name, email, service, message FROM inquiries ORDER BY requested_at DESC
  `,
    )
    .all();
  console.log(JSON.stringify(rows, null, 2));
} finally {
  db.close();
}
