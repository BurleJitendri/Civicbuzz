import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThumbsUp, MapPin, Clock, Filter, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

type Issue = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  category: string;
  status: string;
  vote_count: number;
  address: string | null;
  created_at: string;
  created_by: string;
};

const statusColors: Record<string, string> = {
  reported: "bg-warning/10 text-warning border-warning/20",
  under_review: "bg-primary/10 text-primary border-primary/20",
  in_progress: "bg-accent/10 text-accent border-accent/20",
  resolved: "bg-success/10 text-success border-success/20",
};

const categoryLabels: Record<string, string> = {
  pothole: "🕳️ Pothole",
  garbage: "🗑️ Garbage",
  streetlight: "💡 Streetlight",
  water_leakage: "💧 Water Leak",
  road_damage: "🛣️ Road Damage",
  graffiti: "🎨 Graffiti",
  noise: "🔊 Noise",
  other: "📌 Other",
};

export default function IssuesPage() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("recent");
  const [filterCategory, setFilterCategory] = useState("all");
  const [userVotes, setUserVotes] = useState<Set<string>>(new Set());
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchIssues();
    if (user) fetchUserVotes();
  }, [sortBy, filterCategory, user]);

  const fetchIssues = async () => {
    let query = supabase.from("issues").select("*");
    if (filterCategory !== "all") {
      query = query.eq("category", filterCategory as any);
    }
    if (sortBy === "votes") {
      query = query.order("vote_count", { ascending: false });
    } else {
      query = query.order("created_at", { ascending: false });
    }
    const { data } = await query.limit(50);
    setIssues((data as Issue[]) || []);
    setLoading(false);
  };

  const fetchUserVotes = async () => {
    if (!user) return;
    const { data } = await supabase.from("votes").select("issue_id").eq("user_id", user.id);
    setUserVotes(new Set(data?.map((v) => v.issue_id) || []));
  };

  const handleVote = async (issueId: string) => {
    if (!user) {
      toast({ title: "Sign in required", description: "Please sign in to vote.", variant: "destructive" });
      return;
    }
    const hasVoted = userVotes.has(issueId);
    if (hasVoted) {
      await supabase.from("votes").delete().eq("user_id", user.id).eq("issue_id", issueId);
      setUserVotes((prev) => { const next = new Set(prev); next.delete(issueId); return next; });
      setIssues((prev) => prev.map((i) => i.id === issueId ? { ...i, vote_count: i.vote_count - 1 } : i));
    } else {
      await supabase.from("votes").insert({ user_id: user.id, issue_id: issueId });
      setUserVotes((prev) => new Set(prev).add(issueId));
      setIssues((prev) => prev.map((i) => i.id === issueId ? { ...i, vote_count: i.vote_count + 1 } : i));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Community Issues</h1>
            <p className="text-muted-foreground mt-1">Browse and vote on issues in your area</p>
          </div>
          <Link to="/report">
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Report Issue
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="votes">Most Voted</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Issue Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card rounded-xl border p-4 animate-pulse">
                <div className="h-40 bg-muted rounded-lg mb-4" />
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : issues.length === 0 ? (
          <div className="text-center py-20">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">No issues yet</h3>
            <p className="text-muted-foreground mb-6">Be the first to report a community issue!</p>
            <Link to="/report">
              <Button>Report an Issue</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {issues.map((issue, i) => (
              <motion.div
                key={issue.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl border overflow-hidden card-hover"
              >
                {issue.image_url && (
                  <img
                    src={issue.image_url}
                    alt={issue.title}
                    className="w-full h-44 object-cover"
                    loading="lazy"
                  />
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs">{categoryLabels[issue.category] || issue.category}</span>
                    <Badge variant="outline" className={`text-xs ${statusColors[issue.status] || ""}`}>
                      {issue.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{issue.title}</h3>
                  {issue.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{issue.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(issue.created_at).toLocaleDateString()}
                    </div>
                    <Button
                      variant={userVotes.has(issue.id) ? "default" : "outline"}
                      size="sm"
                      className="gap-1.5"
                      onClick={() => handleVote(issue.id)}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      {issue.vote_count}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
