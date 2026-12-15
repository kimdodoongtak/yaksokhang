import Link from "next/link";
import { COMPANY } from "@/lib/company";

// 서비스 소개 페이지 GNB(맨 위 메뉴): 서비스 소개 / 약속 만들기 / 문의하기. 홈은 home-header.tsx
const LINK =
  "flex min-h-11 items-center rounded-control px-3 text-sm font-bold text-sub hover:text-text focus-visible:outline-2 focus-visible:outline-blue";

export function HomeNav() {
  return (
    <nav aria-label="주요 메뉴" className="flex items-center">
      <Link href="/about" className={LINK}>
        서비스 소개
      </Link>
      <Link href="/" className={LINK}>
        약속 만들기
      </Link>
      {COMPANY.email && (
        <a href={`mailto:${COMPANY.email}`} className={LINK}>
          문의하기
        </a>
      )}
    </nav>
  );
}
