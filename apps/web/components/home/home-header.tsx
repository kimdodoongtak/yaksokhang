"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCreatePromise } from "@/components/create-promise/use-create-promise";
import { COMPANY } from "@/lib/company";

// 홈페이지 머리 메뉴(GNB): 알약 모양 띠. 로고 / 서비스 소개 · 문의하기 · 약속 만들기
// 아래로 내리면 숨어 카드를 가리지 않고, 위로 올리면 다시 나온다
const LINK =
  "flex min-h-11 items-center rounded-full px-2.5 text-[13px] font-bold text-[#432f2e] no-underline hover:text-[#5f7488] focus-visible:outline-2 focus-visible:outline-[#5f7488] sm:px-3 sm:text-sm";

export function HomeHeader() {
  const ref = useRef<HTMLElement>(null);
  const { create, pending, failure } = useCreatePromise();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // 작은 흔들림은 무시하고 6px 넘게 움직였을 때만 방향을 본다
      if (Math.abs(y - lastY) <= 6) return;
      if (y > lastY && y > 120 && !el.contains(document.activeElement)) el.dataset.hide = "";
      else delete el.dataset.hide;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      className="hm-hdr sticky top-2.5 z-30 mx-auto mt-2.5 max-w-[1080px] px-3"
      onFocus={() => {
        if (ref.current) delete ref.current.dataset.hide;
      }}
    >
      <div className="flex min-h-12 items-center justify-between gap-2 rounded-full border border-[#e2d9ca] bg-[rgb(255_253_248/.9)] py-0.5 pr-1 pl-4 shadow-[0_6px_18px_rgb(67_47_46/.08)] backdrop-blur-sm sm:gap-3 sm:pl-5">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-2 rounded-full no-underline focus-visible:outline-2 focus-visible:outline-[#5f7488]"
        >
          <span
            aria-hidden="true"
            className="hm-script hidden text-2xl leading-none text-[#5f7488] sm:inline"
          >
            Yaksok
          </span>
          <span className="text-base font-bold tracking-[0.06em] text-[#432f2e]">약속행</span>
        </Link>
        <nav aria-label="주요 메뉴" className="flex items-center gap-0.5 sm:gap-1">
          <Link href="/about" className={LINK}>
            서비스 소개
          </Link>
          {COMPANY.email && (
            <a href={`mailto:${COMPANY.email}`} className={LINK}>
              문의하기
            </a>
          )}
          <button
            type="button"
            onClick={create}
            disabled={pending}
            aria-busy={pending}
            className="flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border-0 bg-[#432f2e] px-3.5 text-[13px] font-bold text-[#feefb8] hover:bg-[#5a4241] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7488] disabled:cursor-wait sm:px-[18px] sm:text-sm"
          >
            {pending ? "만드는 중…" : "약속 만들기"}
            {!pending && <span aria-hidden="true">→</span>}
          </button>
        </nav>
      </div>
      {failure && (
        <p
          role="alert"
          className="mx-auto mt-2 w-fit rounded-full bg-[#fffdf8] px-4 py-2 text-sm font-bold text-danger shadow-[0_4px_12px_rgb(67_47_46/.1)]"
        >
          {failure}
        </p>
      )}
    </header>
  );
}
