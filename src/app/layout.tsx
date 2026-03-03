import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AICall — Your AI Receptionist, 24/7 | Plans from $29/mo",
  description:
    "Never miss a business call again. AICall provides AI-powered voice agents that answer calls, book appointments, and qualify leads 24/7. Plans starting at $29/month.",
  keywords: [
    "AI receptionist",
    "AI phone answering",
    "virtual receptionist",
    "automated call answering",
    "AI call center",
    "business phone AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
