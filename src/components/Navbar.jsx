
export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-[#dfe4dc] bg-[#f7f7f0]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">

        {/* Logo */}
        <a href="#" className="inline-flex shrink-0 items-center gap-2.5 no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#245c45] font-bold text-white">
            N.
          </span>

          <span className="flex flex-col leading-tight">
            <strong className="text-sm text-[#202820] sm:text-base">
              NAJM / Sprint Hub
            </strong>
            <small className="text-[11px] text-[#777d75] sm:text-xs">
              Formation web · G1 &amp; G2
            </small>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#777d75] md:flex">
          <a href="#programme" className="transition hover:text-[#245c45]">
            Programme
          </a>
          <a href="#projet" className="transition hover:text-[#245c45]">
            Projet
          </a>
          <a href="#contact" className="transition hover:text-[#245c45]">
            Contact
          </a>
        </nav>

        {/* Button */}
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-[#245c45] px-3 py-2.5 text-xs font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#194531] sm:px-4 sm:text-sm"
        >
          Rejoindre
        </a>
      </div>

      {/* Mobile Navigation */}
      <nav className="flex items-center justify-center gap-7 border-t border-[#dfe4dc] px-3 py-3 text-xs font-medium text-[#777d75] md:hidden">
        <a href="#programme" className="transition hover:text-[#245c45]">
          Programme
        </a>
        <a href="#projet" className="transition hover:text-[#245c45]">
          Projet
        </a>
        <a href="#contact" className="transition hover:text-[#245c45]">
          Contact
        </a>
      </nav>
    </header>
  );
}
