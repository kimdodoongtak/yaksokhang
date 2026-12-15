import Link from "next/link";
import { COMPANY } from "@/lib/company";

// 사업자 정보 푸터: 카카오 비즈니스 심사에서 사업자 정보와 채널(서비스) 연관성을 확인하는 자리다
// tone="warm": 서비스 소개(리넨 바탕·초코 글씨). 기본은 약관 페이지의 흰 바탕. 홈은 아래 SiteFooterLine 한 줄

// 홈 맨 아래 작은 한 줄: 사업자 정보와 약관 링크만. 좁은 화면에서는 자연스럽게 줄이 넘어간다
export function SiteFooterLine() {
  const parts = [
    COMPANY.name,
    `대표 ${COMPANY.representative}`,
    `사업자등록번호 ${COMPANY.businessNumber}`,
    COMPANY.address,
    ...(COMPANY.email ? [COMPANY.email] : []),
  ];
  return (
    <footer className="mx-auto w-full max-w-page px-4 pt-2 pb-6 text-center text-[11px] leading-5 text-sub/80 sm:px-6">
      <p>
        {parts.join(" · ")}
        <span aria-hidden="true"> · </span>
        {/* 작성지침: 개인정보 처리방침 링크는 굵기로 다른 링크와 구분한다 */}
        <Link
          href="/privacy"
          className="font-extrabold text-sub underline-offset-2 hover:underline"
        >
          개인정보 처리방침
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/terms" className="underline-offset-2 hover:underline">
          이용약관
        </Link>
      </p>
    </footer>
  );
}
const TONE = {
  base: {
    box: "border-t border-line bg-paper",
    title: "text-text",
    privacy: "text-blue",
    sub: "text-sub",
    label: "text-text",
  },
  warm: {
    box: "border-t border-dashed border-[#c9bfae] bg-[#efe8dc]",
    title: "text-[#432f2e]",
    privacy: "text-[#432f2e]",
    sub: "text-[#7a6866]",
    label: "text-[#432f2e]",
  },
} as const;

export function SiteFooter({ tone = "base" }: { tone?: keyof typeof TONE }) {
  const t = TONE[tone];
  const items: [string, string][] = [
    ["상호", COMPANY.name],
    ["대표자", COMPANY.representative],
    ["사업자등록번호", COMPANY.businessNumber],
    ["주소", COMPANY.address],
  ];
  if (COMPANY.email) items.push(["문의", COMPANY.email]);

  return (
    <footer className={t.box}>
      <div className="mx-auto w-full max-w-page px-4 py-8 sm:px-6">
        <p className={`text-sm font-extrabold ${t.title}`}>{COMPANY.serviceName}</p>
        {/* 작성지침: 개인정보 처리방침 링크는 글자 굵기·색으로 다른 링크와 구분한다 */}
        <nav aria-label="약관" className="mt-2 flex gap-4 text-xs">
          <Link
            href="/privacy"
            className={`font-extrabold underline-offset-2 hover:underline ${t.privacy}`}
          >
            개인정보 처리방침
          </Link>
          <Link href="/terms" className={`underline-offset-2 hover:underline ${t.sub}`}>
            이용약관
          </Link>
        </nav>
        <dl
          className={`mt-4 grid gap-x-6 gap-y-1.5 text-xs leading-5 sm:grid-cols-[repeat(auto-fit,minmax(14rem,max-content))] ${t.sub}`}
        >
          {items.map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className={`shrink-0 font-bold ${t.label}`}>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-5 text-xs ${t.sub}`}>
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
