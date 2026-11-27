import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function WritingHeader({ href, label }: { href: string; label: string }) {
  return (
    <header className="shell writing-shell writing-header">
      <Link className="writing-back" href={href}><span aria-hidden="true">←</span>{label}</Link>
      <ThemeToggle />
    </header>
  );
}
