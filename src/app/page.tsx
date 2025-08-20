"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GameCard } from "@/components/game-card";
import { games, newGames } from "@/data/games";
import type { Game } from "@/data/games";
import { Separator } from "@/components/ui/separator";
import { Faq } from "@/components/faq";
import { SimpleGameCard } from "@/components/simple-game-card";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGames = useMemo(() => {
    return games
      .filter((game) =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [searchTerm]);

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

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Megah5 Games</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                {newGames.map(game => (
                    <SimpleGameCard key={game.id} game={game} />
                ))}
            </div>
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
