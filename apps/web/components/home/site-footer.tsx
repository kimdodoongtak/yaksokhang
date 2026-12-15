import Link from "next/link";
import { COMPANY } from "@/lib/company";

// 홈페이지 푸터: 카카오 비즈니스 심사에서 사업자 정보와 채널(서비스) 연관성을 확인하는 자리다
// tone="warm": 홈(리넨 바탕·초코 글씨). 기본은 다른 안내 페이지의 흰 바탕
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
