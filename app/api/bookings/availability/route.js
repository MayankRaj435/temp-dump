import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json({ error: "date required" }, { status: 400 });
  }

  const start = new Date(`${date}T00:00:00`);
  const end = new Date(`${date}T23:59:59`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("starts_at")
    .gte("starts_at", start.toISOString())
    .lte("starts_at", end.toISOString())
    .neq("status", "cancelled");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const booked = (data || []).map((b) => b.starts_at);
  return NextResponse.json({ booked });
}
