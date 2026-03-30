import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPBR Guide",
  description: "English guide site for One Piece Bounty Rush",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "16px", borderBottom: "1px solid #ddd" }}>
          <nav style={{ display: "flex", gap: "16px" }}>
            <Link href="/en">Home</Link>
            <Link href="/en/tier-list">Tier List</Link>
            <Link href="/en/characters">Characters</Link>
          </nav>
        </header>

        <main style={{ maxWidth: 900, margin: "0 auto", padding: "24px" }}>
          {children}
        </main>

        <footer style={{ padding: "16px", borderTop: "1px solid #ddd" }}>
          OPBR Guide
        </footer>
      </body>
    </html>
  );
}
