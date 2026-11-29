import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { buildPieces, groupPieces, type Piece, type ProofRange, type TokenRange, type UnderlineRange } from "@/lib/reading/render";

/**
 * One unit of passage text with semantic <ruby>.
 *
 *   Study mode — every reading, unless the learner turns furigana off.
 *   Exam mode  — only the readings of words with a kanji above the level,
 *                exactly like the test.
 *
 * Underlined parts carry their label (①) in text, proofs render as <mark>
 * (tinted and underlined — never colour alone), and words carry a
 * `data-lookup` index for tap-a-word. Server- and client-safe.
 */
export function ReadingText({
  text,
  textExam,
  exam = false,
  furigana = true,
  proofs,
  underlines,
  tokens,
  className,
  as: As = "span",
  id,
}: {
  text: string;
  textExam?: string | null;
  exam?: boolean;
  furigana?: boolean;
  proofs?: ProofRange[];
  underlines?: UnderlineRange[];
  tokens?: TokenRange[];
  className?: string;
  as?: "span" | "p" | "li" | "h3" | "div" | "td" | "th";
  id?: string;
}) {
  const pieces = buildPieces({ text, textExam, proofs, underlines, tokens });
  const groups = groupPieces(pieces);
  const showReading = (p: Piece) => p.reading !== undefined && (exam ? p.examReading : furigana);

  const renderPiece = (p: Piece, i: number) => {
    const inner = showReading(p) ? (
      <ruby>
        {p.text}
        <rp>(</rp>
        <rt>{p.reading}</rt>
        <rp>)</rp>
      </ruby>
    ) : (
      p.text
    );
    return p.token !== undefined ? (
      <span key={i} data-lookup={p.token} className="reading-word">
        {inner}
      </span>
    ) : (
      <Fragment key={i}>{inner}</Fragment>
    );
  };

  return (
    <As lang="ja" id={id} className={cn("jp", className)}>
      {groups.map((g, gi) => {
        const head = g[0]!;
        let content: React.ReactNode = g.map((p, i) => renderPiece(p, i));
        if (head.underline) {
          content = (
            <>
              {head.underline.first ? <span className="reading-ul-label">{head.underline.label}</span> : null}
              <span className="reading-underline">{content}</span>
            </>
          );
        }
        if (head.proofs.length) content = <mark className="reading-proof">{content}</mark>;
        return <Fragment key={gi}>{content}</Fragment>;
      })}
    </As>
  );
}
