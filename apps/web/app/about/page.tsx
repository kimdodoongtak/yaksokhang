import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/common/ui";
import { HomeNav } from "@/components/home/home-nav";
import { SiteFooter } from "@/components/home/site-footer";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "서비스 소개 | 약속행",
  description: "링크 하나로 여러 사람의 가능한 시간을 모아 약속을 정하는 일정 조율 서비스, 약속행",
};

// 서비스 소개 4단계 (실제 앱 흐름: 링크 발급 → 공유 → 시간 선택 → 확정)
const STEPS = [
  ["링크 만들기", "버튼 한 번으로 약속 링크가 만들어져요. 가입은 필요 없어요."],
  ["카카오톡에 공유", "만든 링크를 단체 채팅방에 붙여 넣어 친구들을 초대해요."],
  ["가능한 시간 고르기", "참여한 사람마다 가능한 날짜와 시간을 표에서 눌러 골라요."],
  ["약속 확정", "가장 많은 사람이 가능한 시간을 보고 방장이 약속을 확정해요."],
] as const;

// 특징. 실제 동작과 맞는 것만 적는다 (MVP: 가입 없음, 30분 단위, 후보 추천, 방장 수동 확정)
const FEATURES = [
  [
    "설치도 가입도 없이",
    "앱을 깔 필요 없이 링크만 열면 돼요. 닉네임과 숫자 PIN만 정하면 참여 끝이에요.",
  ],
  ["30분 단위로 꼼꼼하게", "날짜와 시간을 30분 단위로 골라서, 겹치는 시간을 정확하게 찾아요."],
  ["후보를 한눈에", "가능한 사람이 많은 시간부터 후보로 보여 줘서 고민할 시간이 줄어요."],
  ["정하는 건 방장이", "자동으로 정해 버리지 않아요. 후보를 보고 방장이 직접 약속을 확정해요."],
] as const;

export default function AboutPage() {
  return (
    <PageShell nav={<HomeNav />} footer={<SiteFooter />}>
      <div className="mx-auto max-w-card">
        <section aria-labelledby="about-title" className="sm:mt-[4vh]">
          <p className="text-xs text-sub">서비스 소개</p>
          <h1 id="about-title" className="mt-2 text-[27px] leading-snug">
            약속행은 약속 시간 조율 서비스예요
          </h1>
          <p className="mt-3 text-sm leading-7 break-keep text-sub">
            카카오톡 단체방에서 &quot;언제 만나?&quot; 하며 오가는 긴 대화 대신, 링크 하나로 모두의
            가능한 시간을 한 번에 모아 보여 드려요. 스터디, 동아리, 친구 모임처럼 여러 사람이 만날
            시간을 정할 때 써 보세요.
          </p>
        </section>

        <section aria-labelledby="features-title" className="mt-12">
          <h2 id="features-title" className="text-xl">
            이런 점이 좋아요
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(([title, body]) => (
              <li
                key={title}
                className="rounded-card border border-line/50 bg-paper p-5 shadow-card"
              >
                <h3 className="text-base">{title}</h3>
                <p className="mt-1 text-sm leading-6 break-keep text-sub">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-title" className="mt-12">
          <h2 id="steps-title" className="text-xl">
            이렇게 써요
          </h2>
          <ol className="mt-4 grid gap-3">
            {STEPS.map(([title, body], i) => (
              <li
                key={title}
                className="flex gap-4 rounded-card border border-line/50 bg-paper p-5 shadow-card"
              >
                <span className="font-ticket text-xl font-bold text-blue">{i + 1}</span>
                <div>
                  <h3 className="text-base">{title}</h3>
                  <p className="mt-1 text-sm leading-6 break-keep text-sub">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="cta-title"
          className="mt-12 rounded-card border border-line bg-paper px-[22px] py-7 text-center"
        >
          <h2 id="cta-title" className="text-xl">
            지금 바로 약속을 만들어 보세요
          </h2>
          <p className="mt-2 text-sm leading-6 break-keep text-sub">
            무료이고, 가입 없이 바로 쓸 수 있어요.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex min-h-11 items-center rounded-control bg-blue px-6 text-sm font-bold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          >
            약속 만들러 가기
          </Link>
          {COMPANY.email && (
            <p className="mt-5 text-xs text-sub">
              궁금한 점은{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-bold text-text underline">
                {COMPANY.email}
              </a>
              로 보내 주세요.
            </p>
          )}
        </section>
      </div>
    </PageShell>
  );
}
