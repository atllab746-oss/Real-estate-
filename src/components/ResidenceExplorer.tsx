import { useMemo, useState } from 'react';
import { ArrowUpDown, CheckCircle2, Clock, Compass } from 'lucide-react';
import { MERIDIAN_RESIDENCES, ResidenceUnit } from '../data/developments';

interface ResidenceExplorerProps {
  onSelectUnitForInquiry: (unitLabel: string) => void;
}

type BedroomFilter = 'All' | '1 Bed' | '2 Bed' | 'Penthouse';
type StatusFilter = 'All' | 'Available' | 'Reserved';
type SortField = 'floor' | 'area' | 'price';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function ResidenceExplorer({ onSelectUnitForInquiry }: ResidenceExplorerProps) {
  const [bedroomFilter, setBedroomFilter] = useState<BedroomFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [sortBy, setSortBy] = useState<SortField>('floor');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(MERIDIAN_RESIDENCES[1].id);

  // Acquisition & Yield Estimator parameters
  const [downPaymentPct, setDownPaymentPct] = useState<number>(25);
  const [interestRatePct, setInterestRatePct] = useState<number>(6.1);
  const [annualAppreciationPct, setAnnualAppreciationPct] = useState<number>(4.5);

  const filteredUnits = useMemo(() => {
    const list = MERIDIAN_RESIDENCES.filter((unit) => {
      const matchesBed =
        bedroomFilter === 'All' || unit.bedroomLabel === bedroomFilter;
      const matchesStatus =
        statusFilter === 'All' || unit.status === statusFilter;
      return matchesBed && matchesStatus;
    });

    list.sort((a, b) => {
      let diff = 0;
      if (sortBy === 'floor') diff = a.floor - b.floor;
      if (sortBy === 'area') diff = a.interiorSqFt - b.interiorSqFt;
      if (sortBy === 'price') diff = a.price - b.price;
      return sortAsc ? diff : -diff;
    });

    return list;
  }, [bedroomFilter, statusFilter, sortBy, sortAsc]);

  const selectedUnit: ResidenceUnit =
    MERIDIAN_RESIDENCES.find((u) => u.id === selectedUnitId) ||
    filteredUnits[0] ||
    MERIDIAN_RESIDENCES[0];

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortBy(field);
      setSortAsc(true);
    }
  };

  // Financial calculations for selected unit
  const financialProjection = useMemo(() => {
    const price = selectedUnit.price;
    const downPayment = price * (downPaymentPct / 100);
    const loanAmount = Math.max(0, price - downPayment);
    const monthlyRate = interestRatePct / 100 / 12;
    const nPayments = 30 * 12;

    const monthlyPI =
      loanAmount === 0
        ? 0
        : monthlyRate === 0
        ? loanAmount / nPayments
        : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, nPayments))) /
          (Math.pow(1 + monthlyRate, nPayments) - 1);

    const monthlyTaxEst = (price * 0.0092) / 12;
    const totalMonthlyCarry = monthlyPI + selectedUnit.hoaMonthly + monthlyTaxEst;

    const annualGrossRent = selectedUnit.estimatedMonthlyRent * 12;
    const annualOperatingCosts = (selectedUnit.hoaMonthly + monthlyTaxEst) * 12;
    const netOperatingIncome = annualGrossRent - annualOperatingCosts;
    const netCapRate = (netOperatingIncome / price) * 100;

    // Remaining principal after 60 months
    let remainingBalance = loanAmount;
    for (let m = 0; m < 60; m++) {
      if (remainingBalance <= 0) break;
      const interest = remainingBalance * monthlyRate;
      const principalPaid = Math.max(0, monthlyPI - interest);
      remainingBalance = Math.max(0, remainingBalance - principalPaid);
    }

    const projectedValue5Yr = price * Math.pow(1 + annualAppreciationPct / 100, 5);
    const projectedEquity5Yr = projectedValue5Yr - remainingBalance;

    return {
      downPayment,
      loanAmount,
      monthlyPI,
      totalMonthlyCarry,
      netCapRate,
      projectedValue5Yr,
      projectedEquity5Yr,
    };
  }, [selectedUnit, downPaymentPct, interestRatePct, annualAppreciationPct]);

  return (
    <section id="residences" className="py-16 lg:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Flagship Inventory · The Meridian Waterfront
            </p>
            <h2
              className="font-serif font-medium text-[#141716] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Residence availability, floorplates, and acquisition modeling
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter by bedrooms"
              className="inline-flex items-center gap-1 p-1 bg-[#F1F3F1] border border-zinc-200"
            >
              {(['All', '1 Bed', '2 Bed', 'Penthouse'] as BedroomFilter[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBedroomFilter(opt)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bedroomFilter === opt
                      ? 'bg-[#1B4332] text-white'
                      : 'text-zinc-600 hover:text-[#141716]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Filter by availability"
              className="inline-flex items-center gap-1 p-1 bg-[#F1F3F1] border border-zinc-200"
            >
              {(['All', 'Available', 'Reserved'] as StatusFilter[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatusFilter(opt)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === opt
                      ? 'bg-[#141716] text-white'
                      : 'text-zinc-600 hover:text-[#141716]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="border border-zinc-200 bg-white overflow-x-auto mb-10">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#F8F9F8] text-xs font-medium text-zinc-500">
                <th className="py-3.5 px-5">Residence</th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('floor')}
                    className="inline-flex items-center gap-1 hover:text-[#141716] cursor-pointer"
                  >
                    <span>Floor</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4">Layout</th>
                <th className="py-3.5 px-4">Exposure</th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('area')}
                    className="inline-flex items-center gap-1 hover:text-[#141716] cursor-pointer"
                  >
                    <span>Interior / Terrace</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('price')}
                    className="inline-flex items-center gap-1 hover:text-[#141716] cursor-pointer"
                  >
                    <span>Offering Price</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {filteredUnits.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 px-6 text-center text-zinc-500">
                    No residences match your current filters. Reset filters to view all Meridian inventory.
                  </td>
                </tr>
              ) : (
                filteredUnits.map((unit) => {
                  const isSelected = unit.id === selectedUnit.id;
                  return (
                    <tr
                      key={unit.id}
                      onClick={() => setSelectedUnitId(unit.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#EDF2EE]'
                          : 'hover:bg-[#F8F9F8]'
                      }`}
                    >
                      <td className="py-4 px-5 font-mono font-medium text-[#141716] tabular-nums">
                        Unit {unit.unitNumber}
                      </td>
                      <td className="py-4 px-4 font-mono text-zinc-700 tabular-nums">
                        Level {String(unit.floor).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-4 text-zinc-700">
                        {unit.bedroomLabel} · {unit.bathrooms} Bath
                      </td>
                      <td className="py-4 px-4 text-zinc-600">{unit.exposure}</td>
                      <td className="py-4 px-4 font-mono text-zinc-700 tabular-nums">
                        {unit.interiorSqFt.toLocaleString()} + {unit.terraceSqFt} sq ft
                      </td>
                      <td className="py-4 px-4 font-mono font-medium text-[#141716] tabular-nums">
                        {formatCurrency(unit.price)}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            unit.status === 'Available'
                              ? 'text-[#1B4332]'
                              : 'text-zinc-500'
                          }`}
                        >
                          {unit.status === 'Available' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{unit.status}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Selected Floorplate Schematic + Acquisition Yield Modeler */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Architectural Floorplate SVG Schematic */}
          <div className="lg:col-span-6 border border-zinc-200 bg-[#F8F9F8] p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-zinc-200 mb-6">
                <div>
                  <p className="text-xs text-zinc-500">
                    Architectural Floorplate Schematic
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#141716]">
                    Residence {selectedUnit.unitNumber} · {selectedUnit.bedroomLabel}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-mono">
                  <Compass className="w-4 h-4 text-[#1B4332]" />
                  <span>{selectedUnit.exposure}</span>
                </div>
              </div>

              {/* Clean architectural plan SVG */}
              <div className="bg-white border border-zinc-200 p-4 mb-6">
                <svg
                  viewBox="0 0 320 300"
                  className="w-full h-auto max-h-[300px]"
                  role="img"
                  aria-label={`Architectural floorplan schematic for Unit ${selectedUnit.unitNumber}`}
                >
                  {/* Grid guidelines */}
                  <defs>
                    <pattern
                      id="arch-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#F0F1EF"
                        strokeWidth="0.8"
                      />
                    </pattern>
                  </defs>
                  <rect width="320" height="300" fill="url(#arch-grid)" />

                  {/* Room geometries */}
                  {selectedUnit.layoutRooms.map((room) => (
                    <g key={room.name}>
                      <rect
                        x={room.x}
                        y={room.y}
                        width={room.w}
                        height={room.h}
                        fill={room.isBalcony ? '#EDF2EE' : '#FAFBFA'}
                        stroke={room.isBalcony ? '#1B4332' : '#27272A'}
                        strokeWidth={room.isBalcony ? 1.25 : 1.5}
                        strokeDasharray={room.isBalcony ? '4 2' : undefined}
                      />
                      <text
                        x={room.x + room.w / 2}
                        y={room.y + room.h / 2 - (room.isBalcony ? 2 : 5)}
                        textAnchor="middle"
                        className="fill-[#141716] text-[9px] font-semibold"
                        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      >
                        {room.name}
                      </text>
                      <text
                        x={room.x + room.w / 2}
                        y={room.y + room.h / 2 + 9}
                        textAnchor="middle"
                        className="fill-[#52525B] text-[8px]"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      >
                        {room.dimensions}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-200 text-xs">
              <div>
                <p className="text-zinc-500 mb-0.5">Interior</p>
                <p className="font-mono font-medium text-[#141716] tabular-nums">
                  {selectedUnit.interiorSqFt.toLocaleString()} sq ft
                </p>
              </div>
              <div>
                <p className="text-zinc-500 mb-0.5">Exterior Terrace</p>
                <p className="font-mono font-medium text-[#141716] tabular-nums">
                  {selectedUnit.terraceSqFt} sq ft
                </p>
              </div>
              <div>
                <p className="text-zinc-500 mb-0.5">Ceiling Height</p>
                <p className="font-mono font-medium text-[#141716] tabular-nums">
                  {selectedUnit.ceilingHeight}
                </p>
              </div>
              <div>
                <p className="text-zinc-500 mb-0.5">Est. Monthly HOA</p>
                <p className="font-mono font-medium text-[#141716] tabular-nums">
                  {formatCurrency(selectedUnit.hoaMonthly)}/mo
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Acquisition & Yield Modeler */}
          <div className="lg:col-span-6 border border-zinc-200 bg-white p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-zinc-200 mb-6">
                <div>
                  <p className="text-xs text-zinc-500">
                    Acquisition &amp; Yield Estimator
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#141716]">
                    {formatCurrency(selectedUnit.price)}
                  </h3>
                </div>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">
                  {formatCurrency(Math.round(selectedUnit.price / selectedUnit.interiorSqFt))}/sq ft
                </p>
              </div>

              <div className="space-y-5 mb-7">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <label htmlFor="down-payment-slider" className="font-medium text-zinc-700">
                      Initial Equity / Down Payment
                    </label>
                    <span className="font-mono text-[#141716] tabular-nums">
                      {downPaymentPct}% ({formatCurrency(financialProjection.downPayment)})
                    </span>
                  </div>
                  <input
                    id="down-payment-slider"
                    type="range"
                    min={15}
                    max={100}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="w-full accent-[#1B4332] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <label htmlFor="rate-slider" className="font-medium text-zinc-700">
                      30-Year Fixed Financing Rate
                    </label>
                    <span className="font-mono text-[#141716] tabular-nums">
                      {interestRatePct.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="rate-slider"
                    type="range"
                    min={4.0}
                    max={8.5}
                    step={0.1}
                    value={interestRatePct}
                    onChange={(e) => setInterestRatePct(Number(e.target.value))}
                    className="w-full accent-[#1B4332] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <label htmlFor="appreciation-slider" className="font-medium text-zinc-700">
                      Assumed Annual Appreciation
                    </label>
                    <span className="font-mono text-[#141716] tabular-nums">
                      {annualAppreciationPct.toFixed(1)}% / yr
                    </span>
                  </div>
                  <input
                    id="appreciation-slider"
                    type="range"
                    min={2.0}
                    max={7.5}
                    step={0.5}
                    value={annualAppreciationPct}
                    onChange={(e) => setAnnualAppreciationPct(Number(e.target.value))}
                    className="w-full accent-[#1B4332] cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-[#F8F9F8] border border-zinc-200 mb-6">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Est. Monthly Carry (P&amp;I + HOA + Tax)</p>
                  <p className="font-mono text-lg font-medium text-[#141716] tabular-nums">
                    {formatCurrency(Math.round(financialProjection.totalMonthlyCarry))}/mo
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Est. Market Lease / Net Cap</p>
                  <p className="font-mono text-lg font-medium text-[#141716] tabular-nums">
                    {formatCurrency(selectedUnit.estimatedMonthlyRent)} · {financialProjection.netCapRate.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">5-Year Projected Asset Value</p>
                  <p className="font-mono text-base font-medium text-[#141716] tabular-nums">
                    {formatCurrency(Math.round(financialProjection.projectedValue5Yr))}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">5-Year Projected Net Equity</p>
                  <p className="font-mono text-base font-medium text-[#1B4332] tabular-nums">
                    {formatCurrency(Math.round(financialProjection.projectedEquity5Yr))}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200">
              <p className="text-xs text-zinc-500 max-w-[34ch]">
                Illustrative ownership estimates only; request full offering prospectus for tax schedules.
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectUnitForInquiry(
                    `The Meridian Waterfront — Unit ${selectedUnit.unitNumber} (${selectedUnit.bedroomLabel})`
                  )
                }
                className="px-5 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reserve Private Showing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
