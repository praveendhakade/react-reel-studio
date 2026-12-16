export type ReelLayout = "single" | "compare" | "compare-stacked" | "two-options" | "output";
export type ReelTemplate = "wrong" | "correct" | "cycle";
export type HighlightColor = "red" | "green" | "blue" | "yellow" | "purple";

export type ReelDraft = {
  number: string;
  title: string;
  subtitle: string;
  category: string;
  language: string;
  code: string;
  explanation: string;
  highlights: string;
  highlightColor: HighlightColor;
  theme: string;
  layout: ReelLayout;
  correctCode: string;
  correctHighlights: string;
  correctExplanation: string;
  output: string;
  fontSize: number;
  wrongHeading: string;
  correctHeading: string;
};

export function createBlankDraft(layout: ReelLayout): ReelDraft {
  return {
    number: "",
    title: "",
    subtitle: "",
    category: "",
    language: "tsx",
    code: "",
    explanation: "",
    highlights: "",
    highlightColor: "red",
    theme: "github-dark",
    layout,
    correctCode: "",
    correctHighlights: "",
    correctExplanation: "",
    output: "",
    fontSize: 18,
    wrongHeading: "WRONG",
    correctHeading: "RIGHT",
  };
}
