export function Footer() {
  return (
    <footer className="bg-[#141716] text-zinc-400 py-12 border-t border-zinc-800">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-zinc-800">
          <div className="md:col-span-5 space-y-2">
            <p className="font-serif text-xl font-medium text-white">Alder &amp; Stone</p>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-[40ch]">
              Architectural real estate development, urban infill entitlement, and long-term asset stewardship across the Pacific Northwest.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="font-medium text-zinc-200">Navigation</p>
            <ul className="space-y-1.5">
              <li>
                <a href="#developments" className="hover:text-white transition-colors">
                  Developments
                </a>
              </li>
              <li>
                <a href="#masterplan" className="hover:text-white transition-colors">
                  Masterplan &amp; Materials
                </a>
              </li>
              <li>
                <a href="#delivery" className="hover:text-white transition-colors">
                  Development Delivery
                </a>
              </li>
              <li>
                <a href="#residences" className="hover:text-white transition-colors">
                  Residences &amp; Floorplates
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <p className="font-medium text-zinc-200">Regional Offices</p>
            <p>Seattle · 1120 Western Avenue, Suite 400</p>
            <p>Vancouver · 845 West Pender Street, Floor 9</p>
            <p>Portland · 410 NW 11th Avenue, Suite 210</p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Alder &amp; Stone Developments LLC. All rights reserved.</p>
          <p>
            Architectural renderings and unit dimensions are subject to final strata survey and offering prospectus.
          </p>
        </div>
      </div>
    </footer>
  );
}
