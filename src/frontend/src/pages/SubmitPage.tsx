import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import { backend } from "../utils/backendClient";

const PROBLEM_TYPES = [
  "Shortage",
  "Contamination",
  "Pipe Leak",
  "Drainage",
  "Other",
];

export function SubmitPage() {
  const { userToken } = useAuth();
  const [form, setForm] = useState({ village: "", type: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!userToken) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-sm w-full shadow-card text-center p-8">
          <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold mb-2">
            Login Required
          </h2>
          <p className="text-muted-foreground mb-6">
            Please login to submit a water problem report.
          </p>
          <Link to="/login">
            <Button className="w-full" data-ocid="submit.login.button">
              Login
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  if (successId) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-sm w-full"
        >
          <Card
            className="shadow-card text-center p-8"
            data-ocid="submit.success_state"
          >
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold mb-2">
              Report Submitted!
            </h2>
            <p className="text-muted-foreground mb-2">
              Your report has been received.
            </p>
            <p className="text-sm font-mono bg-muted rounded px-3 py-2 mb-6">
              Report ID: {successId}
            </p>
            <div className="flex flex-col gap-3">
              <Button
                onClick={() => setSuccessId(null)}
                data-ocid="submit.primary_button"
              >
                Submit Another
              </Button>
              <Link to="/my-reports">
                <Button
                  variant="outline"
                  className="w-full"
                  data-ocid="submit.secondary_button"
                >
                  View My Reports
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </main>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.village.trim()) e.village = "Village name is required";
    if (!form.type) e.type = "Problem type is required";
    if (!form.description.trim()) e.description = "Description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await backend.submitReport(
        userToken,
        form.village,
        form.type,
        form.description,
      );
      const [status, value] = result.split(/:(.+)/);
      if (status === "ok") {
        setSuccessId(value);
        toast.success("Report submitted successfully!");
      } else {
        toast.error(value || "Submission failed");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="shadow-card">
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="font-display text-2xl">
              Report a Water Problem
            </CardTitle>
            <CardDescription>
              Fill in details about the water issue in your village
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="submit.panel"
            >
              <div>
                <Label htmlFor="village">Village Name</Label>
                <Input
                  id="village"
                  placeholder="Enter your village name"
                  value={form.village}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, village: e.target.value }))
                  }
                  data-ocid="submit.input"
                  className="mt-1"
                />
                {errors.village && (
                  <p
                    className="text-xs text-destructive mt-1"
                    data-ocid="submit.village_error"
                  >
                    {errors.village}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="type">Problem Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) => setForm((p) => ({ ...p, type: v }))}
                >
                  <SelectTrigger className="mt-1" data-ocid="submit.select">
                    <SelectValue placeholder="Select problem type" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROBLEM_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p
                    className="text-xs text-destructive mt-1"
                    data-ocid="submit.type_error"
                  >
                    {errors.type}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the problem in detail..."
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  data-ocid="submit.textarea"
                  className="mt-1 min-h-[120px]"
                />
                {errors.description && (
                  <p
                    className="text-xs text-destructive mt-1"
                    data-ocid="submit.desc_error"
                  >
                    {errors.description}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={loading}
                data-ocid="submit.submit_button"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Report"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
