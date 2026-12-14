import fs from "node:fs";
import path from "node:path";
// @ts-expect-error Node 24 built-in SQLite module
import { DatabaseSync } from "node:sqlite";
import type {
  CaseSolutionSubmission,
  EventRegistration,
  ProdConDatabase,
  QuerySubmission,
} from "./storage-types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "prodcon.db");

let dbInstance: InstanceType<typeof DatabaseSync> | null = null;

function getDb() {
  if (dbInstance) return dbInstance;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS queries (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      email TEXT NOT NULL,
      query TEXT NOT NULL,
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

    DROP TABLE IF EXISTS club_applications;
    DROP TABLE IF EXISTS mock_bookings;
  `);

  const caseCount = db
    .prepare("SELECT COUNT(*) as c FROM case_solutions")
    .get() as { c: number };
  if (caseCount.c === 0) {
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

  const queries = db
    .prepare(
      `SELECT id, username, email, query, created_at as createdAt
       FROM queries ORDER BY created_at DESC`
    )
    .all() as unknown as QuerySubmission[];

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
    queries,
    eventRegistrations,
    caseSolutions,
  };
}

export function insertQuery(entry: QuerySubmission): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO queries (id, username, email, query, created_at)
     VALUES (?, ?, ?, ?, ?)`
  ).run(entry.id, entry.username, entry.email, entry.query, entry.createdAt);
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
  type: "query" | "event" | "case",
  id: string
): boolean {
  const db = getDb();
  const tableMap = {
    query: "queries",
    event: "event_registrations",
    case: "case_solutions",
  } as const;
  const table = tableMap[type];
  const res = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}
