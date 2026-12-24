
import SectionTitle from "./SectionTitle";

const highlights = [
  "Vite + React",
  "JSX & props",
  "CSS responsive",
  "Livraison GitHub",
];

const codeSnippet = `// App.jsx — Une page, des composants
<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`;

export default function Project() {
  return (
    <section
      id="projet"
      className="w-full bg-[#233d2d] py-14 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2">

        {/* Project Information */}
        <div>
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Composez une page responsive à partir de composants réutilisables : Header, Hero, FeatureCard, CTA et Footer."
            light
          />

          {/* Highlights */}
          <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-5">

            {highlights.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 text-sm text-white/90 sm:text-base"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#b8e3d0]/15 font-bold text-[#b8e3d0]">
                  ✓
                </span>

                <span>{point}</span>
              </li>
            ))}

          </ul>
        </div>

        {/* Code Preview */}
        <div className="min-w-0 overflow-hidden rounded-[14px] border border-white/15 bg-[#16221b] shadow-xl">

          {/* Code Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f28b82]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#fbbc04]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#81c995]"></span>
            </div>

            <span className="font-mono text-xs font-semibold tracking-wide text-[#8DD8FF]">
              APP.JSX
            </span>
          </div>

          {/* Code Content */}
          <pre className="m-0 overflow-x-auto p-4 font-mono text-xs leading-7 text-[#8DD8FF] sm:p-6 sm:text-sm">
            <code>{codeSnippet}</code>
          </pre>

        </div>

      </div>
    </section>
  );
}
