export function ProcessSteps({
  steps,
}: {
  steps: { step: string; title: string; description: string }[];
}) {
  return (
    <div className="relative">
      <div
        className="absolute left-0 right-0 top-6 hidden md:block h-px bg-border"
        aria-hidden="true"
      />
      <div className="grid gap-8 md:grid-cols-5">
        {steps.map((step) => (
          <div key={step.step} className="relative">
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white font-semibold">
              {step.step}
            </div>
            <h3 className="mt-4 font-semibold text-dark">{step.title}</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
