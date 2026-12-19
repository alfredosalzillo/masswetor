import { ImageResponse } from "next/og";
import { resolveImageSource } from "@/lib/image";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") ?? "Contestant";
  const position = searchParams.get("position") ?? "-";
  const validEntry = searchParams.get("valid_entry") !== "false";
  const awardTitle = searchParams.get("award_title") ?? "The Tinsel Terror";
  const ugliness = searchParams.get("ugliness") ?? "0";
  const originality = searchParams.get("originality") ?? "0";
  const festiveMaximalism = searchParams.get("festive_maximalism") ?? "0";
  const finalScore = searchParams.get("final_score") ?? "-";
  const judgeCommentary =
    searchParams.get("judge_commentary") ?? "This sweater brings the holiday spirit with maximum chaos!";
  const imageUrl = searchParams.get("imageUrl") ?? "";
  const resolvedImageUrl = imageUrl ? await resolveImageSource(imageUrl) : "";

  const ordinal = (value: string) => {
    const num = Number.parseInt(value, 10);
    if (Number.isNaN(num)) return value;
    const suffixes = ["th", "st", "nd", "rd"];
    const v = num % 100;
    const suffix = suffixes[(v - 20) % 10] || suffixes[v % 10] || suffixes[0];
    return `${num}${suffix}`;
  };
  const positionLabel = position && position !== "-" ? `${ordinal(position)} place` : "Finalist";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 1200,
          background: "linear-gradient(135deg, #173F35 0%, #10231F 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 36,
          boxSizing: "border-box",
          fontFamily: "Arial, sans-serif",
          color: "#EAF7EF",
        }}
      >
        <div
          style={{
            background: "rgba(234, 247, 239, 0.08)",
            border: "4px solid #F2C14E",
            borderRadius: 24,
            padding: 16,
            width: 340,
            height: 340,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            marginBottom: 18,
          }}
        >
          {resolvedImageUrl ? (
            <img
              src={resolvedImageUrl}
              alt="Sweater"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                borderRadius: 12,
              }}
            />
          ) : (
            <div style={{ fontSize: 28, color: "#C9E2D2" }}>Sweater</div>
          )}
        </div>

        <div
          style={{
            background: "#F2C14E",
            color: "#173F35",
            borderRadius: 999,
            padding: "8px 18px",
            marginBottom: 10,
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          {positionLabel}
        </div>

        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: -1,
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          {name}
        </div>

        <div
          style={{
            color: "#F2C14E",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          {`Award: ${awardTitle}`}
        </div>

        <div
          style={{
            color: "#C9E2D2",
            fontSize: 18,
            marginBottom: 12,
          }}
        >
          {`Entry check: ${validEntry ? "Valid" : "Invalid"}`}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: 12,
              background: "rgba(234, 247, 239, 0.1)",
              borderRadius: 12,
              fontSize: 18,
              display: "flex",
            }}
          >
            {`Ugliness: ${ugliness}`}
          </div>
          <div
            style={{
              flex: 1,
              padding: 12,
              background: "rgba(234, 247, 239, 0.1)",
              borderRadius: 12,
              fontSize: 18,
              display: "flex",
            }}
          >
            {`Originality: ${originality}`}
          </div>
          <div
            style={{
              flex: 1,
              padding: 12,
              background: "rgba(234, 247, 239, 0.1)",
              borderRadius: 12,
              fontSize: 18,
              display: "flex",
            }}
          >
            {`Festive maximalism: ${festiveMaximalism}`}
          </div>
        </div>

        <div
          style={{
            color: "#F2C14E",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 12,
            display: "flex",
          }}
        >
          {`Final score: ${finalScore} / 100`}
        </div>

        <div
          style={{
            background: "rgba(234, 247, 239, 0.1)",
            border: "1px solid rgba(234, 247, 239, 0.25)",
            borderRadius: 16,
            padding: 16,
            maxWidth: 900,
            textAlign: "center",
            fontSize: 20,
            fontWeight: 600,
            display: "flex",
          }}
        >
          {`“${judgeCommentary}”`}
        </div>

        <div
          style={{
            marginTop: 18,
            color: "#C9E2D2",
            fontSize: 16,
          }}
        >
          Masswetor Christmas sweater evaluator
        </div>
      </div>
    ),
    { width: 1200, height: 1200 },
  );
}
