// 약속 이름 (R-43). 모집 시작(STATE-API-02) 때 받는다. 화면 검증과 서버 검증이 같은 함수를 쓴다
// 길이는 글자(코드 포인트) 기준이다 — DB CHECK의 char_length와 같다

export const PROMISE_TITLE_MAX = 30;

export type TitleViolation = { field: "title"; message: string };

// 앞뒤 공백을 지우고, 줄바꿈·탭을 포함한 연속 공백을 공백 하나로 줄인다
export function normalizePromiseTitle(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

// 400 INVALID_REQUEST 대상: 값이 없거나 문자열이 아니면 null
export function parsePromiseTitleField(value: unknown): string | null {
  return typeof value === "string" ? normalizePromiseTitle(value) : null;
}

// 422 VALIDATION_FAILED 대상. title은 normalizePromiseTitle을 거친 값이다
export function validatePromiseTitle(title: string): TitleViolation | null {
  const length = Array.from(title).length;
  if (length === 0) return { field: "title", message: "약속 이름을 입력해 주세요." };
  if (length > PROMISE_TITLE_MAX) {
    return {
      field: "title",
      message: `약속 이름은 ${PROMISE_TITLE_MAX}자 이하로 입력해 주세요.`,
    };
  }
  return null;
}
