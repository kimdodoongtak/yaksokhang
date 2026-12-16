import { EMOJI, graphemeLength } from "@/lib/member/nickname";

// 약속 이름 검증 (037, DECISION_CONFLICTS R-43). 선택 값이며 없으면 null이다
// 문자 규칙은 닉네임과 같고(trim → NFC, 이모지 금지, 보이는 글자 단위로 셈) 길이만 다르다
export const PROMISE_TITLE_MAX = 20;

export const TITLE_LENGTH_MESSAGE = `약속 이름은 ${PROMISE_TITLE_MAX}자 이하여야 합니다.`;
export const TITLE_EMOJI_MESSAGE = "약속 이름에는 이모지를 쓸 수 없습니다.";
export const TITLE_LINE_MESSAGE = "약속 이름은 한 줄로 입력해야 합니다.";

// 줄바꿈·탭 같은 제어 문자와 유니코드 줄·문단 구분자
const CONTROL = /[\p{Cc}\p{Zl}\p{Zp}]/u;

// 저장값으로 바꾼다. 빈 문자열과 공백만 있는 값은 이름 없음(null)이다
export function normalizeTitle(input: string | null): string | null {
  return input?.trim().normalize("NFC") || null;
}

// normalizeTitle을 거친 값의 규칙 위반 문구. 문제가 없으면 null
export function titleProblem(title: string | null): string | null {
  if (title === null) return null;
  if (CONTROL.test(title)) return TITLE_LINE_MESSAGE;
  if (EMOJI.test(title)) return TITLE_EMOJI_MESSAGE;
  if (graphemeLength(title) > PROMISE_TITLE_MAX) return TITLE_LENGTH_MESSAGE;
  return null;
}
