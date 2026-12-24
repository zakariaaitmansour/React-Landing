
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#dfe4dc] bg-white py-7">

      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-5 px-4 sm:px-6 md:flex-row">

        {/* Logo & Copyright */}
        <div className="inline-flex items-center gap-2.5">

          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-lg bg-[#b8e3d0] font-bold text-[#202820]"
          >
            N.
          </span>

          <span className="flex flex-col leading-tight">
            <strong className="text-sm text-[#202820] sm:text-base">
              NAJM / Sprint Hub
            </strong>

            <small className="text-xs text-[#777d75]">
              © {year} NAJM - Formation web G1 &amp; G2
            </small>
          </span>

        </div>

        {/* Footer Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#777d75] sm:text-sm">

          <a
            href="#programme"
            className="transition duration-300 hover:text-[#245c45]"
          >
            Programme
          </a>

          <a
            href="#projet"
            className="transition duration-300 hover:text-[#245c45]"
          >
            Projet
          </a>

          <a
            href="#contact"
            className="transition duration-300 hover:text-[#245c45]"
          >
            Contact
          </a>

        </nav>

      </div>
    </footer>
  );
}
