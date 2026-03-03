import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { auth } from "@/lib/auth/auth";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const category = new URL(request.url).searchParams.get("category");
  const type = new URL(request.url).searchParams.get("type");

  let query = supabase
    .from("resources")
    .select("*, profiles(name, avatar_url)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (category) query = query.eq("category", category);
  if (type) query = query.eq("type", type);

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
    .from("resources")
    .insert({
      ...body,
      user_id: session.user.id,
      is_active: true,
    })
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}
