import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Lumio Documentation</h1>
      <p>Everything you need to get started with Lumio — a lightweight task runner for automated workflows.</p>

      <div className="cards">
        <div className="card">
          <h3>Guides</h3>
          <p>Step-by-step instructions for installation, configuration, and usage.</p>
          <Link href="/guides">Read guides →</Link>
        </div>
        <div className="card">
          <h3>API Reference</h3>
          <p>Full reference for all modules, functions, and types.</p>
          <a href="https://api.lumio.dev">View API →</a>
        </div>
      </div>
    </div>
  );
}
