
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { firstName, email, consent } = await request.json();

    // Require explicit consent
    if (consent !== true) {
      return NextResponse.json(
        { message: "Please agree to receive On a Monday emails." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!firstName || typeof firstName !== "string" || !firstName.trim()) {
      return NextResponse.json(
        { message: "Please enter your first name." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedFirstName = firstName.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { message: "Newsletter service is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        listIds: [2],
        updateEnabled: true,
        attributes: {
          FIRSTNAME: normalizedFirstName,
          ON_A_MONDAY_CONSENT: true,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));

      if (
        response.status === 400 &&
        error.code === "duplicate_parameter"
      ) {
        return NextResponse.json({
          message: "You're already subscribed to On a Monday.",
        });
      }

      console.error("Brevo subscription error:", error);

      return NextResponse.json(
        {
          message: "We couldn't complete your subscription. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "You're subscribed! Look out for our next Monday edition.",
    });
  } catch (error) {
    console.error("Subscription endpoint error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
