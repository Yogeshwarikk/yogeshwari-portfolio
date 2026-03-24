import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yogeshwari K K — Full Stack Developer & Software Trainer",
  description:
    "Full Stack Developer with MERN Stack and Python experience. Software Trainer delivering real-world, project-based training. Based in Chennai, India.",
  keywords: [
    "Full Stack Developer",
    "Software Trainer",
    "MERN Stack",
    "Python",
    "React",
    "Next.js",
    "Chennai",
  ],
  authors: [{ name: "Yogeshwari K K" }],
  openGraph: {
    title: "Yogeshwari K K — Full Stack Developer & Software Trainer",
    description:
      "Full Stack Developer with MERN Stack and Python experience. Based in Chennai, India.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogeshwari K K — Full Stack Developer & Software Trainer",
    description: "Full Stack Developer & Software Trainer based in Chennai, India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
