export default function FaqList({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-white/10 bg-zinc-950/40 px-5 py-4"
        >
          <summary className="cursor-pointer list-none font-medium text-white flex items-center justify-between gap-4">
            <h2 className="text-base md:text-lg">{item.q}</h2>
            <span className="text-[#9DB6FF] text-xl leading-none group-open:rotate-45 transition-transform">
              +
            </span>
          </summary>
          <p className="mt-3 text-zinc-300 leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
