"use client";

import { useState } from "react";
import { Alert, Button, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { actionCreateCompetition } from "@/app/actions";

export default function NewCompetition() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Competition name is required");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      const result = await actionCreateCompetition(formData);
      if (!result.success) {
        setError(result.error || "Failed to create competition");
        return;
      }
      router.push(`/competition/${result.data!.id}`);
    } catch {
      setError("Failed to create competition");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="shell-width">
        <PageHeader
          title="Create a competition"
          description="Give your Christmas sweater competition a name. You can add contestants next."
        />
        <section className="surface-panel">
          <h2>Start a new competition</h2>
          <p className="panel-description">A name is all you need to open the door to Whoville.</p>
          {error && (
            <Alert className="form-alert" severity="error">
              {error}
            </Alert>
          )}
          <form className="form-stack" onSubmit={handleSubmit}>
            <TextField
              required
              fullWidth
              label="Competition name"
              placeholder="Ugly Sweater Showdown"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Button type="submit" fullWidth variant="contained" size="large" disabled={loading}>
              {loading ? "Creating..." : "Create a competition"}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}
