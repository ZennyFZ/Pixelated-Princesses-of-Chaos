"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Crown, Gamepad2, Heart, Star } from "lucide-react";
import Image from "next/image";
import { Loading_Icon, Website_Logo } from "@/constraints/ImagePath";
import Link from "next/link";
import { SteamService } from "@/apis";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useQuery } from "@tanstack/react-query";
import { RecentReview } from "./api/reviews/route";
import { Loading } from "@/components/Loading";
import { Timeline } from "./_components/Timeline";

export default function PixelatedPrincessesLanding() {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);
  const [currentQuote, setCurrentQuote] = useState(0);

  const chaosQuotes = [
    "WHY DOES THIS BOSS ONE-SHOT ME??!111",
    "My Handheld suddently can talk!?",
    "I see Winnie the Pooh in my dreams now 🐻",
    "This NPC is literally my husband now 💕",
    "My potato PC is crying but we're still gaming! 🥔",
    "✨ Glitter bomb deployed on this bug! ✨",
    "uwu this game broke my heart and my keyboard",
  ];

  const { data: recentReviews, isLoading } = useQuery({
    queryKey: ["recentReviews"],
    queryFn: async (): Promise<RecentReview[]> => {
      const data = await SteamService.getRecentReviews();
      return data;
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % chaosQuotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const createSparkle = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newSparkle = { id: Date.now(), x, y };

    setSparkles((prev) => [...prev, newSparkle]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background relative overflow-hidden p-2">
      {/* Floating sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute pointer-events-none sparkle"
          style={{ left: sparkle.x, top: sparkle.y }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
      ))}

      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center scroll-smooth">
        <div className="max-w-4xl mx-auto">
          <Image
            src={Website_Logo}
            alt="Pixelated Princesses Logo"
            className="rounded-full mx-auto"
            width={150}
            height={150}
          />
          <h1 className="text-6xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Pixelated Princesses
            </span>
            <br />
            <span className="text-4xl text-foreground">of Chaos</span>
          </h1>
          <div className="bg-card/80 backdrop-blur-sm border-2 border-primary/30 rounded-lg p-6 mb-8 pixel-border">
            <p className="text-lg text-muted-foreground mb-4 italic">
              "{chaosQuotes[currentQuote]}"
            </p>
            <Badge variant="secondary" className="glow">
              <Sparkles className="w-3 h-3 mr-1" />
              Live Chaos Quote
            </Badge>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <Link
              href={"https://steamcommunity.com/groups/chaosPrincesses"}
              target="_blank"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-xl glow cursor-pointer"
                onClick={createSparkle}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Join the Chaos on Steam!
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
            </Link>

            <Link
              href={"https://store.steampowered.com/curator/45773453/"}
              target="_blank"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-xl glow cursor-pointer"
                onClick={createSparkle}
              >
                <Heart className="w-5 h-5 mr-2" />
                Follow our curator page!
                <Heart className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-16 scroll-smooth">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card/90 backdrop-blur-sm border-2 border-primary/30 pixel-border">
            <CardHeader>
              <CardTitle className="text-3xl text-center flex items-center justify-center gap-2">
                <Gamepad2 className="w-8 h-8 text-primary" />
                Our Royal Quest
                <Heart className="w-8 h-8 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed space-y-4">
              <p className="text-center font-semibold text-primary text-xl">
                Reviewing everything under the sun as we have fun
              </p>

              <p>
                In a land where pixels sparkled brighter than RTX graphics cards
                and loot boxes were outlawed by royal decree, a squad of
                slightly unhinged princesses emerged. Their quest? Not to save
                the kingdom… but to review games while causing maximum chaos.
              </p>

              <p>
                They scream at bosses, simp for NPCs, and throw glitter on every
                bug they encounter. Sometimes they drop serious reviews, but
                most of the time it's just ✨unhinged keyboard smashing✨
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl mb-2">🍄</div>
                  <p className="text-sm">Cute chaos</p>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl mb-2">🦆</div>
                  <p className="text-sm">Random quacks</p>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl mb-2">🥔</div>
                  <p className="text-sm">Potato PCs crying</p>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl mb-2">🌸</div>
                  <p className="text-sm">
                    Reviews sprinkled with uwu energy (and salt)
                  </p>
                </div>
              </div>

              <p className="text-center text-primary font-semibold">
                Join the Pixelated Princesses of Chaos if you're ready for
                memes, nonsense, and the most adorably cursed game reviews this
                side of the internet. 💅👑💫
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Review Logbook */}
      <section className="px-6 py-16 scroll-smooth">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 flex items-center justify-center gap-3">
            <Star className="w-10 h-10 text-primary" />
            Review Logbook
            <Star className="w-10 h-10 text-primary" />
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              <Loading
                src={Loading_Icon}
                content="Loading recent reviews..."
                ImageWidth={150}
                Imageheight={150}
                containerCSS="col-span-full flex flex-col items-center justify-center"
              />
            ) : (
              recentReviews &&
              recentReviews.slice(0, 6).map((review, index) => (
                <Card
                  key={index}
                  className="bg-card/90 backdrop-blur-sm border-2 border-primary/30 hover:border-accent/50 transition-all duration-300 pixel-border"
                >
                  <CardHeader>
                    <CardTitle className="text-xl text-primary line-clamp-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div>{review.imgAlt}</div>
                        </TooltipTrigger>
                        <TooltipContent>
                          {review.imgAlt || "No title available"}
                        </TooltipContent>
                      </Tooltip>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {review.imgSrc && (
                      <div className="mb-4">
                        <Image
                          src={review.imgSrc}
                          alt={review.imgAlt || "Game Image"}
                          width={400}
                          height={100}
                          className="rounded-md mx-auto"
                        />
                      </div>
                    )}
                    <p className="text-sm mb-3 italic">"{review.text}"</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="text-center mt-8">
            <Link
              href={"https://store.steampowered.com/curator/45773453/"}
              target="_blank"
            >
              <Button
                variant="outline"
                className="cursor-pointer border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <Gamepad2 className="w-4 h-4 mr-2" />
                View All Reviews in Steam Group
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Group Achievements */}
      <section className="px-6 py-16 scroll-smooth">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 flex items-center justify-center gap-3">
            <Crown className="w-10 h-10 text-primary" />
            Group Achievements
            <Crown className="w-10 h-10 text-primary" />
          </h2>
          <Timeline />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border/50 scroll-smooth">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Crown className="w-6 h-6 text-primary" />
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Pixelated Princesses of Chaos
            </span>
            <Crown className="w-6 h-6 text-primary" />
          </div>

          <p className="text-muted-foreground mb-4">
            Spreading chaos and glitter across the gaming universe, one review
            at a time ✨
          </p>

          <p className="text-xs text-muted-foreground mt-6">
            Made with 💖 and lots of keyboard smashing
          </p>
        </div>
      </footer>
    </div>
  );
}
