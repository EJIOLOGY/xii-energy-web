import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { navigation } from "@/config/navigation";
export function SiteHeader() {
  return (
    <header className="header">
      <div className="container header-row">
        <button className="icon-btn" aria-label="Open menu">
          <Menu />
        </button>
        <Link className="wordmark" href="/">
          XII <span>ENERGY</span>
        </Link>
        <button className="icon-btn" aria-label="Search">
          <Search />
        </button>
      </div>
      <nav className="sr-only" aria-label="Primary">
        {navigation.map((n) => (
          <Link href={n.href} key={n.href}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
