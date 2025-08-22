import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Share2, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Game } from "@/data/games";
import { cn } from "@/lib/utils";

interface GameCardProps {
  game: Game;
  isFeatured?: boolean;
}

export function GameCard({ game, isFeatured = false }: GameCardProps) {
  const handleShare = (platform: "twitter" | "facebook") => {
    const text = encodeURIComponent(`Check out this cool game: ${game.title}!`);
    const url = encodeURIComponent(
      `https://megah5-example.com/game/${game.slug}`
    );

    let shareUrl = "";
    if (platform === "twitter") {
      shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    } else if (platform === "facebook") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative">
        <Image
          src={game.thumbnail}
          alt={`Thumbnail for ${game.title}`}
          width={600}
          height={400}
          className="object-cover w-full"
          data-ai-hint={`${game.genre.toLowerCase()} game`}
        />
        <Badge
          variant={
            game.genre === 'Action' ? 'destructive' :
            game.genre === 'Puzzle' ? 'default' :
            game.genre === 'Strategy' ? 'secondary' :
            'outline'
          }
          className={cn(
            "absolute top-2 right-2"
          )}
        >
          {game.genre}
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="font-headline">{game.title}</CardTitle>
        <CardDescription>{game.description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto flex justify-between items-center">
        <div className="flex gap-2">
            <Button asChild variant="default" className="bg-primary hover:bg-primary/90">
              <Link href="https://wintru7.bet/gameList/MG888H5/SLOT/0/0">Play Now</Link>
            </Button>
            {game.slug === 'cosmic-collapse' && (
                <Button asChild variant="outline">
                    <Link href="https://wintru7.bet/gameList/MG888H5/SLOT/0/0">Download Now</Link>
                </Button>
            )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5 text-accent" />
              <span className="sr-only">Share game</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => handleShare("twitter")}>
              Share on Twitter
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleShare("facebook")}>
              Share on Facebook
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
