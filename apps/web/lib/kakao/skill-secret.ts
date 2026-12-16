import { createHash, timingSafeEqual } from "node:crypto";

// 오픈빌더 스킬 설정의 「헤더값 입력」에 넣는 비밀 헤더. 값은 환경 변수 KAKAO_SKILL_SECRET과 같아야 한다
export const SKILL_SECRET_HEADER = "x-skill-secret";

export type SkillSecretCheck = "ok" | "not_configured" | "mismatch";

// 비교 시간이 값에 따라 달라지지 않게 길이를 맞춘 해시끼리 비교한다
function sameSecret(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

// 환경 변수가 비어 있으면 누구의 요청도 받지 않는다(설정 실수로 열린 채 배포되지 않게)
export function checkSkillSecret(
  request: Request,
  configured: string | undefined,
): SkillSecretCheck {
  const expected = configured?.trim();
  if (!expected) return "not_configured";
  const received = request.headers.get(SKILL_SECRET_HEADER);
  if (received === null || !sameSecret(received, expected)) return "mismatch";
  return "ok";
}
