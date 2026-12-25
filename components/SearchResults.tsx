"use client";

import { useEffect, useState } from "react";
import { filterByTopic, searchCases, type SearchEntry } from "@/lib/search";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; heading: string; results: SearchEntry[] };

/** The search box in the header is a plain GET form, so the query is always in the URL. */
export default function SearchResults() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic")?.trim() ?? "";
    const query = params.get("q")?.trim() ?? "";
    const box = document.querySelector<HTMLInputElement>('input[name="q"]');
    if (box) box.value = query;

    if (!topic && !query) {
      setState({ status: "ready", heading: "", results: [] });
      return;
    }
    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`search index ${res.status}`);
        return res.json() as Promise<SearchEntry[]>;
      })
      .then((entries) => {
        const results = topic
          ? filterByTopic(entries, topic)
          : searchCases(entries, query);
        setState({ status: "ready", heading: topic || query, results });
      })
      .catch(() => setState({ status: "error" }));
  }, []);

  if (state.status === "loading") {
    return <h1 className="text-2xl font-extrabold">사례를 찾고 있습니다</h1>;
  }
  if (state.status === "error") {
    return (
      <div role="alert">
        <h1 className="text-2xl font-extrabold">검색 목록을 불러오지 못했습니다</h1>
        <p className="mt-3 text-navy/70">
          새로고침하거나{" "}
          <a href="/cases/" className="underline underline-offset-4">
            전체 사례
          </a>
          에서 찾아보세요.
        </p>
      </div>
    );
  }
  if (!state.heading) {
    return (
      <>
        <h1 className="text-2xl font-extrabold">무엇을 찾으시나요?</h1>
        <p className="mt-3 text-navy/70">
          위 검색창에 문제, 기술, 만든 사람을 적어 주세요. 예를 들어 ‘병원’이나
          ‘챗GPT’로 찾을 수 있습니다.
        </p>
      </>
    );
  }
  return (
    <>
      <h1 className="text-2xl font-extrabold tracking-tight break-keep">
        ‘{state.heading}’ 사례 {state.results.length}편
      </h1>
      {state.results.length === 0 ? (
        <p className="mt-3 text-navy/70">
          다른 낱말로 찾거나{" "}
          <a href="/cases/" className="underline underline-offset-4">
            전체 사례
          </a>
          를 둘러보세요.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-navy/10 rounded-md bg-white px-5">
          {state.results.map((r) => (
            <li key={r.slug}>
              <a
                href={`/cases/${r.slug}/`}
                className="group grid grid-cols-[100px_1fr] items-start gap-4 py-5 sm:grid-cols-[132px_1fr]"
              >
                <img
                  src={`/cases/${r.slug}/thumb.webp`}
                  alt=""
                  width={400}
                  height={320}
                  className="aspect-[5/4] w-full rounded object-cover"
                />
                <span>
                  <strong className="block font-bold leading-snug break-keep group-hover:underline">
                    {r.title}
                  </strong>
                  <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-navy/70">
                    {r.summary}
                  </span>
                  <span className="mt-1.5 block text-xs text-navy/70">
                    {r.category}, {r.when.replace("-", ".")}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
