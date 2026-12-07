import { CAPABILITY_STEPS } from '../data/developments';

export function CapabilitiesSection() {
  return (
    <section id="delivery" className="py-16 lg:py-24 bg-[#F8F9F8] border-b border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Integrated Development Execution
          </p>
          <h2
            className="font-serif font-medium text-[#141716] tracking-tight mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            End-to-end delivery from shoreline entitlement to stabilized asset
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            By unifying land acquisition, architectural coordination, procurement, and post-completion asset management under one partnership, we protect schedule certainty and construction quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-zinc-200 bg-white">
          {CAPABILITY_STEPS.map((step) => (
            <div
              key={step.index}
              className="p-7 lg:p-9 border-r border-b border-zinc-200 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-medium text-[#1B4332]">
                    {step.index}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {step.metric}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-[#141716] tracking-tight mb-3">
                  {step.title}
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-zinc-200/80 text-xs text-zinc-700">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#1B4332] font-mono">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
