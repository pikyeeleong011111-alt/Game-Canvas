import Link from "next/link";
import { Twitter, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Game Canvas Inc. All rights reserved.
      </p>
      <nav className="sm:ml-auto flex gap-4 sm:gap-6">
        <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
          Terms of Service
        </Link>
        <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
          Privacy
        </Link>
        <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
                <Twitter className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
             <Link href="#" aria-label="Facebook">
                <Facebook className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
             <Link href="#" aria-label="Instagram">
                <Instagram className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
        </div>
      </nav>
    </footer>
  );
}
