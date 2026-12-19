"use client";

import { Button, type ButtonProps } from "@mui/material";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import type { EvaluationResult } from "@/lib/evaluation";

interface ShareResultButtonProps {
  result: EvaluationResult;
  imageUrl: string;
  name?: string;
  position?: number;
  size?: ButtonProps["size"];
  fullWidth?: boolean;
  variant?: ButtonProps["variant"];
  color?: ButtonProps["color"];
}

function supportsFileSharing() {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") return false;
  if (typeof File === "undefined") return false;
  if (typeof navigator.canShare !== "function") return true;
  const file = new File(["masswetor"], "masswetor-story.png", { type: "image/png" });
  return navigator.canShare({ files: [file] });
}

async function fetchShareImage(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not generate the share image");
  return response.blob();
}

export default function ShareResultButton({
  result,
  imageUrl,
  name = "My sweater",
  position,
  size = "medium",
  fullWidth = false,
  variant = "outlined",
  color = "secondary",
}: ShareResultButtonProps) {
  const [imageBlob, setImageBlob] = useState<Blob | null>(null);
  const [sharing, setSharing] = useState(false);

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams({
      name,
      position: position?.toString() ?? "",
      valid_entry: result.valid_entry.toString(),
      award_title: result.award_title,
      ugliness: result.scores.ugliness.toString(),
      originality: result.scores.originality.toString(),
      festive_maximalism: result.scores.festive_maximalism.toString(),
      final_score: result.final_score.toString(),
      judge_commentary: result.judge_commentary,
      imageUrl,
    });
    return `/api/share-image?${params.toString()}`;
  }, [imageUrl, name, position, result]);

  useEffect(() => {
    let active = true;
    setImageBlob(null);
    if (supportsFileSharing()) {
      void fetchShareImage(shareUrl)
        .then((blob) => {
          if (active) setImageBlob(blob);
        })
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [shareUrl]);

  const openImage = () => {
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleShare = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (!supportsFileSharing()) return;
    event.preventDefault();
    if (sharing) return;
    setSharing(true);
    try {
      const blob = imageBlob ?? (await fetchShareImage(shareUrl));
      const file = new File([blob], "masswetor-story.png", { type: "image/png" });
      if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
        openImage();
        return;
      }
      await navigator.share({
        files: [file],
        title: `Masswetor result for ${name}`,
        text: `Final score: ${result.final_score}/100. ${result.award_title}`,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      openImage();
    } finally {
      setSharing(false);
    }
  };

  return (
    <Button
      component="a"
      href={shareUrl}
      target="_blank"
      rel="noreferrer"
      onClick={handleShare}
      disabled={sharing}
      size={size}
      fullWidth={fullWidth}
      variant={variant}
      color={color}
    >
      {sharing ? "Preparing image..." : "Share result"}
    </Button>
  );
}
