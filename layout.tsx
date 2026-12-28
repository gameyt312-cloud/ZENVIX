import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZENVIX — Your Own AI Workspace",
  description: "Chat, Code, Create Images, Cook, Make Music and more — powered by ZENVIX AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
