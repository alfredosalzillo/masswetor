"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Button } from "@mui/material";
import PageHeader from "@/components/PageHeader";
import EvaluationDetails from "@/components/EvaluationDetails";
import ShareResultButton from "@/components/ShareResultButton";
import type { EvaluationResult } from "@/lib/evaluation";

export default function SingleEvaluate() {
  const [imageUrl, setImageUrl] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, cameraOpen]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    const formData = new FormData();
    formData.append("file", file);
    try {
      setLoading(true);
      const response = await fetch("/api/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Upload failed");
      const data = (await response.json()) as { imageUrl: string };
      setImageUrl(data.imageUrl);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setResult(null);
    if (!imageUrl) {
      setError("Choose a sweater photo first.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl }),
      });
      if (!response.ok) throw new Error("Evaluation failed");
      const data = (await response.json()) as EvaluationResult;
      setResult(data);
    } catch {
      setError("Evaluation failed. Please try again.");
    } finally {
      setLoading(false);
    }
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

  const capturePhoto = async () => {
    const videoElement = videoRef.current;
    if (!videoElement || !stream) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(videoElement, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg");
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg"),
    );
    if (!blob) {
      setError("Could not capture the photo. Please try again.");
      return;
    }
    setPreview(dataUrl);
    stopCamera();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", blob, "snapshot.jpg");
      const response = await fetch("/api/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Upload failed");
      const data = (await response.json()) as { imageUrl: string };
      setImageUrl(data.imageUrl);
      setResult(null);
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="shell-width">
        <PageHeader
          title="Evaluate a sweater"
          description="Upload a photo or take one with your camera. The judge will handle the rest."
        />

        {error && (
          <Alert className="form-alert" severity="error">
            {error}
          </Alert>
        )}

        {cameraOpen && stream ? (
          <section className="surface-panel camera-panel">
            <h2>Take a sweater photo</h2>
            <p className="panel-description">Frame the sweater and capture when you are ready.</p>
            <video
              autoPlay
              playsInline
              muted
              ref={videoRef}
              aria-label="Camera preview"
            />
            <div className="camera-actions">
              <Button onClick={capturePhoto} variant="contained">
                Capture photo
              </Button>
              <Button onClick={stopCamera} variant="outlined" color="secondary">
                Cancel
              </Button>
            </div>
          </section>
        ) : (
          <div className="evaluation-grid">
            <section className="surface-panel">
              <h2>Add a sweater photo</h2>
              <p className="panel-description">Choose an image from your device or use your camera.</p>
              <div className="form-stack">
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
                <Button onClick={openCamera} variant="outlined" color="primary">
                  Take with camera
                </Button>
                {preview && (
                  <div className="preview-wrap">
                    <img className="preview-image" src={preview} alt="Selected sweater preview" />
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading || !imageUrl}
                  >
                    {loading ? "Working on it..." : "Evaluate a sweater"}
                  </Button>
                </form>
              </div>
            </section>

            <aside className="result-panel" aria-live="polite">
              {result ? (
                <>
                  <div>
                    <h2>The verdict</h2>
                    <p>Your sweater has been through the judge.</p>
                  </div>
                  <EvaluationDetails result={result} />
                  <ShareResultButton
                    result={result}
                    imageUrl={imageUrl}
                    name="My sweater"
                    size="large"
                    fullWidth
                    variant="contained"
                    color="warning"
                  />
                </>
              ) : (
                <>
                  <div>
                    <h2>Awaiting the verdict</h2>
                    <p>Add a photo and evaluate it to see the complete evaluation here.</p>
                  </div>
                  <span className="score-placeholder" aria-hidden="true">
                    --
                  </span>
                </>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
