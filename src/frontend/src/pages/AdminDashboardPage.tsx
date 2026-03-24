import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import type { Report } from "../utils/backendClient";
import { backend } from "../utils/backendClient";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "inProgress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
];

function StatusBadge({ status }: { status: string }) {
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

export function AdminDashboardPage() {
  const { adminToken } = useAuth();

  const qc = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  const {
    data: reports,
    isLoading,
    isError,
  } = useQuery<Report[]>({
    queryKey: ["allReports", adminToken],
    queryFn: async () => {
      if (!adminToken) return [];
      return backend.getAllReports(adminToken);
    },
    enabled: !!adminToken,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: string }) =>
      backend.adminUpdateStatus(adminToken!, id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allReports"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: bigint) => backend.adminDeleteReport(adminToken!, id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allReports"] });
      toast.success("Report deleted");
      setDeleteTarget(null);
    },
    onError: () => toast.error("Failed to delete report"),
  });

  if (!adminToken) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-sm w-full shadow-card text-center p-8">
          <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold mb-2">
            Admin Access Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Please login as admin to view the dashboard.
          </p>
          <Link to="/admin">
            <Button className="w-full" data-ocid="admin_dashboard.login.button">
              Admin Login
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">
                Admin Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage all village water problem reports
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => qc.invalidateQueries({ queryKey: ["allReports"] })}
            data-ocid="admin_dashboard.secondary_button"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {isLoading && (
          <div
            className="flex justify-center py-16"
            data-ocid="admin_dashboard.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <Card
            className="shadow-card text-center py-12"
            data-ocid="admin_dashboard.error_state"
          >
            <p className="text-destructive">
              Failed to load reports. Please try again.
            </p>
          </Card>
        )}

        {!isLoading && !isError && reports?.length === 0 && (
          <Card
            className="shadow-card text-center py-16"
            data-ocid="admin_dashboard.empty_state"
          >
            <ShieldCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">
              No reports yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Water problem reports from users will appear here
            </p>
          </Card>
        )}

        {reports && reports.length > 0 && (
          <Card
            className="shadow-card overflow-hidden"
            data-ocid="admin_dashboard.table"
          >
            <CardHeader className="bg-muted/50 border-b pb-3">
              <CardTitle className="text-base">
                All Reports ({reports.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Village</TableHead>
                      <TableHead>Problem Type</TableHead>
                      <TableHead>Submitted By</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report, i) => (
                      <TableRow
                        key={String(report.id)}
                        data-ocid={`admin_dashboard.row.${i + 1}`}
                      >
                        <TableCell className="font-medium">
                          {report.villageName}
                        </TableCell>
                        <TableCell>{report.problemType}</TableCell>
                        <TableCell>{report.submitterName}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {report.contactEmail}
                        </TableCell>
                        <TableCell className="max-w-[200px]">
                          <p className="truncate text-sm text-muted-foreground">
                            {report.description}
                          </p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusBadge status={report.status} />
                            <Select
                              value={report.status}
                              onValueChange={(v) =>
                                updateMutation.mutate({
                                  id: report.id,
                                  status: v,
                                })
                              }
                            >
                              <SelectTrigger
                                className="w-32 h-7 text-xs"
                                data-ocid={`admin_dashboard.select.${i + 1}`}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {STATUS_OPTIONS.map((o) => (
                                  <SelectItem key={o.value} value={o.value}>
                                    {o.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                          {new Date(
                            Number(report.timestamp) / 1_000_000,
                          ).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => setDeleteTarget(report.id)}
                            data-ocid={`admin_dashboard.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent data-ocid="admin_dashboard.dialog">
          <DialogHeader>
            <DialogTitle>Delete Report</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Are you sure you want to delete this report? This action cannot be
            undone.
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin_dashboard.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={() =>
                deleteTarget !== null && deleteMutation.mutate(deleteTarget)
              }
              data-ocid="admin_dashboard.confirm_button"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
