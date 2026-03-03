import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AICall — AI-Powered Call Center Platform",
  description:
    "Transform your business communications with AI voice agents. 24/7 automated calling, intelligent routing, and seamless CRM integration. Powered by enterprise-grade voice AI.",
  keywords: [
    "AI call center",
    "voice AI",
    "automated calling",
    "AI receptionist",
    "call center automation",
    "white label voice AI",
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
