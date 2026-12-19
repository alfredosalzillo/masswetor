export interface EvaluationScores {
  ugliness: number;
  originality: number;
  festive_maximalism: number;
}

export interface EvaluationResult {
  valid_entry: boolean;
  award_title: string;
  scores: EvaluationScores;
  final_score: number;
  judge_commentary: string;
}
