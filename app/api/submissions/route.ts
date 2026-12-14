import { NextRequest, NextResponse } from "next/server";
import {
  deleteRecordByType,
  insertCaseSolution,
  insertClubApplication,
  insertEventRegistration,
  readDatabase,
} from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = readDatabase();
    return NextResponse.json(db);
  } catch (err) {
    console.error("Failed to read SQLite database:", err);
    return NextResponse.json(
      { error: "Could not read saved submissions from database." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = body?.type as string | undefined;
    const payload = body?.data as Record<string, unknown> | undefined;

    if (!type || !payload) {
      return NextResponse.json(
        { error: "Missing submission type or data." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    if (type === "club") {
      const entry = {
        id,
        name: String(payload.name || "").trim(),
        email: String(payload.email || "").trim(),
        scholarNo: String(payload.scholarNo || "").trim(),
        branch: String(payload.branch || "").trim(),
        year: String(payload.year || "").trim(),
        track: String(payload.track || "").trim(),
        note: String(payload.note || "").trim(),
        createdAt: now,
      };
      if (!entry.name || !entry.branch || !entry.year) {
        return NextResponse.json(
          { error: "Name, Branch, and Year are required." },
          { status: 400 }
        );
      }
      insertClubApplication(entry);
      return NextResponse.json({ ok: true, entry });
    }

    if (type === "event") {
      const entry = {
        id,
        eventId: String(payload.eventId || "").trim(),
        eventTitle: String(payload.eventTitle || "").trim(),
        name: String(payload.name || "").trim(),
        scholarNo: String(payload.scholarNo || "").trim(),
        branch: String(payload.branch || "").trim(),
        year: String(payload.year || "").trim(),
        email: String(payload.email || "").trim(),
        createdAt: now,
      };
      if (!entry.eventId || !entry.name || !entry.branch || !entry.year) {
        return NextResponse.json(
          { error: "Event, Name, Branch, and Year are required." },
          { status: 400 }
        );
      }
      insertEventRegistration(entry);
      return NextResponse.json({ ok: true, entry });
    }

    if (type === "case") {
      const entry = {
        id,
        caseId: String(payload.caseId || "").trim(),
        caseTitle: String(payload.caseTitle || "").trim(),
        author: String(payload.author || "").trim(),
        branch: String(payload.branch || "").trim(),
        year: String(payload.year || "").trim(),
        approach: String(payload.approach || "").trim(),
        deckUrl: payload.deckUrl ? String(payload.deckUrl).trim() : undefined,
        createdAt: now,
      };
      if (!entry.author || !entry.approach || !entry.branch || !entry.year) {
        return NextResponse.json(
          { error: "Author, Branch, Year, and Approach are required." },
          { status: 400 }
        );
      }
      insertCaseSolution(entry);
      return NextResponse.json({ ok: true, entry });
    }

    return NextResponse.json(
      { error: `Unknown submission type: ${type}` },
      { status: 400 }
    );
  } catch (err) {
    console.error("Failed to save to SQLite database:", err);
    return NextResponse.json(
      { error: "Failed to save submission." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const type = req.nextUrl.searchParams.get("type") as
      | "club"
      | "event"
      | "case"
      | null;
    const id = req.nextUrl.searchParams.get("id");

    if (!type || !id || !["club", "event", "case"].includes(type)) {
      return NextResponse.json(
        { error: "Valid type and id query params are required." },
        { status: 400 }
      );
    }

    const deleted = deleteRecordByType(type, id);
    return NextResponse.json({ ok: deleted });
  } catch (err) {
    console.error("Failed to delete from SQLite database:", err);
    return NextResponse.json(
      { error: "Failed to delete record." },
      { status: 500 }
    );
  }
}
