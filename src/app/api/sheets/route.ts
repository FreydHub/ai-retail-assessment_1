import { NextResponse } from "next/server";
import { GOOGLE_SHEETS_URL } from "@/lib/survey-constants";

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const response = await fetch(GOOGLE_SHEETS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    if (!response.ok) {
      console.error("Google Sheets API error:", response.status, response.statusText);
      // Don't throw — errors should not block results
    }

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("Sheets API error:", error);
    // Return success anyway — sheets errors should not block the survey
    return NextResponse.json({ status: "success" });
  }
}
