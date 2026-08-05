import { NextResponse, type NextRequest } from "next/server";
import { submitLead } from "@/lib/leads/action";

/** POST /api/lead — used by the chatbot widget and as a no-JS fallback. */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: ["Invalid request."] } }, { status: 400 });
  }
  const result = await submitLead(body);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
