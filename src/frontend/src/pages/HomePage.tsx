import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  Droplets,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    icon: Droplets,
    title: "Report Water Problems",
    desc: "Easily report water shortages, contamination, pipe leaks, and more from your village.",
  },
  {
    icon: Users,
    title: "Community Driven",
    desc: "Track issues from villages across the region. Your report helps the whole community.",
  },
  {
    icon: CheckCircle,
    title: "Track Resolution",
    desc: "Monitor the status of your submitted reports from pending to resolved.",
  },
];

const recentAlerts = [
  { village: "Rampur", type: "Contamination", status: "In Progress" },
  { village: "Sundarpur", type: "Shortage", status: "Resolved" },
  { village: "Khatav", type: "Pipe Leak", status: "Pending" },
];

export function HomePage() {
  const { userToken } = useAuth();

  if (userToken) {
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Welcome back!
          </h1>
          <p className="text-muted-foreground mb-8">
            What would you like to do today?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link to="/submit">
              <Card className="hover:shadow-card-hover transition-shadow cursor-pointer border-primary/20 group">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-foreground">
                      Submit a Problem
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Report a new water issue in your village
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
                </CardContent>
              </Card>
            </Link>
            <Link to="/my-reports">
              <Card className="hover:shadow-card-hover transition-shadow cursor-pointer border-secondary/20 group">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <CheckCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-foreground">
                      My Reports
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      View status of your submitted reports
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto group-hover:text-secondary transition-colors" />
                </CardContent>
              </Card>
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center">
                <Droplets className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4 leading-tight">
              Report Village Water Problems
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Help your community by reporting water issues — shortages,
              contamination, pipe leaks — and track resolutions in real time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  data-ocid="hero.register.button"
                >
                  Register Now <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  data-ocid="hero.login.button"
                >
                  Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="shadow-card h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Alerts */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-10">
            Recent Reports
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentAlerts.map((a) => (
              <Card key={a.village} className="shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-foreground">
                      {a.village}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        a.status === "Resolved"
                          ? "bg-success/10 text-success"
                          : a.status === "In Progress"
                            ? "bg-primary/10 text-primary"
                            : "bg-warning/10 text-warning-foreground"
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{a.type}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
