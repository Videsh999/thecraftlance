export default function FaqList({ items, heading = "h2" }) {
  const Heading = heading;
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-[22px] border border-[#D5E0F5] bg-white px-5 py-4 open:border-[#003DDA]/40 open:bg-[#EDF2FF] transition-colors"
        >
          <summary className="cursor-pointer list-none font-medium text-[#001957] flex items-center justify-between gap-4">
            <Heading className="text-base md:text-lg">{item.q}</Heading>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D5E0F5] text-[#003DDA] text-xl leading-none group-open:rotate-45 transition-transform">
              +
            </span>
          </summary>
          <p className="mt-3 text-[#47556E] leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
