import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    // TODO: integrate with email service or CRM
    console.log("contact form submission", data);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: "invalid request" }, { status: 400 });
  }
}
