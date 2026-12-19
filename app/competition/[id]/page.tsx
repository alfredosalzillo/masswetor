"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Avatar, Button, Chip, TextField } from "@mui/material";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  actionAddContestant,
  actionEvaluateContestant,
  actionFinalizeCompetition,
  actionGetCompetition,
} from "@/app/actions";
import EvaluationDetails from "@/components/EvaluationDetails";
import type { EvaluationResult } from "@/lib/evaluation";

interface Contestant {
  id: string;
  name: string;
  imageUrl: string;
  result: EvaluationResult | null;
  position?: number;
}

interface Competition {
  id: string;
  name: string;
  status: "open" | "evaluating" | "finalized";
  contestants: Contestant[];
  ranking: Array<{ position: number; contestant: Contestant }>;
}

function shareImageUrl(contestant: Contestant, position?: number) {
  const result = contestant.result;
  const params = new URLSearchParams({
    name: contestant.name,
    position: position?.toString() ?? "",
    valid_entry: result?.valid_entry.toString() ?? "",
    award_title: result?.award_title ?? "",
    ugliness: result?.scores.ugliness.toString() ?? "",
    originality: result?.scores.originality.toString() ?? "",
    festive_maximalism: result?.scores.festive_maximalism.toString() ?? "",
    final_score: result?.final_score.toString() ?? "",
    judge_commentary: result?.judge_commentary ?? "",
    imageUrl: contestant.imageUrl,
  });
  return `/api/share-image?${params.toString()}`;
}

