"use client";

import { Button } from "@/components/common/ui";
import { useCreatePromise } from "@/components/create-promise/use-create-promise";

// 홈의 「새 약속 만들기」 버튼: 링크만 발급하고 /p/{token}으로 이동한다(동작은 useCreatePromise)
export function CreatePromiseButton() {
  const { create, pending, failure } = useCreatePromise();

  return (
    <>
      <Button onClick={create} disabled={pending} aria-busy={pending}>
        {pending ? "만드는 중…" : "새 약속 만들기"}
      </Button>
      {failure && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {failure}
        </p>
      )}
    </>
  );
}
