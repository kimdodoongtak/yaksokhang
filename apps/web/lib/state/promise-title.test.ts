import { describe, expect, it } from "vitest";
import {
  PROMISE_TITLE_MAX,
  normalizePromiseTitle,
  parsePromiseTitleField,
  validatePromiseTitle,
} from "./promise-title";

describe("normalizePromiseTitle", () => {
  it("앞뒤 공백을 지우고 줄바꿈·탭을 포함한 연속 공백을 하나로 줄인다", () => {
    expect(normalizePromiseTitle("  기말\n\t 스터디  ")).toBe("기말 스터디");
  });
  it("전각 공백도 공백으로 본다", () => {
    expect(normalizePromiseTitle("　동아리 회의　")).toBe("동아리 회의");
  });
});

describe("parsePromiseTitleField (400 형식)", () => {
  it.each([undefined, null, 3, {}, ["a"]])("%o → null", (value) => {
    expect(parsePromiseTitleField(value)).toBeNull();
  });
  it("문자열은 정리해서 돌려준다 (빈 문자열 판정은 validate가 한다)", () => {
    expect(parsePromiseTitleField("   ")).toBe("");
  });
});

describe("validatePromiseTitle (422 규칙)", () => {
  it("빈 이름은 위반", () => {
    expect(validatePromiseTitle("")).toEqual({
      field: "title",
      message: "약속 이름을 입력해 주세요.",
    });
  });
  it("30자는 통과, 31자는 위반", () => {
    expect(validatePromiseTitle("가".repeat(PROMISE_TITLE_MAX))).toBeNull();
    expect(validatePromiseTitle("가".repeat(PROMISE_TITLE_MAX + 1))?.field).toBe("title");
  });
  it("길이는 글자 기준이다 (이모지 하나 = 1자, DB char_length와 같음)", () => {
    expect(validatePromiseTitle("🍕".repeat(PROMISE_TITLE_MAX))).toBeNull();
  });
});