export default function CompetitionPage() {
  const params = useParams<{ id: string }>();
  const competitionId = params.id;
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [contestantName, setContestantName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, cameraOpen]);

  const fetchCompetition = useCallback(async () => {
    const data = await actionGetCompetition(competitionId);
    if (!data) {
      setCompetition(null);
      return;
    }
    setCompetition({
      id: data.id,
      name: data.name,
      status: data.status,
      contestants: Array.from(data.contestants.values()),
      ranking: data.ranking,
    });
  }, [competitionId]);

  useEffect(() => {
    void fetchCompetition();
  }, [fetchCompetition]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const openCamera = async () => {
    setError("");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      setCameraOpen(true);
    } catch {
      setError("Camera access denied or unavailable.");
    }
  };

  const stopCamera = () => {
    if (stream) stream.getTracks().forEach((track) => track.stop());
    setStream(null);
    setCameraOpen(false);
  };

  const capturePhoto = () => {
    const videoElement = videoRef.current;
    if (!videoElement || !stream) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(videoElement, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) {
        setError("Could not capture the photo. Please try again.");
        return;
      }
      const file = new File([blob], "snapshot.jpg", { type: "image/jpeg" });
      setPreview(canvas.toDataURL("image/jpeg"));
      setImageFile(file);
      stopCamera();
    }, "image/jpeg");
  };

  const addContestant = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!contestantName.trim() || !imageFile) {
      setError("Contestant name and image are required");
      return;
    }
    setLoading(true);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append("file", imageFile);
      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      });
      if (!uploadResponse.ok) {
        setError("Image upload failed");
        return;
      }
      const uploadData = (await uploadResponse.json()) as { imageUrl: string };
      const formData = new FormData();
      formData.append("competitionId", competitionId);
      formData.append("name", contestantName);
      formData.append("imageUrl", uploadData.imageUrl);
      const result = await actionAddContestant(formData);
      if (!result.success) {
        setError(result.error || "Failed to add contestant");
        return;
      }
      setContestantName("");
      setImageFile(null);
      setPreview(null);
      stopCamera();
      await fetchCompetition();
    } catch {
      setError("Failed to add contestant");
    } finally {
      setLoading(false);
    }
  };

  const evaluateContestant = async (contestant: Contestant) => {
    if (!contestant.imageUrl) return;
    setError("");
    const formData = new FormData();
    formData.append("contestantId", contestant.id);
    formData.append("imageUrl", contestant.imageUrl);
    const result = await actionEvaluateContestant(formData);
    if (!result.success) {
      setError(result.error || "Evaluation failed");
      return;
    }
    await fetchCompetition();
  };

  const finalize = async () => {
    setLoading(true);
    setError("");
    const formData = new FormData();
    formData.append("competitionId", competitionId);
    const result = await actionFinalizeCompetition(formData);
    setLoading(false);
    if (!result.success) {
      setError(result.error || "Failed to finalize");
      return;
    }
    await fetchCompetition();
  };

  if (!competition) {
    return (
      <div className="page-shell">
        <div className="shell-width">
          <p className="panel-description">Loading competition...</p>
        </div>
      </div>
    );
  }

  const evaluated = competition.contestants.filter((contestant) => contestant.result);
  const finalized = competition.status === "finalized";
  const statusLabel =
    competition.status === "open"
      ? "Open"
      : competition.status === "finalized"
        ? "Finalized"
        : "Evaluating";

  return (
    <div className="page-shell">
      <div className="shell-width">
        <header className="competition-header">
          <div>
            <Link className="back-link" href="/">
              Back to home
            </Link>
            <h1>{competition.name}</h1>
            <Chip className="status-chip" label={statusLabel} variant="outlined" />
          </div>
        </header>

        {error && (
          <Alert className="form-alert" severity="error">
            {error}
          </Alert>
        )}

        <div className="competition-layout">
          <section className="surface-panel">
            <h2>Add a contestant</h2>
            <p className="panel-description">Add a name and a sweater photo to join the competition.</p>
            <form className="form-stack" onSubmit={addContestant}>
              <TextField
                required
                fullWidth
                label="Contestant name"
                placeholder="Contestant name"
                value={contestantName}
                onChange={(event) => setContestantName(event.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                hidden
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <button
                type="button"
                className="upload-zone"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
              >
                <strong>Choose a sweater photo</strong>
                <span>Select a file from your device</span>
              </button>
              <Button type="button" onClick={openCamera} variant="outlined" color="primary">
                Take with camera
              </Button>
              {preview && (
                <div className="preview-wrap">
                  <img className="preview-image" src={preview} alt="Contestant sweater preview" />
                </div>
              )}
              <Button
                type="submit"
                variant="contained"
                disabled={loading || !contestantName.trim() || !imageFile}
              >
                {loading ? "Adding..." : "Add contestant"}
              </Button>
            </form>
          </section>

          <section className="contestants-panel">
            <div className="section-heading">
              <h2>Contestants</h2>
              <span className="count-badge">{competition.contestants.length}</span>
            </div>
            {competition.contestants.length === 0 ? (
              <div className="empty-state">
                <h3>No contestants yet</h3>
                <p>Add the first sweater using the form.</p>
              </div>
            ) : (
              <div className="contestant-list">
                {competition.contestants.map((contestant) => (
                  <article className="contestant-row" key={contestant.id}>
                    <Avatar
                      className="contestant-avatar"
                      src={contestant.imageUrl}
                      alt={contestant.name}
                    />
                    <div className="contestant-info">
                      <h3>{contestant.name}</h3>
                      <p>{contestant.result ? "Evaluation complete" : "Not yet evaluated"}</p>
                    </div>
                    <div className="contestant-actions">
                      {contestant.result ? (
                        <Chip
                          className="status-chip"
                          label={`Position ${contestant.position ?? "-"}`}
                          size="small"
                          variant="outlined"
                        />
                      ) : (
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => evaluateContestant(contestant)}
                        >
                          Evaluate contestant
                        </Button>
                      )}
                      <Button
                        component="a"
                        href={shareImageUrl(contestant, contestant.position)}
                        target="_blank"
                        size="small"
                        color="secondary"
                      >
                        Share image
                      </Button>
                    </div>
                    {contestant.result && (
                      <div className="contestant-result">
                        <EvaluationDetails result={contestant.result} tone="light" />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        {!finalized && evaluated.length > 0 && (
          <section className="finalize-panel">
            <div>
              <h2>Ready for the final ranking?</h2>
              <p>Finalize the competition to rank the evaluated sweaters.</p>
            </div>
            <Button onClick={finalize} disabled={loading} variant="contained" color="warning">
              {loading ? "Finalizing..." : "Finalize competition"}
            </Button>
          </section>
        )}

        {finalized && competition.ranking.length > 0 && (
          <section className="ranking-section">
            <div className="section-heading">
              <h2>Final ranking</h2>
              <span>{competition.ranking.length} sweaters</span>
            </div>
            <div className="ranking-list">
              {competition.ranking.map((entry) => {
                const contestant = entry.contestant;
                return (
                  <article className="ranking-row" key={contestant.id}>
                    <span
                      className={`rank-number${entry.position === 1 ? " rank-first" : ""}`}
                      aria-label={`Position ${entry.position}`}
                    >
                      {entry.position}
                    </span>
                    <div className="contestant-info">
                      <h3>{contestant.name}</h3>
                      <p>Ranked by final score</p>
                    </div>
                    <Button
                      component="a"
                      href={shareImageUrl(contestant, entry.position)}
                      target="_blank"
                      size="small"
                      color="secondary"
                    >
                      Share image
                    </Button>
                    {contestant.result && (
                      <div className="ranking-result">
                        <EvaluationDetails result={contestant.result} tone="light" />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {cameraOpen && stream && (
          <section className="surface-panel camera-floating">
            <h2>Take a sweater photo</h2>
            <video autoPlay playsInline muted ref={videoRef} aria-label="Camera preview" />
            <div className="camera-actions">
              <Button onClick={capturePhoto} variant="contained">
                Capture photo
              </Button>
              <Button onClick={stopCamera} variant="outlined" color="secondary">
                Cancel
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
