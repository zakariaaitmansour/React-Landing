
import { program } from "../data/program";
import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";

export default function Program() {
  return (
    <section
      id="programme"
      className="w-full bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">

        {/* Section Title */}
        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />

        {/* Program Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
