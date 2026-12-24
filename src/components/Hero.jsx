
export default function Hero() {
  return (
    <section className="w-full bg-[#f7f7f0] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.15fr_0.85fr]">

        {/* Hero Content */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#777d75]">
            FORMATION WEB · 2026–2027
          </p>

          <h1 className="mb-5 text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#202820]">
            Une semaine.
            <br />
            Un sprint. Un projet.
          </h1>

          <p className="mb-7 max-w-[54ch] text-base leading-relaxed text-[#777d75] sm:text-lg">
            Apprenez en construisant. Chaque semaine, un nouveau défi pour passer
            du JavaScript à une application React complète.
          </p>

          {/* Buttons */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#programme"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#202820] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#245c45] sm:text-base"
            >
              Découvrir le programme
            </a>

            <a
              href="#projet"
              className="inline-flex items-center justify-center rounded-[10px] border border-[#dfe4dc] bg-white px-5 py-3 text-sm font-semibold text-[#202820] transition duration-300 hover:-translate-y-1 hover:border-[#245c45] hover:text-[#245c45] sm:text-base"
            >
              Voir le projet React
            </a>
          </div>

          <p className="text-xs leading-relaxed text-[#777d75] sm:text-sm">
            Prochain sprint : React Fundamentals · 21 décembre 2026
          </p>
        </div>

        {/* Statistics Card */}
        <aside
          aria-label="Le programme en chiffres"
          className="rounded-[18px] bg-[#245c45] p-5 text-white shadow-xl sm:p-7"
        >
          <div className="flex items-center justify-between gap-3 text-[11px] font-semibold tracking-wide opacity-90 sm:text-xs">
            <span>LE PROGRAMME EN CHIFFRES</span>

            <span className="rounded-full bg-white/15 px-3 py-1.5">
              G1 &amp; G2
            </span>
          </div>

          {/* Statistics */}
          <div className="my-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-white/10 px-2 py-4 text-center transition hover:bg-white/20 sm:px-3">
              <strong className="mb-1 block text-3xl font-bold leading-tight text-[#b8e3d0] sm:text-4xl">
                7
              </strong>
              <span className="text-[11px] opacity-90 sm:text-xs">
                sprints
              </span>
            </div>

            <div className="rounded-xl bg-white/10 px-2 py-4 text-center transition hover:bg-white/20 sm:px-3">
              <strong className="mb-1 block text-3xl font-bold leading-tight text-[#b8e3d0] sm:text-4xl">
                5
              </strong>
              <span className="text-[11px] opacity-90 sm:text-xs">
                jours / sprint
              </span>
            </div>

            <div className="rounded-xl bg-white/10 px-2 py-4 text-center transition hover:bg-white/20 sm:px-3">
              <strong className="mb-1 block text-3xl font-bold leading-tight text-[#b8e3d0] sm:text-4xl">
                2
              </strong>
              <span className="text-[11px] opacity-90 sm:text-xs">
                groupes
              </span>
            </div>
          </div>

          {/* Footer Card */}
          <div className="flex flex-col gap-2 border-t border-white/20 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between">
            <span className="opacity-80">
              Projet du sprint 02
            </span>

            <span className="font-semibold text-[#b8e3d0]">
              Landing page React
            </span>
          </div>
        </aside>

      </div>
    </section>
  );
}
