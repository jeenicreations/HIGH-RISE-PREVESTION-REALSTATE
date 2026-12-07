import { NextResponse } from "next/server";

interface EnquiryPayload {
  project?: string;
  name?: string;
  phone?: string;
  email?: string;
  preferredUnit?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in Name, Phone number, Email, and Message.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Verified submission record (ready to connect to CRM / email provider once live contact config is added)
    const enquiryRecord = {
      receivedAt: new Date().toISOString(),
      project: body.project ?? "Project 1 — High Rise Presentation",
      name,
      phone,
      email,
      preferredUnit: body.preferredUnit ?? "",
      message,
    };

    console.info("[SiteVisitEnquiry]", JSON.stringify(enquiryRecord));

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${name}. Your site visit enquiry for High Rise Presentation has been recorded.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
