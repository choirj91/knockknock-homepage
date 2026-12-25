import { coverUrl, formatMonth, type CaseMeta } from "@/lib/cases";

export default function CaseCard({ item }: { item: CaseMeta }) {
  return (
    <a href={`/cases/${item.slug}/`} className="group block">
      {/* The title below says the same thing, so the image is decorative here. */}
      <img
        src={coverUrl(item.slug)}
        alt=""
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full rounded-lg object-cover ring-1 ring-navy/10"
      />
      <p className="mt-4 flex items-center gap-3 text-xs">
        <span className="font-semibold text-navy/80">{item.category}</span>
        <span className="text-navy/60">{formatMonth(item.when)} 사례</span>
      </p>
      <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight break-keep transition group-hover:text-violet">
        {item.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed break-keep text-navy/65">
        {item.summary}
      </p>
    </a>
  );
}
