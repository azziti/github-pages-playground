import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Lumio API Reference",
  description: "Lumio API reference documentation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="main">{children}</main>
        <footer className="footer">
          <p>Lumio API Reference — <a href="https://docs.lumio.dev">Docs →</a></p>
        </footer>
      </body>
    </html>
  );
}
