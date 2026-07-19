export function FAQAccordion({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="flex flex-col divide-y divide-border rounded-card border border-border bg-white">
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-dark">
            {faq.question}
            <span className="shrink-0 text-text-secondary transition-transform group-open:rotate-45 text-xl leading-none">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
