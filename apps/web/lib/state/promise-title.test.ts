import { describe, expect, it } from "vitest";
import {
  normalizeTitle,
  PROMISE_TITLE_MAX,
  TITLE_EMOJI_MESSAGE,
  TITLE_LENGTH_MESSAGE,
  TITLE_LINE_MESSAGE,
  titleProblem,
} from "./promise-title";

describe("normalizeTitle", () => {
  it("앞뒤 공백을 지우고 중간 공백은 그대로 둔다", () => {
    expect(normalizeTitle("  캡스톤  3조 회의 ")).toBe("캡스톤  3조 회의");
  });

  it.each([[null], [""], ["   "], ["\n\t"]])("%j → 이름 없음(null)", (value) => {
    expect(normalizeTitle(value)).toBeNull();
  });

  it("조합형 한글은 NFC로 바꾼다", () => {
    expect(normalizeTitle("회의".normalize("NFD"))).toBe("회의");
  });
});

describe("titleProblem", () => {
  it.each([
    ["이름 없음", null],
    ["1자", "밥"],
    ["20자", "가".repeat(PROMISE_TITLE_MAX)],
    ["기호·숫자·영문", "[3조] Study #2 (중간)"],
  ])("%s는 통과", (_n, title) => {
    expect(titleProblem(title)).toBeNull();
  });

  it.each([
    ["21자", "가".repeat(PROMISE_TITLE_MAX + 1), TITLE_LENGTH_MESSAGE],
    ["이모지", "송년회 🎉", TITLE_EMOJI_MESSAGE],
    ["줄바꿈", "송년회\n2차", TITLE_LINE_MESSAGE],
    ["탭", "송년회\t2차", TITLE_LINE_MESSAGE],
    ["유니코드 줄 구분자", "송년회 2차", TITLE_LINE_MESSAGE],
  ])("%s → 위반 문구", (_n, title, message) => {
    expect(titleProblem(title)).toBe(message);
  });

  it("글자 수는 코드 단위가 아니라 보이는 글자로 센다", () => {
    // 결합 문자(e + ◌̣̂)가 붙어도 한 글자다
    expect(titleProblem("ệ".normalize("NFD").repeat(PROMISE_TITLE_MAX))).toBeNull();
  });
});
