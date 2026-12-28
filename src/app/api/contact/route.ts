import { NextResponse } from "next/server";
import { developerProfile } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please provide your name (2–120 characters).",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please include 10–4000 characters describing your inquiry.",
        },
        { status: 400 }
      );
    }

    // Optional Resend email transport when configured in production environment
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL?.trim() ||
            "Portfolio <onboarding@resend.dev>",
          to: [developerProfile.contactEmail],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json(
          {
            ok: true,
            delivered: true,
            message: `Message delivered to ${developerProfile.shortName}. Thank you for reaching out.`,
          },
          { status: 200 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        message: `Inquiry validated for ${name}. No automated mail relay is configured on this deployment — please open the prefilled email draft below or write directly to ${developerProfile.contactEmail}.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
