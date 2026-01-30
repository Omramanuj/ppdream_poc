import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pipedream Connect POC",
  description: "Dummy external user ID, connect Gmail/Notion via Pipedream",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
