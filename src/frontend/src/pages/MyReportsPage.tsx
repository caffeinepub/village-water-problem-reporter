import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  FileText,
  Loader2,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import type { Report } from "../utils/backendClient";
import { backend } from "../utils/backendClient";

function statusBadge(status: string) {
  if (status === "resolved")
    return (
      <Badge className="bg-success/20 text-success border-success/30">
        Resolved
      </Badge>
    );
  if (status === "inProgress")
    return (
      <Badge className="bg-primary/20 text-primary border-primary/30">
        In Progress
      </Badge>
    );
  return (
    <Badge className="bg-warning/20 text-warning-foreground border-warning/30">
      Pending
    </Badge>
  );
}

export function MyReportsPage() {
  const { userToken } = useAuth();

  const {
    data: reports,
    isLoading,
    isError,
  } = useQuery<Report[]>({
    queryKey: ["myReports", userToken],
    queryFn: async () => {
      if (!userToken) return [];
      return backend.getMyReports(userToken);
    },
    enabled: !!userToken,
  });

  if (!userToken) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-sm w-full shadow-card text-center p-8">
          <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold mb-2">
            Login Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Please login to view your reports.
          </p>
          <Link to="/login">
            <Button className="w-full" data-ocid="my_reports.login.button">
              Login
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">My Reports</h1>
            <p className="text-sm text-muted-foreground">
              Track your submitted water problem reports
            </p>
          </div>
        </div>

        {isLoading && (
          <div
            className="flex justify-center py-16"
            data-ocid="my_reports.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <Card
            className="shadow-card text-center py-12"
            data-ocid="my_reports.error_state"
          >
            <p className="text-destructive">
              Failed to load reports. Please try again.
            </p>
          </Card>
        )}

        {!isLoading && !isError && reports?.length === 0 && (
          <Card
            className="shadow-card text-center py-16"
            data-ocid="my_reports.empty_state"
          >
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">
              No reports yet
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Submit your first water problem report
            </p>
            <Link to="/submit">
              <Button data-ocid="my_reports.primary_button">
                Submit a Problem
              </Button>
            </Link>
          </Card>
        )}

        <div className="space-y-4">
          {reports?.map((report, i) => (
            <motion.div
              key={String(report.id)}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                className="shadow-card"
                data-ocid={`my_reports.item.${i + 1}`}
              >
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="font-semibold text-foreground">
                          {report.villageName}
                        </span>
                        <span className="text-muted-foreground">·</span>
                        <span className="text-sm text-muted-foreground">
                          {report.problemType}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {report.description}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {new Date(
                          Number(report.timestamp) / 1_000_000,
                        ).toLocaleDateString()}
                      </div>
                    </div>
                    {statusBadge(report.status)}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
