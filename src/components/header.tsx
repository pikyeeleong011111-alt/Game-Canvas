import Link from "next/link";
import { Gamepad2 } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <Gamepad2 className="h-6 w-6 text-primary" />
        <span className="ml-2 text-lg font-semibold">Game Canvas</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Link href="/#games" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Games
        </Link>
        <Link href="/#recommendations" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Recommendations
        </Link>
        <Button variant="outline" size="sm">
          Sign In
        </Button>
      </nav>
    </header>
  );
}
