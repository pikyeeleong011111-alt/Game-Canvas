import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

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
      <nav className="ml-auto flex gap-2 sm:gap-4 items-center">
        <Button size="sm" asChild>
          <Link href="https://wintru7.bet/gameList/MG888H5/SLOT/0/0">Join Now</Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu</SheetTitle>
            </SheetHeader>
            <div className="grid gap-4 py-6">
              <Link
                href="/about"
                className="text-lg font-medium hover:underline underline-offset-4"
                prefetch={false}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-lg font-medium hover:underline underline-offset-4"
                prefetch={false}
              >
                Contact Us
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
