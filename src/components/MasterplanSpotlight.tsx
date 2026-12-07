import { useState } from 'react';
import { ArchitecturalImage } from './ArchitecturalImage';

type SpotlightTab = 'interior' | 'courtyard';

const MATERIAL_SPECS = [
  {
    code: 'M-01',
    material: 'Honed Roman Travertine',
    application: 'Kitchen waterfall islands, fireplace hearths, primary bath vanity slabs',
    swatch: '#D8D1C5',
  },
  {
    code: 'M-02',
    material: 'Kiln-Dried Douglas Fir & White Oak',
    application: 'Exposed cross-laminated timber soffits and wide-plank acoustic flooring',
    swatch: '#B98D62',
  },
  {
    code: 'M-03',
    material: 'Black Basalt & Board-Formed Concrete',
    application: 'Podium reflecting basin, structural shear walls, and thermal mass plaza',
    swatch: '#2D302E',
  },
  {
    code: 'M-04',
    material: 'Anodized Architectural Bronze',
    application: 'Triple-glazed curtain wall mullions, solar shading louvers, hardware',
    swatch: '#574A3D',
  },
];

export function MasterplanSpotlight() {
  const [activeTab, setActiveTab] = useState<SpotlightTab>('interior');

  return (
    <section id="masterplan" className="py-16 lg:py-24 bg-[#141716] text-zinc-100 border-b border-zinc-800">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-400 mb-2">
              Materiality &amp; Site Architecture
            </p>
            <h2
              className="font-serif font-medium text-white tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Crafted for coastal permanence, inside and out
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Masterplan architectural views"
            className="inline-flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'interior'}
              onClick={() => setActiveTab('interior')}
              className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'interior'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Interior Craftsmanship
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'courtyard'}
              onClick={() => setActiveTab('courtyard')}
              className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'courtyard'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Podium &amp; Courtyard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] border border-zinc-800 bg-zinc-900">
              {activeTab === 'interior' ? (
                <ArchitecturalImage
                  src="/src/assets/images/interior_penthouse_living_1796628119965.jpg"
                  alt="Meridian Waterfront penthouse interior featuring mass-timber beams, white oak floors, and harbor views"
                  title="Penthouse Interior Specification"
                  className="w-full h-full lg:absolute lg:inset-0"
                />
              ) : (
                <ArchitecturalImage
                  src="/src/assets/images/courtyard_amenity_pavilion_1796628119921.jpg"
                  alt="Podium reflecting courtyard with black basalt water basin, Japanese maples, and limestone seating"
                  title="Podium Reflecting Courtyard"
                  className="w-full h-full lg:absolute lg:inset-0"
                />
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6">
                {activeTab === 'interior' ? (
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif text-xl text-white">
                      Penthouse 02 — Great Room &amp; Timber Soffit
                    </p>
                    <p className="font-mono text-xs text-zinc-300 tabular-nums">
                      12 ft Clear Height · Triple-Glazed Curtain Wall
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif text-xl text-white">
                      Level 03 Private Courtyard &amp; Wellness Pavilion
                    </p>
                    <p className="font-mono text-xs text-zinc-300 tabular-nums">
                      18,400 sq ft Landscaped Sanctuary · Rainwater Retention
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between border border-zinc-800 bg-[#1A1E1C] p-6 lg:p-8">
            <div>
              <h3 className="text-base font-semibold text-white mb-2">
                {activeTab === 'interior'
                  ? 'Architectural Material Schedule'
                  : 'Envelope & Microclimate Performance'}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                {activeTab === 'interior'
                  ? 'Natural, repairable finishes replace synthetic laminates across every residence, minimizing lifecycle maintenance and indoor VOCs.'
                  : 'Stepped podium massing shelters resident gardens from prevailing harbor winds while capturing 100% of roof runoff for irrigation.'}
              </p>

              <div className="divide-y divide-zinc-800 border-y border-zinc-800">
                {MATERIAL_SPECS.map((spec) => (
                  <div key={spec.code} className="py-4 flex items-start gap-4">
                    <div
                      className="w-8 h-8 shrink-0 border border-zinc-700 mt-0.5"
                      style={{ backgroundColor: spec.swatch }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-zinc-400 mb-0.5">
                        <span className="font-mono">{spec.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-zinc-200">{spec.material}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{spec.application}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="text-zinc-500 mb-1">Acoustic Rating</p>
                <p className="font-mono text-sm text-white tabular-nums">STC 44 / IIC 58</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Glazing U-Value</p>
                <p className="font-mono text-sm text-white tabular-nums">0.19 Btu/hr·ft²</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Carbon Target</p>
                <p className="font-mono text-sm text-white tabular-nums">-38% Embodied</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
