import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dopamine UX Lab — Research-Based Feedback Testing",
  description: "Interactive testing lab comparing dopamine-driven UX feedback patterns: anticipation delays, confetti, haptics, sounds, progress psychology, and variable rewards.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
