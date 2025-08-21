import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Game } from "@/data/games";

interface SimpleGameCardProps {
  game: Omit<Game, 'description' | 'platform' | 'genre'>;
}

export function SimpleGameCard({ game }: SimpleGameCardProps) {
  return (
    <div className="flex flex-col gap-2 items-center">
        <Image
          src={game.thumbnail}
          alt={`Thumbnail for ${game.title}`}
          width={200}
          height={200}
          className="object-cover w-full rounded-lg"
          data-ai-hint="slot game"
        />
        <h3 className="font-semibold text-center text-sm">{game.title}</h3>
        <Button asChild variant="default" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground uppercase text-xs py-1 h-auto rounded-full font-bold">
          <Link href="https://wintru7.bet/gameList/MG888H5/SLOT/0/0">Play</Link>
        </Button>
    </div>
  );
}
