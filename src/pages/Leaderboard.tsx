import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Medal, Award } from "lucide-react";

type LeaderboardEntry = {
  id: string;
  username: string | null;
  full_name: string | null;
  points: number;
  badges: string[] | null;
};

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("profiles")
      .select("id, username, full_name, points, badges")
      .order("points", { ascending: false })
      .limit(20)
      .then(({ data }) => {
        setLeaders((data as LeaderboardEntry[]) || []);
        setLoading(false);
      });
  }, []);

  const rankIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-5 h-5 text-accent" />;
    if (index === 1) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (index === 2) return <Award className="w-5 h-5 text-accent/60" />;
    return <span className="w-5 text-center text-sm font-semibold text-muted-foreground">{index + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">Top community contributors</p>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-card rounded-xl border p-4 animate-pulse flex items-center gap-4">
                <div className="w-10 h-10 bg-muted rounded-full" />
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded w-1/3 mb-1" />
                  <div className="h-3 bg-muted rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : leaders.length === 0 ? (
          <div className="text-center py-16">
            <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-2">No contributors yet</h3>
            <p className="text-muted-foreground">Start reporting issues to earn points!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {leaders.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  i < 3 ? "bg-accent/5 border-accent/20" : "bg-card"
                }`}
              >
                <div className="w-8 flex justify-center">{rankIcon(i)}</div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                  {(entry.full_name || entry.username || "?")[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">
                    {entry.full_name || entry.username || "Anonymous"}
                  </p>
                  <p className="text-sm text-muted-foreground">{entry.points} points</p>
                </div>
                {entry.badges && entry.badges.length > 0 && (
                  <div className="flex gap-1">
                    {entry.badges.map((badge) => (
                      <span key={badge} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
