import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");

    if (!userId) {
        return NextResponse.json({ role: null }, { status: 200 });
    }

    try {
        const { data, error } = await supabaseAdmin
            .from("user_roles")
            .select("role")
            .eq("user_id", userId)
            .single();

        if (error || !data) {
            return NextResponse.json({ role: null }, { status: 200 });
        }

        return NextResponse.json({ role: data.role }, { status: 200 });
    } catch (error) {
        console.error("Error fetching user role:", error);
        return NextResponse.json({ role: null }, { status: 200 });
    }
}
