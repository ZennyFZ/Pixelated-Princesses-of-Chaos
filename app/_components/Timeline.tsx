import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Star } from "lucide-react";

type Achievement = {
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag?: string;
};

const achievements: Achievement[] = [
  {
    date: "2025-09-09",
    title: "Curator Story Begins",
    description:
      "Once upon a pixelated kingdom, a bunch of slightly unhinged gamers put on shiny crowns 👑 and declared: 'Let’s review *everything*!' From glorious RPGs to the most cursed shovelware, the chaos officially began.",
    icon: <Crown className="w-4 h-4" />,
    tag: "Milestone",
  },
  {
    date: "2025-09-12",
    title: "Website Launch",
    description:
      "Our shiny new home is live! 💖 Expect sparkles, chaos, way too many screenshots, and reviews",
    icon: <Star className="w-4 h-4" />,
    tag: "Website",
  },
];

export const Timeline = () => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border/60" />
      <ol className="space-y-6">
        {achievements.map((item, index) => (
          <li key={index} className="relative pl-10">
            <span className="absolute left-0 top-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 border border-primary/40 text-primary shadow-sm">
              {item.icon}
            </span>
            <Card className="bg-card/90 backdrop-blur-sm border-2 border-primary/30 pixel-border">
              <CardContent className="py-4">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  {item.tag && (
                    <Badge variant="secondary" className="glow">
                      {item.tag}
                    </Badge>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
};
