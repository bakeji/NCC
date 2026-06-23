// app/api/form/route.ts
import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";

export async function POST(req: Request) {
  const data = await req.json();

  let subject = "";
  let html = "";

  if (data.type === "contact") {
    subject = "New Contact Form Message";
    html = `
      <h2>Contact Form</h2>
      <p><b>Name:</b> ${data.name}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>phone Number:</b> ${data.phone}</p>
      <p><b>Subject:</b> ${data.subject}</p>
      <p><b>Message:</b> ${data.message}</p>
    `;
  }

  if (data.type === "prayerRequest") {
    subject = "New Prayer Requests";
    html = `
      <h2>Prayer Requests</h2>
      <p><b>Name:</b> ${data.name}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Phone:</b> ${data.phone}</p>
      <p><b>Request Type:</b> ${data.requestType}</p>
      <p><b>Request:</b> ${data.request}</p>
      
    `;
  }

  await resend.emails.send({
    from: "NCCifako Website<onboarding@resend.dev>",
    to: "nccifako@gmail.com",
    subject,
    html,
  });

  return NextResponse.json({ success: true });
}