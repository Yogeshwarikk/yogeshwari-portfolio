import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Log the contact form submission (replace with email service like Resend/SendGrid)
    console.log("Contact form submission:", { name, email, message });

    // To integrate email: use Resend, SendGrid, or Nodemailer
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({ from: 'portfolio@yourdomain.com', to: 'yogeshwarikk@gmail.com', subject: `New message from ${name}`, text: message });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
