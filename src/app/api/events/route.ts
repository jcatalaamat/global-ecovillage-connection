import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { auth } from "@/lib/auth/auth";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const villageId = new URL(request.url).searchParams.get("village_id");

  let query = supabase
    .from("events")
    .select("*, villages(name, slug)")
    .gte("end_date", new Date().toISOString())
    .order("start_date");
  if (villageId) query = query.eq("village_id", villageId);

  const { data, error } = await query;
  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const supabase = await createClient();
  const body = await request.json();

  const { data, error } = await supabase
    .from("events")
    .insert({
      ...body,
      created_by: session.user.id,
    })
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}
