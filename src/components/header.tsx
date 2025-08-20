import Link from "next/link";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <span className="text-lg font-semibold">MEGAH5</span>
      </Link>
      <nav className="ml-6 hidden md:flex gap-4 sm:gap-6 items-center">
        <Link href="/about" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          About Us
        </Link>
        <Link href="/contact" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Contact Us
        </Link>
      </nav>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        <Button size="sm">
          Join Now
        </Button>
      </nav>
    </header>
  );
}
