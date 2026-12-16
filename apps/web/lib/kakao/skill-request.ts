// 카카오 i 오픈빌더 스킬 요청 본문에서 필요한 값만 안전하게 꺼낸다. 순수 함수다
// 요청 모양: { intent, userRequest: { utterance, user, ... }, bot, action: { params, clientExtra, ... } }

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

// 사용자가 보낸 말(발화). 없으면 빈 문자열
export function skillUtterance(body: unknown): string {
  const utterance = asRecord(asRecord(body)?.userRequest)?.utterance;
  return typeof utterance === "string" ? utterance : "";
}

// 블록 파라미터(action.params)와 바로가기 버튼의 숨은 값(action.clientExtra)의 문자열 값들
export function skillActionStrings(body: unknown): string[] {
  const action = asRecord(asRecord(body)?.action);
  const values: string[] = [];
  for (const source of [asRecord(action?.params), asRecord(action?.clientExtra)]) {
    if (!source) continue;
    for (const value of Object.values(source)) {
      if (typeof value === "string") values.push(value);
    }
  }
  return values;
}

// 초대 링크(…/p/<토큰>) 또는 토큰만 보낸 경우 모두 찾는다. 토큰 형식은 invite-link.ts의 22자 base64url
const LINK_TOKEN = /\/p\/([A-Za-z0-9_-]{22})(?![A-Za-z0-9_-])/;
const BARE_TOKEN = /^[A-Za-z0-9_-]{22}$/;

export function findInviteToken(texts: string[]): string | null {
  for (const text of texts) {
    const fromLink = LINK_TOKEN.exec(text);
    if (fromLink) return fromLink[1];
    const trimmed = text.trim();
    if (BARE_TOKEN.test(trimmed)) return trimmed;
  }
  return null;
}

// 블록 파라미터를 먼저 보고, 없으면 발화에서 찾는다
export function inviteTokenFromSkillRequest(body: unknown): string | null {
  return findInviteToken([...skillActionStrings(body), skillUtterance(body)]);
}
