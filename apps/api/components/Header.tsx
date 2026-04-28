import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="header-logo">Lumio API</Link>
        <nav>
          <ul className="header-nav">
            <li><Link href="/reference">Reference</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
