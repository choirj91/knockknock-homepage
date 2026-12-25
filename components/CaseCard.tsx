import { coverUrl, formatMonth, type CaseMeta } from "@/lib/cases";

interface Props {
  item: CaseMeta;
  /** h2 directly under a page title, h3 inside a titled section */
  heading?: "h2" | "h3";
}

export default function CaseCard({ item, heading: Heading = "h3" }: Props) {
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
      <Heading className="mt-2 text-lg font-bold leading-snug tracking-tight break-keep transition group-hover:text-violet">
        {item.title}
      </Heading>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed break-keep text-navy/65">
        {item.summary}
      </p>
    </a>
  );
}
