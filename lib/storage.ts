import fs from "node:fs";
import path from "node:path";
// @ts-expect-error Node 24 built-in SQLite module
import { DatabaseSync } from "node:sqlite";
import type {
  CaseSolutionSubmission,
  ClubApplication,
  EventRegistration,
  ProdConDatabase,
} from "./storage-types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "prodcon.db");
const LEGACY_JSON_PATH = path.join(DATA_DIR, "submissions.json");

let dbInstance: InstanceType<typeof DatabaseSync> | null = null;

function getDb() {
  if (dbInstance) return dbInstance;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS club_applications (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      scholar_no TEXT NOT NULL,
      branch TEXT NOT NULL,
      year TEXT NOT NULL,
      track TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS event_registrations (
      id TEXT PRIMARY KEY,
      event_id TEXT NOT NULL,
      event_title TEXT NOT NULL,
      name TEXT NOT NULL,
      scholar_no TEXT NOT NULL,
      branch TEXT NOT NULL,
      year TEXT NOT NULL,
      email TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS case_solutions (
      id TEXT PRIMARY KEY,
      case_id TEXT NOT NULL,
      case_title TEXT NOT NULL,
      author TEXT NOT NULL,
      branch TEXT NOT NULL,
      year TEXT NOT NULL,
      approach TEXT NOT NULL,
      deck_url TEXT,
      created_at TEXT NOT NULL
    );

    DROP TABLE IF EXISTS mock_bookings;
  `);

  // One-time import from legacy submissions.json if tables are empty
  const clubCount = db
    .prepare("SELECT COUNT(*) as c FROM club_applications")
    .get() as { c: number };
  const caseCount = db
    .prepare("SELECT COUNT(*) as c FROM case_solutions")
    .get() as { c: number };

  if (clubCount.c === 0 && caseCount.c === 0 && fs.existsSync(LEGACY_JSON_PATH)) {
    try {
      const legacy = JSON.parse(
        fs.readFileSync(LEGACY_JSON_PATH, "utf-8")
      ) as Partial<ProdConDatabase>;

      const insertClub = db.prepare(
        `INSERT OR IGNORE INTO club_applications (id, name, email, scholar_no, branch, year, track, note, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );
      for (const a of legacy.clubApplications ?? []) {
        insertClub.run(
          a.id,
          a.name,
          a.email,
          a.scholarNo,
          a.branch,
          a.year,
          a.track,
          a.note || "",
          a.createdAt
        );
      }

      const insertEvent = db.prepare(
        `INSERT OR IGNORE INTO event_registrations (id, event_id, event_title, name, scholar_no, branch, year, email, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );
      for (const r of legacy.eventRegistrations ?? []) {
        insertEvent.run(
          r.id,
          r.eventId,
          r.eventTitle,
          r.name,
          r.scholarNo,
          r.branch,
          r.year,
          r.email,
          r.createdAt
        );
      }

      const insertCase = db.prepare(
        `INSERT OR IGNORE INTO case_solutions (id, case_id, case_title, author, branch, year, approach, deck_url, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );
      for (const s of legacy.caseSolutions ?? []) {
        insertCase.run(
          s.id,
          s.caseId,
          s.caseTitle,
          s.author,
          s.branch,
          s.year,
          s.approach,
          s.deckUrl ?? null,
          s.createdAt
        );
      }
    } catch {
      // Ignore legacy parse issues
    }
  }

  // Ensure default seed examples exist if case_solutions is still empty
  const afterCaseCount = db
    .prepare("SELECT COUNT(*) as c FROM case_solutions")
    .get() as { c: number };
  if (afterCaseCount.c === 0) {
    const insertCase = db.prepare(
      `INSERT OR IGNORE INTO case_solutions (id, case_id, case_title, author, branch, year, approach, deck_url, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    insertCase.run(
      "sub-seed-1",
      "case-zepto-unit-economics",
      "Zepto Quick-Commerce Unit Economics & Dark Store Profitability",
      "Aarav Verma",
      "Computer Science & Engineering (CSE)",
      "3rd Year",
      "Modeled dark-store payback by lifting AOV from ₹460 to ₹545 via private-label staples + 2-order apartment batching to drop rider payout by ₹11/order.",
      null,
      "Seed Example"
    );
    insertCase.run(
      "sub-seed-2",
      "case-spotify-india-freemium",
      "Spotify India: Converting Free Listeners into Paid Subscribers",
      "Ananya Tiwari",
      "Electronics & Communication (ECE)",
      "4th Year",
      "Proposed ₹19 exam-week ad-free pass + UPI Autopay 1-tap intent trigger right when campus commuters lose cellular signal.",
      null,
      "Seed Example"
    );
  }

  dbInstance = db;
  return db;
}

export function readDatabase(): ProdConDatabase {
  const db = getDb();

  const clubApplications = db
    .prepare(
      `SELECT id, name, email, scholar_no as scholarNo, branch, year, track, note, created_at as createdAt
       FROM club_applications ORDER BY created_at DESC`
    )
    .all() as unknown as ClubApplication[];

  const eventRegistrations = db
    .prepare(
      `SELECT id, event_id as eventId, event_title as eventTitle, name, scholar_no as scholarNo, branch, year, email, created_at as createdAt
       FROM event_registrations ORDER BY created_at DESC`
    )
    .all() as unknown as EventRegistration[];

  const caseSolutions = db
    .prepare(
      `SELECT id, case_id as caseId, case_title as caseTitle, author, branch, year, approach, deck_url as deckUrl, created_at as createdAt
       FROM case_solutions ORDER BY created_at DESC`
    )
    .all() as unknown as CaseSolutionSubmission[];

  return {
    clubApplications,
    eventRegistrations,
    caseSolutions,
  };
}

export function insertClubApplication(entry: ClubApplication): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO club_applications (id, name, email, scholar_no, branch, year, track, note, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    entry.id,
    entry.name,
    entry.email,
    entry.scholarNo,
    entry.branch,
    entry.year,
    entry.track,
    entry.note,
    entry.createdAt
  );
}

export function insertEventRegistration(entry: EventRegistration): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO event_registrations (id, event_id, event_title, name, scholar_no, branch, year, email, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    entry.id,
    entry.eventId,
    entry.eventTitle,
    entry.name,
    entry.scholarNo,
    entry.branch,
    entry.year,
    entry.email,
    entry.createdAt
  );
}

export function insertCaseSolution(entry: CaseSolutionSubmission): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO case_solutions (id, case_id, case_title, author, branch, year, approach, deck_url, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    entry.id,
    entry.caseId,
    entry.caseTitle,
    entry.author,
    entry.branch,
    entry.year,
    entry.approach,
    entry.deckUrl ?? null,
    entry.createdAt
  );
}

export function deleteRecordByType(
  type: "club" | "event" | "case",
  id: string
): boolean {
  const db = getDb();
  const tableMap = {
    club: "club_applications",
    event: "event_registrations",
    case: "case_solutions",
  } as const;
  const table = tableMap[type];
  const res = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}
