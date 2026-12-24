
export default function SectionTitle({
  kicker,
  title,
  text,
  light = false,
}) {
  return (
    <div className="w-full">

      {/* Kicker */}
      {kicker && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.08em] ${
            light ? "text-white/80" : "text-[#777d75]"
          }`}
        >
          {kicker}
        </p>
      )}

      {/* Title */}
      <h2
        className={`mb-3 text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-[1.15] tracking-tight ${
          light ? "text-white" : "text-[#202820]"
        }`}
      >
        {title}
      </h2>

      {/* Description */}
      {text && (
        <p
          className={`max-w-[58ch] text-sm leading-relaxed sm:text-base ${
            light ? "text-white/80" : "text-[#777d75]"
          }`}
        >
          {text}
        </p>
      )}

    </div>
  );
}
