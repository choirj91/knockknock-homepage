/**
 * Next copies this markup into the data of every page, so it stays small and
 * leaves out the shared header and footer.
 */
export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <title>찾는 페이지가 없습니다 | 낰낰컴퍼니</title>
      <h1 className="text-3xl font-extrabold">찾는 페이지가 없습니다</h1>
      <p className="mt-4">주소가 바뀌었거나 없는 페이지입니다.</p>
      <p className="mt-6 flex gap-5 font-semibold underline">
        <a href="/">첫 화면</a>
        <a href="/cases/">전체 사례</a>
        <a href="/search/">사례 검색</a>
      </p>
    </main>
  );
}
