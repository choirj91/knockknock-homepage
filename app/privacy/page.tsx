import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "개인정보처리방침",
  description: `${SITE_NAME} 홈페이지가 어떤 정보를 왜 처리하고 언제 지우는지, 방문자가 무엇을 요청할 수 있는지 적었습니다.`,
  path: "/privacy/",
});

// Covers this website only. Extend it before publishing a page that collects
// anything new (ads, payments, app downloads, visitor statistics).
const EFFECTIVE_DATE = "2027년 1월 2일";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          개인정보처리방침
        </h1>
        <div className="prose prose-case mt-8">
          <p>
            {SITE_NAME}(이하 ‘회사’)는 「개인정보 보호법」에 따라 방문자의
            개인정보를 지키려고 이 방침을 둡니다. 이 홈페이지에는 회원가입이
            없고, 회사가 직접 설정하는 쿠키도 없습니다.
          </p>
          <p>
            이 방침은 knockknock.company 홈페이지에 적용됩니다. 테스터
            매치처럼 따로 운영하는 서비스에는 그 서비스의 방침이 적용됩니다.
          </p>

          <h2>1. 어떤 정보를 왜 처리하나요?</h2>
          <ul>
            <li>
              <strong>접속 정보:</strong> IP 주소, 접속한 때, 요청한 주소,
              브라우저 정보. 페이지를 보내고 비정상 접속을 막는 데 쓰입니다.
              홈페이지를 열면 자동으로 호스팅 서비스에 전달됩니다.
            </li>
            <li>
              <strong>검색어:</strong> 사례 검색은 방문자의 브라우저 안에서
              이루어집니다. 다만 검색어가 페이지 주소에 들어가므로 접속 정보의
              일부로 호스팅 서비스에 전달됩니다. 검색창에 개인정보를 적지 말아
              주세요.
            </li>
            <li>
              <strong>이메일 문의:</strong> 이메일 주소와 보내신 내용. 문의와
              정정 요청에 답하는 데 씁니다.
            </li>
            <li>
              <strong>사례 글에 나오는 사람의 정보:</strong> 누구나 볼 수 있는
              원문에 실린 이름, 직업, 활동 내용. 사례를 소개하는 데 씁니다.
              출처는 글마다 맨 아래에 적습니다.
            </li>
          </ul>

          <h2>2. 얼마나 보관하나요?</h2>
          <ul>
            <li>
              접속 정보는 회사가 따로 내려받거나 저장하지 않습니다. 호스팅
              서비스와 글꼴 배포 서비스에 남는 기록은 각 회사의 방침에 따라
              처리됩니다.
            </li>
            <li>
              이메일 문의는 문의와 정정 처리가 끝날 때까지 보관하고, 목적을
              이루면 지체 없이 지웁니다.
            </li>
            <li>
              사례 글에 나오는 정보는 글을 싣는 동안 보관합니다. 당사자가
              요청하면 확인한 뒤 고치거나 지웁니다.
            </li>
            <li>법령이 보관 기간을 정한 경우에는 그 기간 동안 보관합니다.</li>
          </ul>

          <h2>3. 다른 곳에 제공하나요?</h2>
          <p>
            방문자의 개인정보를 팔거나 제3자에게 제공하지 않습니다. 법령에
            특별한 규정이 있는 경우만 예외입니다.
          </p>

          <h2>4. 외부 서비스와 국외 이전</h2>
          <p>
            홈페이지 운영에 아래 해외 회사의 서비스를 씁니다. 홈페이지를
            열거나 이메일을 보낼 때 인터넷을 통해 정보가 전달됩니다.
            Microsoft와 Google에는 「개인정보 보호법」 제28조의8 제1항
            제3호(계약 이행에 필요한 처리위탁·보관)를 근거로 처리를 맡깁니다.
          </p>
          <ul>
            <li>
              <strong>Microsoft Corporation:</strong> 홈페이지 호스팅(Azure
              Static Web Apps)을 맡습니다. 접속 정보와 검색어가 홍콩과 미국 등
              Microsoft 서버가 있는 나라로 전달됩니다. 보유 기간과 문의처는{" "}
              <a href="https://privacy.microsoft.com/ko-kr/privacystatement">
                Microsoft 개인정보처리방침
              </a>
              에 있습니다.
            </li>
            <li>
              <strong>Google LLC:</strong> 회사 이메일을 맡습니다. 이메일 주소와
              문의 내용이 미국 등 Google 서버가 있는 나라로 전달됩니다. 회사가
              메일을 지울 때까지 보관되며, 문의처는{" "}
              <a href="https://policies.google.com/privacy?hl=ko">
                Google 개인정보처리방침
              </a>
              에 있습니다.
            </li>
            <li>
              <strong>Volentio JSD Limited(영국, jsDelivr 운영):</strong> 글꼴을
              배포합니다. 글꼴을 내려받을 때 브라우저가 IP 주소 등 접속 정보를
              jsDelivr 서버에 직접 보냅니다. 문의처는 legal@jsdelivr.com이고,
              보유 기간은{" "}
              <a href="https://www.jsdelivr.com/terms/privacy-policy">
                jsDelivr 방침
              </a>
              을 따릅니다.
            </li>
          </ul>
          <p>
            원하지 않으면 브라우저에서 글꼴 서버(cdn.jsdelivr.net) 연결을 막거나
            이메일을 보내지 않으면 됩니다. 글꼴을 막아도 글은 그대로 읽을 수
            있습니다. 호스팅 서비스로 가는 접속 정보는 페이지를 여는 데 꼭
            필요해서, 원하지 않으면 홈페이지를 이용할 수 없습니다.
          </p>

          <h2>5. 쿠키와 광고</h2>
          <p>
            {EFFECTIVE_DATE} 현재 이 홈페이지에는 광고와 방문자 분석 도구가
            없습니다. 앞으로 Google 애드센스 광고를 실을 계획이며, 광고를 싣기
            시작하면 아래 내용이 적용됩니다.
          </p>
          <ul>
            <li>
              Google을 비롯한 제3자 광고 사업자가 쿠키를 써서, 방문자가 이
              홈페이지나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여 줄 수
              있습니다.
            </li>
            <li>
              맞춤 광고는{" "}
              <a href="https://myadcenter.google.com/">Google 광고 설정</a>에서
              끌 수 있습니다. 다른 사업자의 맞춤 광고 쿠키는{" "}
              <a href="https://www.aboutads.info/">www.aboutads.info</a>에서
              거부할 수 있습니다.
            </li>
            <li>
              Google이 정보를 쓰는 방법은{" "}
              <a href="https://policies.google.com/technologies/partner-sites?hl=ko">
                Google 파트너 사이트 안내
              </a>
              에 나와 있습니다.
            </li>
            <li>
              쿠키는 브라우저 설정에서 막거나 지울 수 있습니다. 막아도 글을
              읽는 데는 지장이 없습니다.
            </li>
          </ul>

          <h2>6. 어떻게 지우고 지키나요?</h2>
          <p>
            보관할 이유가 없어진 이메일은 메일함과 휴지통에서 모두 지웁니다.
            홈페이지 연결은 HTTPS로 암호화합니다.
          </p>

          <h2>7. 무엇을 요청할 수 있나요?</h2>
          <p>
            본인의 개인정보를 보여 달라거나, 고치거나 지워 달라거나, 처리를 멈춰
            달라고 언제든 요청할 수 있습니다. 법정대리인이나 위임받은 사람도
            요청할 수 있습니다.{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>로 보내
            주시면 본인인지 확인한 뒤 지체 없이 처리합니다. 사례 글에 나온
            당사자의 요청도 같은 곳에서 받습니다.
          </p>

          <h2>8. 개인정보 담당 부서</h2>
          <ul>
            <li>담당: {SITE_NAME} 개인정보 보호 담당</li>
            <li>
              이메일: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
          </ul>
          <p>개인정보 침해 신고나 상담은 아래 기관에서도 받습니다.</p>
          <ul>
            <li>
              개인정보침해신고센터: 국번 없이 118,{" "}
              <a href="https://privacy.kisa.or.kr/">privacy.kisa.or.kr</a>
            </li>
            <li>
              개인정보분쟁조정위원회: 1833-6972,{" "}
              <a href="https://www.kopico.go.kr/">www.kopico.go.kr</a>
            </li>
          </ul>

          <h2>9. 방침이 바뀌면</h2>
          <p>
            내용을 바꾸면 이 페이지에 바뀐 내용과 시행일을 적어 알립니다. 이
            방침은 {EFFECTIVE_DATE}부터 적용됩니다.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
