import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { auth } from "@/lib/auth/auth";
import { slugify } from "@/lib/utils/slugify";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const type = searchParams.get("type");
  const country = searchParams.get("country");
  const limit = parseInt(searchParams.get("limit") || "50");
  const offset = parseInt(searchParams.get("offset") || "0");

  let query = supabase
    .from("villages")
    .select("*", { count: "exact" })
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (search)
    query = query.or(
      `name.ilike.%${search}%,country.ilike.%${search}%,region.ilike.%${search}%`
    );
  if (type) query = query.eq("type", type);
  if (country) query = query.eq("country", country);

  const { data, count, error } = await query;
  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data, total: count });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const supabase = await createClient();
  const body = await request.json();
  const slug = slugify(body.name);

  const { data, error } = await supabase
    .from("villages")
    .insert({
      ...body,
      slug,
      submitted_by: session.user.id,
      status: "pending",
    })
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  // Insert practices if provided
  if (body.practices && body.practices.length > 0) {
    const practiceRows = body.practices.map((practiceId: string) => ({
      village_id: data.id,
      practice_id: practiceId,
    }));
    await supabase.from("village_practices").insert(practiceRows);
  }

  return NextResponse.json({ data }, { status: 201 });
}
