import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "편집 원칙",
  description: `${SITE_NAME}가 사례를 고르고, 확인하고, 고치는 기준입니다. AI를 어디에 쓰는지도 밝힙니다.`,
  alternates: { canonical: "/editorial/" },
};

export default function EditorialPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          편집 원칙
        </h1>
        <div className="prose prose-case mt-8">
          <p>
            AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기를 싣습니다.
            새 기술의 발표 소식보다, 누가 그 기술로 무엇을 바꿨는지를 다룹니다.
          </p>
          <h2>어떤 사례를 고르나요?</h2>
          <ul>
            <li>누가 어떤 문제를 풀었는지 분명한 사례</li>
            <li>결과가 숫자나 확인되는 변화로 남은 사례</li>
            <li>원문을 직접 열어 확인할 수 있는 사례</li>
          </ul>
          <p>
            확인할 자료가 모자라거나 자랑만 있는 이야기는 싣지 않습니다.
          </p>
          <h2>사실은 어떻게 확인하나요?</h2>
          <p>
            숫자, 날짜, 이름, 인용은 원문의 문장과 대조합니다. 회사나 본인이
            밝힌 숫자는 그렇게 적고, 확인하지 못한 것은 확인하지 못했다고
            씁니다. 출처는 글 맨 아래에 모두 적습니다.
          </p>
          <p>
            우리 생각은 ‘이 사례에서 얻은 인사이트’ 항목에 모으고, 편집자
            의견이라고 밝혀 사실과 구분합니다.
          </p>
          <h2>AI를 어디에 쓰나요?</h2>
          <p>
            자료 조사, 글 작성, 그림 제작, 사실 대조에 AI를 씁니다. 글을 쓰는
            단계와 검토하는 단계는 나눕니다. 목록과 글의 대표 사진은 AI로 만든
            연출 이미지이고, 글 안에서는 그 사실을 사진 아래에 적습니다. 글의 책임은 낰낰컴퍼니에 있습니다.
          </p>
          <h2>날짜는 어떻게 적나요?</h2>
          <p>
            글 위쪽에 사례가 일어난 달과 우리가 글을 올린 날을 따로 적습니다.
          </p>
          <h2 id="corrections">틀린 내용을 찾았다면</h2>
          <p>
            글 주소와 틀린 부분을{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>로 알려
            주세요. 원문을 다시 확인하고 고치겠습니다. 글에 나온 당사자의 정정
            요청도 같은 곳에서 받습니다.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
