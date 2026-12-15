"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { callApi } from "@/components/create-promise/api";
import { RATE_LIMITED_MESSAGE } from "@/lib/limit/notice";

// 새 약속 만들기: MEMBER-API-09로 링크만 발급하고 /p/{token}으로 이동한다
// 홈 「새 약속 만들기」 버튼과 서비스 소개의 머리 메뉴·탑승권 두 장이 같이 쓴다
export function useCreatePromise() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function create() {
    if (pending) return;
    setPending(true);
    setFailure(null);
    const result = await callApi<{ inviteToken: string }>("/api/v1/links", { method: "POST" });
    if (result.ok && typeof result.data?.inviteToken === "string") {
      // 이동이 끝날 때까지 버튼은 비활성 상태로 둔다
      router.push(`/p/${encodeURIComponent(result.data.inviteToken)}`);
      return;
    }
    setPending(false);
    // 429 RATE_LIMITED(1분 10회, 035)는 따로 안내한다. 그 밖의 실패는 다시 시도
    setFailure(
      !result.ok && result.code === "RATE_LIMITED"
        ? RATE_LIMITED_MESSAGE
        : "잠시 후 다시 시도해 주세요",
    );
  }

  return { create, pending, failure };
}
