
export default function CTA({ title, text, email }) {
  return (
    <section
      id="contact"
      className="w-full bg-[#F5EFFF] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">

        <div className="rounded-[20px] bg-[#b8e3d0] px-5 py-10 text-center shadow-sm sm:px-8 sm:py-14">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#245c45]">
            PRÊT POUR LE PROCHAIN SPRINT ?
          </p>

          <h2 className="mx-auto mb-4 max-w-[24ch] text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-[1.15] text-[#202820]">
            {title}
          </h2>

          <p className="mx-auto mb-7 max-w-[58ch] text-sm leading-relaxed text-[#202820]/85 sm:text-base">
            {text}
          </p>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center rounded-[10px] bg-[#202820] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#245c45] sm:text-base"
          >
            Rejoindre la formation
          </a>

        </div>
      </div>
    </section>
  );
}
