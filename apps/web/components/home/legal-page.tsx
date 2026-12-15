import type { ReactNode } from "react";
import { PageShell } from "@/components/common/ui";
import { SiteFooter } from "@/components/home/site-footer";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/company";

// id를 주면 목차에서 그 조항으로 바로 갈 수 있다
export type LegalSection = { id?: string; title: string; body: ReactNode };

// 개인정보 처리방침·이용약관이 같이 쓰는 글 화면. 제목 → 시행일 → 서문 → (목차) → 조항 목록
export function LegalPage({
  title,
  intro,
  sections,
  toc = false,
}: {
  title: string;
  intro?: ReactNode;
  sections: LegalSection[];
  toc?: boolean;
}) {
  return (
    <PageShell footer={<SiteFooter />}>
      <article className="mx-auto max-w-dialog">
        <h1 className="text-2xl leading-snug">{title}</h1>
        <p className="mt-2 text-xs text-sub">시행일: {LEGAL_EFFECTIVE_DATE}</p>
        {intro && <div className="mt-5 text-sm leading-7 break-keep text-text">{intro}</div>}
        {toc && (
          <nav aria-label="목차" className="mt-6 rounded-card border border-line bg-paper px-4 py-3">
            <p className="text-xs font-bold text-sub">목차</p>
            <ol className="mt-2 space-y-1 text-sm">
              {sections.map((section, i) => (
                <li key={section.title}>
                  <a
                    href={`#${section.id ?? `section-${i + 1}`}`}
                    className="underline-offset-2 hover:underline"
                  >
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {sections.map((section, i) => (
          <section
            key={section.title}
            id={section.id ?? `section-${i + 1}`}
            className="mt-8 scroll-mt-6"
          >
            <h2 className="text-base">
              {i + 1}. {section.title}
            </h2>
            <div className="mt-2 space-y-2 text-sm leading-7 break-keep text-text">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </PageShell>
  );
}

// 조항 안 목록
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

// 조항 안 표. 좁은 화면에서는 가로로 밀어서 본다
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left text-xs leading-5">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border border-line bg-paper px-2 py-1.5 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className="border border-line px-2 py-1.5 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
