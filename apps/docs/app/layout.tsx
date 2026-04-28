import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Lumio Docs",
  description: "Official Lumio documentation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="main">{children}</main>
        <footer className="footer">
          <p>Lumio Documentation — <a href="https://api.lumio.dev">API Reference →</a></p>
        </footer>
      </body>
    </html>
  );
}
