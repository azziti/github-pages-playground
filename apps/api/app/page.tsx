import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Lumio API Reference</h1>
      <p>Complete reference for all public modules, functions, and types exposed by Lumio.</p>

      <div className="cards">
        <div className="card">
          <h3>runner</h3>
          <p>Define and execute automated task workflows.</p>
          <Link href="/reference#runner">View module →</Link>
        </div>
        <div className="card">
          <h3>config</h3>
          <p>Load and validate Lumio configuration files.</p>
          <Link href="/reference#config">View module →</Link>
        </div>
        <div className="card">
          <h3>Types</h3>
          <p>All exported TypeScript interfaces and types.</p>
          <Link href="/reference#types">View types →</Link>
        </div>
      </div>
    </div>
  );
}
