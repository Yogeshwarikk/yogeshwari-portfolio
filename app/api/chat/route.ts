import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages, systemContext } = await req.json();

    const formattedMessages = messages.map((m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    }));

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 512,
        system: systemContext,
        messages: formattedMessages,
      }),
    });

    if (!response.ok) {
      // Fallback to predefined answers if API key not configured
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
      const reply = getFallbackReply(lastMessage);
      return NextResponse.json({ reply });
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "I couldn't generate a response.";
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Sorry, I'm having trouble right now. Please try again!" },
      { status: 200 }
    );
  }
}

function getFallbackReply(input: string): string {
  if (input.includes("skill") || input.includes("tech") || input.includes("stack")) {
    return "Yogeshwari is skilled in React, Next.js, Node.js, Python, Django, Flask, MongoDB, MySQL, PostgreSQL, Git, Docker, and Azure — covering the full MERN stack and Python web development.";
  }
  if (input.includes("project")) {
    return "Yogeshwari has built 6 projects: Cyber AI Sentinel (AI cybersecurity), CodeForge AI (coding assistant), Smart Job Tracker, Chennai Bus Pass Checker, FixNearMe (location-based services), and SalesNexa (sales analytics). Check the Projects section for live demos!";
  }
  if (input.includes("experience") || input.includes("work") || input.includes("job")) {
    return "Yogeshwari is currently a Software Trainer at Sarva Suthasana. Previously a Technical Associate at Elysium Academy and a Process Engineer at Hiya Tech Solution. She has 2+ years of professional experience.";
  }
  if (input.includes("contact") || input.includes("hire") || input.includes("reach")) {
    return "You can reach Yogeshwari via the contact form on this page, or connect on LinkedIn (yogeshwarikumaran-k-k) or GitHub (Yogeshwarikk).";
  }
  if (input.includes("education") || input.includes("degree") || input.includes("university")) {
    return "Yogeshwari holds a BSc in Computer Science from Kamaraj University (2024) with an 80% score.";
  }
  if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
    return "Hello! 👋 I'm here to help you learn more about Yogeshwari. You can ask about her skills, projects, experience, or how to get in touch!";
  }
  return "Great question! You can explore the sections on this portfolio for details about Yogeshwari's skills, projects, and experience. Want to know about something specific?";
}
