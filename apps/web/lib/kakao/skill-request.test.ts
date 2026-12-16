import { describe, expect, it } from "vitest";
import { findInviteToken, inviteTokenFromSkillRequest } from "./skill-request";

const TOKEN = "k3Zq8vTb1mRak3Zq8vTb1m";

describe("findInviteToken", () => {
  it("초대 링크 안의 토큰을 찾는다", () => {
    expect(findInviteToken([`이거 봐줘 https://yaksok.example/p/${TOKEN} ㄱㄱ`])).toBe(TOKEN);
  });

  it("토큰만 보낸 경우도 찾는다", () => {
    expect(findInviteToken([`  ${TOKEN} `])).toBe(TOKEN);
  });

  it("22자보다 긴 경로 조각은 토큰으로 보지 않는다", () => {
    expect(findInviteToken([`https://yaksok.example/p/${TOKEN}x`])).toBeNull();
  });

  it("링크도 토큰도 없으면 null", () => {
    expect(findInviteToken(["약속 현황 알려줘"])).toBeNull();
  });
});

describe("inviteTokenFromSkillRequest", () => {
  it("블록 파라미터의 링크를 발화보다 먼저 본다", () => {
    const other = "AAAAAAAAAAAAAAAAAAAAAA";
    const body = {
      userRequest: { utterance: `https://yaksok.example/p/${other}` },
      action: { params: { inviteLink: `https://yaksok.example/p/${TOKEN}` } },
    };
    expect(inviteTokenFromSkillRequest(body)).toBe(TOKEN);
  });

  it("바로가기 버튼의 clientExtra에 담긴 토큰도 찾는다", () => {
    expect(inviteTokenFromSkillRequest({ action: { clientExtra: { inviteToken: TOKEN } } })).toBe(
      TOKEN,
    );
  });

  it("모양이 이상한 본문에도 예외 없이 null", () => {
    expect(inviteTokenFromSkillRequest(null)).toBeNull();
    expect(inviteTokenFromSkillRequest({ userRequest: "x", action: [] })).toBeNull();
  });
});
