import type { EvaluationResult } from "@/lib/evaluation";

const categories = [
  { key: "ugliness", label: "Ugliness" },
  { key: "originality", label: "Originality" },
  { key: "festive_maximalism", label: "Festive maximalism" },
] as const;

interface EvaluationDetailsProps {
  result: EvaluationResult;
  tone?: "dark" | "light";
}

export default function EvaluationDetails({ result, tone = "dark" }: EvaluationDetailsProps) {
  return (
    <div className={`evaluation-details evaluation-details-${tone}`}>
      <div className="evaluation-details-header">
        <div>
          <span className="evaluation-label">Award title</span>
          <div className="evaluation-award-title">{result.award_title}</div>
        </div>
        <span className="evaluation-valid">
          {result.valid_entry ? "Valid entry" : "Invalid entry"}
        </span>
      </div>

      <div className="evaluation-score-grid">
        {categories.map(({ key, label }) => (
          <div className="evaluation-category" key={key}>
            <span>{label}</span>
            <strong>
              {result.scores[key]}
              <small>/100</small>
            </strong>
          </div>
        ))}
      </div>

      <div className="evaluation-final-score">
        <span>Final score</span>
        <strong>
          {result.final_score}
          <small>/100</small>
        </strong>
      </div>

      <div>
        <span className="evaluation-label">Judge commentary</span>
        <p className="evaluation-commentary">{result.judge_commentary}</p>
      </div>
    </div>
  );
}
