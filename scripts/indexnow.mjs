#!/usr/bin/env node
/**
 * 바뀐 주소를 IndexNow 로 알린다. 한 곳에 보내면 빙, 네이버 등 참여 검색 엔진이 나눠 받는다.
 * 그냥 실행하면 보낼 목록만 보여 주고, --send 를 붙여야 실제로 보낸다.
 *
 *   node scripts/indexnow.mjs --since 2027-01-02          # 그날부터 올리거나 고친 주소 확인
 *   node scripts/indexnow.mjs --since 2027-01-02 --send   # 전송
 *   node scripts/indexnow.mjs --url https://knockknock.company/cases/foo/ --send
 *   --sitemap out/sitemap.xml   배포본 대신 빌드 결과를 읽는다
 *   --endpoint https://searchadvisor.naver.com/indexnow   보낼 곳을 바꾼다
 *
 * 규칙: https://www.indexnow.org/documentation , https://www.indexnow.org/faq
 * 키는 사이트에 공개하는 파일이라 비밀값이 아니다.
 */
import { readdir, readFile } from "node:fs/promises";
import { parseArgs } from "node:util";

const SITE = "https://knockknock.company";
const DEFAULT_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_POST = 10_000;
const KEY_FILE = /^([0-9a-f]{32})\.txt$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

async function readKey() {
  const folder = new URL("../public/", import.meta.url);
  const names = (await readdir(folder)).filter((name) => KEY_FILE.test(name));
  if (names.length !== 1) {
    throw new Error(`public/ 에 키 파일이 하나 있어야 합니다 (지금 ${names.length}개)`);
  }
  const key = names[0].match(KEY_FILE)[1];
  const content = (await readFile(new URL(names[0], folder), "utf8")).trim();
  if (content !== key) throw new Error(`${names[0]} 의 내용이 파일 이름과 다릅니다`);
  return key;
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} 응답 ${response.status}`);
  return response.text();
}

/** Addresses whose lastmod is on or after the given day. */
function changedSince(xml, since) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map(([, entry]) => ({
      loc: entry.match(/<loc>([^<]+)<\/loc>/)?.[1],
      lastmod: entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    }))
    .filter(({ loc, lastmod }) => loc && lastmod && lastmod.slice(0, 10) >= since)
    .map(({ loc }) => loc);
}

async function send(endpoint, key, urlList) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList,
    }),
  });
  // 200 is accepted, 202 is accepted while the key is still being checked.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`${endpoint} 응답 ${response.status}: ${await response.text()}`);
  }
  console.log(`${urlList.length}개 전송, 응답 ${response.status}`);
}

async function main() {
  const { values } = parseArgs({
    options: {
      since: { type: "string" },
      url: { type: "string", multiple: true, default: [] },
      sitemap: { type: "string", default: `${SITE}/sitemap.xml` },
      endpoint: { type: "string", default: DEFAULT_ENDPOINT },
      send: { type: "boolean", default: false },
    },
  });
  if (!values.since && values.url.length === 0) {
    throw new Error("--since YYYY-MM-DD 또는 --url <주소> 가 필요합니다");
  }
  if (values.since && !DAY.test(values.since)) {
    throw new Error("--since 는 YYYY-MM-DD 여야 합니다");
  }

  const key = await readKey();
  const readSitemap = () =>
    values.sitemap.startsWith("http")
      ? fetchText(values.sitemap)
      : readFile(values.sitemap, "utf8");
  const changed = values.since ? changedSince(await readSitemap(), values.since) : [];
  const urls = [...new Set([...changed, ...values.url])];

  const foreign = urls.filter((url) => new URL(url).origin !== SITE);
  if (foreign.length > 0) throw new Error(`다른 사이트 주소: ${foreign.join(", ")}`);
  if (urls.length === 0) return console.log("보낼 주소가 없습니다");

  if (!values.send) {
    console.log(urls.join("\n"));
    console.log(`\n${urls.length}개. 확인만 했습니다. 보내려면 --send 를 붙이세요.`);
    return;
  }

  const liveKey = (await fetchText(`${SITE}/${key}.txt`)).trim();
  if (liveKey !== key) throw new Error("배포된 키 파일의 내용이 다릅니다");
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_POST) {
    await send(values.endpoint, key, urls.slice(i, i + MAX_URLS_PER_POST));
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
