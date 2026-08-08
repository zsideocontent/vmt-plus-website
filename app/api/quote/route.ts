import { NextResponse } from "next/server";

// TODO: this currently only logs the submission server-side. Real delivery
// to vmtpluswork@gmail.com needs one of:
//   1. An email API key (e.g. Resend, SendGrid) set as a Vercel env var, or
//   2. A Web3Forms/Formspree access key (Ray completes their quick signup,
//      hands over the key).
// Until one of those is wired up, submitted leads are NOT actually reaching
// VMT Plus's inbox — see the deployment summary for details.

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, pickup, dropoff, details } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    console.log("New VMT Plus quote request:", {
      name,
      email,
      phone,
      pickup,
      dropoff,
      details,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}
