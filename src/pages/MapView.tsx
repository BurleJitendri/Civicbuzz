import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

type MapIssue = {
  id: string;
  title: string;
  category: string;
  status: string;
  latitude: number;
  longitude: number;
  vote_count: number;
  address: string | null;
};

const statusColors: Record<string, string> = {
  reported: "bg-warning/10 text-warning",
  under_review: "bg-primary/10 text-primary",
  in_progress: "bg-accent/10 text-accent",
  resolved: "bg-success/10 text-success",
};

export default function MapViewPage() {
  const [issues, setIssues] = useState<MapIssue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("issues")
      .select("id, title, category, status, latitude, longitude, vote_count, address")
      .then(({ data }) => {
        setIssues((data as MapIssue[]) || []);
        setLoading(false);
      });
  }, []);

  const issuesWithLocation = issues.filter((i) => i.latitude && i.longitude);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Issue Map</h1>
          <p className="text-muted-foreground mt-1">
            View reported issues across your community
          </p>
        </div>

        {/* Map placeholder with issue list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl border bg-card overflow-hidden" style={{ minHeight: 500 }}>
            <iframe
              title="Issue Map"
              width="100%"
              height="500"
              style={{ border: 0 }}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=-74.05,40.68,-73.95,40.75&layer=mapnik`}
              allowFullScreen
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-display font-semibold text-lg text-foreground">
              Reported Issues ({issues.length})
            </h2>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card rounded-lg border p-3 animate-pulse">
                    <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : issues.length === 0 ? (
              <div className="text-center py-12">
                <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No issues reported yet</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {issues.map((issue) => (
                  <div
                    key={issue.id}
                    className="bg-card rounded-lg border p-3 card-hover cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {issue.title}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize mt-0.5">
                          {issue.category.replace("_", " ")}
                        </p>
                        {issue.address && (
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span className="truncate">{issue.address}</span>
                          </p>
                        )}
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs shrink-0 capitalize ${statusColors[issue.status] || ""}`}
                      >
                        {issue.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
