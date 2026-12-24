
export default function FeatureCard({ number, title, description }) {
  return (
    <article className="group h-full rounded-[14px] border border-[#dfe4dc] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#245c45] hover:shadow-lg sm:p-6">

      {/* Number */}
      <span className="inline-block rounded-md bg-[#245c45]/10 px-3 py-1.5 font-mono text-sm font-bold text-[#245c45]">
        {number}
      </span>

      {/* Title */}
      <h3 className="mb-2 mt-4 text-lg font-bold text-[#202820] transition-colors duration-300 group-hover:text-[#245c45] sm:text-xl">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-[#777d75] sm:text-[0.95rem]">
        {description}
      </p>

    </article>
  );
}
