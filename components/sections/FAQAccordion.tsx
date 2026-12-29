/**
 * Native <details>/<summary>: the browser exposes the expanded state and the link between
 * question and answer, it works without JavaScript, and collapsed answers stay in the HTML.
 */
export function FAQAccordion({
  faqs,
  dark = false,
}: {
  faqs: { question: string; answer: string }[];
  dark?: boolean;
}) {
  return (
    <div
      className={
        dark
          ? "flex flex-col divide-y divide-white/10 glass-panel-dark rounded-card overflow-hidden"
          : "flex flex-col divide-y divide-border rounded-card border border-border bg-white overflow-hidden"
      }
    >
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-6">
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden ${
              dark ? "text-white" : "text-dark"
            }`}
          >
            {faq.question}
            <span
              aria-hidden="true"
              className={`shrink-0 transition-transform group-open:rotate-45 text-xl leading-none ${
                dark ? "text-primary font-bold" : "text-text-secondary"
              }`}
            >
              +
            </span>
          </summary>
          <p
            className={`mt-3 text-sm leading-relaxed ${
              dark ? "text-white/70" : "text-text-secondary"
            }`}
          >
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
