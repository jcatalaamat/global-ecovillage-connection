import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { auth } from "@/lib/auth/auth";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const villageId = new URL(request.url).searchParams.get("village_id");
  if (!villageId)
    return NextResponse.json({ error: "village_id required" }, { status: 400 });

  const { data, error } = await supabase
    .from("reviews")
    .select("*, profiles(name, avatar_url)")
    .eq("village_id", villageId)
    .order("created_at", { ascending: false });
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

  // Check for existing review
  const { data: existing } = await supabase
    .from("reviews")
    .select("id")
    .eq("village_id", body.village_id)
    .eq("user_id", session.user.id)
    .single();
  if (existing)
    return NextResponse.json(
      { error: "You already reviewed this village" },
      { status: 409 }
    );

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      village_id: body.village_id,
      user_id: session.user.id,
      rating: body.rating,
      title: body.title,
      body: body.body,
    })
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}
