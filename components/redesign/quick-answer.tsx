/** Server-rendered Quick answer — always the first body paragraph when present. */
export function QuickAnswer({ answerHtml }: { answerHtml: string }) {
  const trimmed = answerHtml.trim();
  if (!trimmed) return null;

  const html = /^</.test(trimmed) ? trimmed : `<p>${trimmed}</p>`;

  return (
    <aside className="rd-quick-answer" aria-labelledby="rd-quick-answer-label">
      <p id="rd-quick-answer-label" className="rd-quick-answer-label">
        Quick answer
      </p>
      <div className="rd-quick-answer-body" dangerouslySetInnerHTML={{ __html: html }} />
    </aside>
  );
}
