import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, ThumbsUp, Shield, Trophy, BarChart3, Bell } from "lucide-react";
import heroImage from "@/assets/hero-city.jpg";

const stats = [
  { label: "Issues Reported", value: "2,400+", icon: MapPin },
  { label: "Issues Resolved", value: "1,800+", icon: Shield },
  { label: "Active Citizens", value: "5,000+", icon: ThumbsUp },
];

const features = [
  {
    icon: MapPin,
    title: "Report Issues",
    description: "Pin issues on a map with photos. AI auto-classifies the problem type.",
  },
  {
    icon: ThumbsUp,
    title: "Community Voting",
    description: "Upvote issues to help authorities prioritize what matters most.",
  },
  {
    icon: BarChart3,
    title: "Transparency Map",
    description: "View a real-time heatmap of all community issues and their status.",
  },
  {
    icon: Trophy,
    title: "Earn Rewards",
    description: "Get points and badges for reporting issues and community engagement.",
  },
  {
    icon: Shield,
    title: "Track Progress",
    description: "Follow issues from reported to resolved with real-time status updates.",
  },
  {
    icon: Bell,
    title: "Stay Notified",
    description: "Get alerts when issues you care about get updated or resolved.",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="City community" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm">
              🏙️ Your city, your voice
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Make Your Community{" "}
              <span className="text-accent">Better</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-lg">
              Report local issues, vote on priorities, and track resolutions. Together, we build better neighborhoods.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/report">
                <Button size="lg" variant="secondary" className="gap-2 font-semibold">
                  Report an Issue <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/issues">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Browse Issues
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How CivicBuzz Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A powerful platform to connect citizens with local authorities for faster issue resolution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border p-6 card-hover"
              >
                <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to make a difference?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-md mx-auto">
              Join thousands of citizens who are improving their communities every day.
            </p>
            <Link to="/auth">
              <Button size="lg" variant="secondary" className="gap-2 font-semibold">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card border-t">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md hero-gradient flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">CivicBuzz</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 CivicBuzz. Building better communities together.
          </p>
        </div>
      </footer>
    </div>
  );
}
