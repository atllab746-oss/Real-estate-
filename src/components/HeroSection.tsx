import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_METRICS } from '../data/developments';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  onExploreDevelopments: () => void;
  onExploreResidences: () => void;
}

export function HeroSection({
  onExploreDevelopments,
  onExploreResidences,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500 mb-5">
                Urban &amp; Waterfront Development · Pacific Northwest
              </p>

              <h1
                className="font-serif font-medium text-[#141716] tracking-tight leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.45rem, 4.1vw, 3.75rem)' }}
              >
                Architecture built for permanence, density, and enduring value.
              </h1>

              <p className="text-base text-zinc-600 leading-relaxed max-w-[46ch] mb-8">
                Alder &amp; Stone acquires, entitles, and delivers mass-timber and stone residential communities across Seattle, Vancouver, and Portland—engineering low-carbon buildings designed to hold institutional value over decades.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreDevelopments}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Explore Developments</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreResidences}
                className="inline-flex items-center px-5 py-3.5 text-sm font-medium text-[#141716] border border-zinc-300 bg-white hover:border-zinc-500 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Meridian Floorplans
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] border border-zinc-200 bg-white">
              <ArchitecturalImage
                src="/src/assets/images/hero_flagship_tower_1796628117716.jpg"
                alt="The Meridian Waterfront residential tower at golden hour overlooking the harbor"
                title="The Meridian Waterfront"
                className="w-full h-full lg:absolute lg:inset-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-xl font-medium">
                    Flagship Release: The Meridian Waterfront
                  </p>
                  <p className="font-mono text-xs tabular-nums text-zinc-200">
                    Seattle, WA · 148 Residences · Q4 2027
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip placed below hero split */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PORTFOLIO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-mono text-2xl lg:text-[28px] font-medium tracking-tight text-[#141716] tabular-nums">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-[#141716]">{item.label}</p>
              <p className="text-xs text-zinc-500 leading-relaxed">{item.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
