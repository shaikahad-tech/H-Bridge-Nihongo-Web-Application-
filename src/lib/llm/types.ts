import type { Facts } from "./grounding";

export interface TutorRequest {
  kind: string; // EXPLAIN | EXAMPLES | WHY_USED | SIMPLER | HARDER | CORRECT_SENTENCE | ...
  message?: string;
  context?: string; // grounding text for the LLM
  facts?: Facts; // structured grounding for the offline fallback
  level?: string; // learner JLPT level for level-appropriate output
}

export interface TutorResponse {
  text: string;
  grounded: boolean;
  provider: string;
}

export interface LLMProvider {
  name: string;
  tutor(req: TutorRequest): Promise<TutorResponse>;
}
