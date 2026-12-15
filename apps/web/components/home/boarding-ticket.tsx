"use client";

import { useCreatePromise } from "@/components/create-promise/use-create-promise";

// 「약속 만들러 가기」 크림 탑승권. 누르면 새 약속 링크를 만들어 이동한다
// 서비스 소개(/about)에서 쓴다. hero: 첫 화면 봉투 안(봉투 폭 cqw에 맞춰 크기가 바뀐다) / final: 마지막 섹션(고정 크기)
export function BoardingTicket({ variant }: { variant: "hero" | "final" }) {
  const { create, pending, failure } = useCreatePromise();
  const hero = variant === "hero";

  return (
    <div className="hm-tk-wrap relative">
      <div
        style={{
          filter: hero
            ? "drop-shadow(0 6px 10px rgb(67 47 46 / .22))"
            : "drop-shadow(0 16px 24px rgb(67 47 46 / .22))",
        }}
      >
        <button
          type="button"
          onClick={create}
          disabled={pending}
          aria-busy={pending}
          aria-label="약속 만들러 가기"
          className={`hm-tk hm-tex ${hero ? "hm-tk-h" : "hm-tk-f"} flex w-full cursor-pointer overflow-hidden border-0 bg-[#fffaf0] p-0 text-left text-[#432f2e] disabled:cursor-wait`}
          style={{
            minHeight: hero ? "var(--tkh)" : 170,
            borderRadius: hero ? "max(6px, 1cqw)" : 12,
          }}
        >
          <span className="flex min-w-0 flex-1 flex-col">
            <i
              aria-hidden="true"
              className="hm-stripe block"
              style={{ height: hero ? "max(5px, .9cqw)" : 9 }}
            />
            <span
              className="hm-tk-body flex flex-1 flex-col justify-center"
              style={
                hero
                  ? { padding: "max(8px, 1.4cqw) max(12px, 2.4cqw)", gap: "max(3px, .5cqw)" }
                  : { padding: "32px clamp(22px, 5vw, 40px)", gap: 12 }
              }
            >
              <span
                className="hm-tk-meta hm-mono tracking-[0.2em] text-[#7d8a97]"
                style={{ fontSize: hero ? "max(9px, 1.2cqw)" : 12 }}
              >
                BOARDING PASS · 약속행
              </span>
              <span
                className="hm-tk-title hm-title font-bold tracking-[-0.01em]"
                style={{ fontSize: hero ? "max(18px, 3.5cqw)" : "clamp(24px, 4.4vw, 40px)" }}
              >
                약속 만들러 가기
              </span>
              <span
                className="hm-tk-meta hm-mono tracking-[0.08em] text-[#7d8a97]"
                style={{ fontSize: hero ? "max(9px, 1.05cqw)" : 12 }}
              >
                FROM 단톡방 → TO 우리 약속
              </span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="hm-tk-stub flex flex-none flex-col items-center justify-center border-l-2 border-dashed border-[#d6bf86] bg-[#feefb8]"
            style={{ width: "var(--sw)", gap: hero ? "max(3px, .5cqw)" : 8 }}
          >
            <span
              className="hm-mono tracking-[0.2em] text-[#8a7550]"
              style={{ fontSize: hero ? "max(9px, 1.05cqw)" : 12 }}
            >
              CLICK
            </span>
            <b
              className="rounded-full bg-[#432f2e] whitespace-nowrap text-[#feefb8]"
              style={
                hero
                  ? { padding: "max(4px, .6cqw) max(9px, 1.4cqw)", fontSize: "max(12px, 1.6cqw)" }
                  : { padding: "8px 16px", fontSize: 16 }
              }
            >
              {pending ? "가는 중…" : "바로가기 →"}
            </b>
            <i
              className="hm-barcode block"
              style={
                hero
                  ? { width: "max(40px, 7cqw)", height: "max(14px, 2.4cqw)" }
                  : { width: 70, height: 30 }
              }
            />
          </span>
        </button>
      </div>
      {failure && (
        <p
          role="alert"
          className="absolute inset-x-0 top-full mt-3 text-center text-sm font-bold text-danger"
        >
          {failure}
        </p>
      )}
    </div>
  );
}
