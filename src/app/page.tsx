"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GameCard } from "@/components/game-card";
import { games } from "@/data/games";
import type { Game } from "@/data/games";
import { RecommendationTool } from "@/components/recommendation-tool";
import { Separator } from "@/components/ui/separator";
import { Faq } from "@/components/faq";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | "all">("all");

  const genres = ["all", ...Array.from(new Set(games.map((game) => game.genre)))];

  const filteredGames = useMemo(() => {
    return games
      .filter((game) =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((game) =>
        selectedGenre !== "all" ? game.genre === selectedGenre : true
      );
  }, [searchTerm, selectedGenre]);

  const featuredGames = useMemo(() => games.slice(0, 3), []);

  return (
    <div className="flex flex-col">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Megah5 Papua – New Gaming Platform with Rewards
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Megah5 brings Papua a new online gaming platform. Enjoy free games, daily rewards, and exciting local entertainment. Join now and start playing!
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {featuredGames.map((game, index) => (
                <div key={game.id} className={`rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 ${index === 0 ? 'col-span-2' : ''}`}>
                    <GameCard game={game} isFeatured={index === 0} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Megah5 Games</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Search, filter, and find the perfect game for your mood.
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-5xl py-12">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
                <Input
                  type="search"
                  placeholder="Search games by title..."
                  className="w-full pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search games by title"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {genres.map((genre) => (
                  <Button
                    key={genre}
                    variant={selectedGenre === genre ? "default" : "outline"}
                    onClick={() => setSelectedGenre(genre)}
                    className="capitalize shrink-0"
                  >
                    {genre}
                  </Button>
                ))}
              </div>
            </div>
            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGames.map((game: Game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">No games found. Try a different search or filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Separator className="my-12" />

      <section id="recommendations" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <RecommendationTool />
        </div>
      </section>

      <Separator className="my-12" />

      <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Faq />
        </div>
      </section>
    </div>
  );
}
