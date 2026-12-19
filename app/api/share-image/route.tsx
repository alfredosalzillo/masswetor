import { ImageResponse } from "next/og";
import { grinchShareMark } from "@/lib/grinch-share";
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
  const scoreCards = [
    { label: "Ugliness", value: ugliness },
    { label: "Originality", value: originality },
    { label: "Festive maximalism", value: festiveMaximalism },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: 1080,
          height: 1920,
          background: "#10231F",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          fontFamily: "Arial, sans-serif",
          color: "#EAF7EF",
        }}
      >
        <div
          style={{
            position: "relative",
            width: 1080,
            height: 1440,
            display: "flex",
            flexShrink: 0,
            overflow: "hidden",
            background: "#173F35",
          }}
        >
          {resolvedImageUrl ? (
            <img
              src={resolvedImageUrl}
              alt="Sweater used for evaluation"
              style={{
                width: 1080,
                height: 1440,
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          ) : (
            <div
              style={{
                width: 1080,
                height: 1440,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#C9E2D2",
                fontSize: 42,
              }}
            >
              Sweater photo
            </div>
          )}
          <img
            src={grinchShareMark}
            alt="Grinch judge"
            style={{
              position: "absolute",
              top: 28,
              left: 28,
              width: 144,
              height: 144,
              border: "4px solid #F2C14E",
              borderRadius: 28,
              boxSizing: "border-box",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 34,
              right: 28,
              background: "#F2C14E",
              color: "#173F35",
              borderRadius: 999,
              padding: "12px 22px",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {positionLabel}
          </div>
        </div>

        <div
          style={{
            width: 1080,
            height: 480,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            padding: "26px 36px",
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #173F35 0%, #10231F 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                maxWidth: 720,
                color: "#EAF7EF",
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: -1,
                lineHeight: 1.05,
              }}
            >
              {name}
            </div>
            <div
              style={{
                flexShrink: 0,
                padding: "8px 14px",
                color: "#173F35",
                background: "#F2C14E",
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              {validEntry ? "Valid entry" : "Invalid entry"}
            </div>
          </div>

          <div
            style={{
              color: "#F2C14E",
              fontSize: 25,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            {`Award: ${awardTitle}`}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 16,
              marginBottom: 12,
            }}
          >
            <div style={{ color: "#C9E2D2", fontSize: 23, fontWeight: 700 }}>Final score</div>
            <div style={{ color: "#F2C14E", fontSize: 58, fontWeight: 800, lineHeight: 1 }}>
              {`${finalScore} / 100`}
            </div>
          </div>

          <div
            style={{
              width: 1008,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              gap: 12,
              boxSizing: "border-box",
            }}
          >
            {scoreCards.map((card) => (
              <div
                key={card.label}
                style={{
                  width: 328,
                  minHeight: 96,
                  flexShrink: 0,
                  padding: 12,
                  background: "rgba(234, 247, 239, 0.1)",
                  border: "1px solid rgba(234, 247, 239, 0.18)",
                  borderRadius: 14,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ color: "#C9E2D2", fontSize: 16 }}>{card.label}</div>
                <div style={{ color: "#F2C14E", fontSize: 27, fontWeight: 700 }}>
                  {`${card.value} / 100`}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 12,
              padding: "12px 16px",
              background: "rgba(234, 247, 239, 0.1)",
              border: "1px solid rgba(234, 247, 239, 0.25)",
              borderRadius: 14,
              color: "#EAF7EF",
              textAlign: "center",
              fontSize: 19,
              fontWeight: 600,
              lineHeight: 1.3,
              display: "flex",
            }}
          >
            {`“${judgeCommentary}”`}
          </div>

          <div
            style={{
              marginTop: "auto",
              paddingTop: 10,
              color: "#A9C9B5",
              fontSize: 16,
            }}
          >
            Masswetor Grinch-approved verdict
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920 },
  );
}
