import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));
const lookupInviteLink = vi.hoisted(() => vi.fn());
vi.mock("@/lib/member/link-lookup", () => ({ lookupInviteLink }));

import { POST } from "./route";

const TOKEN = "k3Zq8vTb1mRak3Zq8vTb1m";
const SECRET = "test-skill-secret";

function call(body: unknown, secret: string | null = SECRET) {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (secret !== null) headers["x-skill-secret"] = secret;
  return POST(
    new Request("http://localhost:3000/api/kakao/skill/promise-status", {
      method: "POST",
      headers,
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

function skillBody(utterance: string) {
  return { userRequest: { utterance, user: { id: "bot-user-key" } }, action: { params: {} } };
}

function okResult(promiseStatus: string) {
  return {
    kind: "ok",
    body: {
      inviteToken: TOKEN,
      promiseStatus,
      promiseId: "11111111-1111-4111-8111-111111111111",
      nextAction: "view_result",
      pollAfterMs: null,
      draftExpired: false,
    },
  };
}

describe("POST /api/kakao/skill/promise-status", () => {
  beforeEach(() => {
    lookupInviteLink.mockReset();
    vi.stubEnv("KAKAO_SKILL_SECRET", SECRET);
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "https://yaksok.example");
    vi.stubEnv("VERCEL_ENV", "");
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("비밀 헤더가 없거나 다르면 401이고 DB를 조회하지 않는다", async () => {
    expect((await call(skillBody(TOKEN), null)).status).toBe(401);
    expect((await call(skillBody(TOKEN), "wrong")).status).toBe(401);
    expect(lookupInviteLink).not.toHaveBeenCalled();
  });

  it("비밀값 환경 변수가 비어 있으면 아무 요청도 받지 않는다(503)", async () => {
    vi.stubEnv("KAKAO_SKILL_SECRET", "");
    const res = await call(skillBody(TOKEN), "");
    expect(res.status).toBe(503);
    expect(lookupInviteLink).not.toHaveBeenCalled();
  });

  it("JSON이 아닌 본문은 400", async () => {
    expect((await call("not json")).status).toBe(400);
  });

  it("링크가 없으면 링크를 보내 달라고 답한다", async () => {
    const res = await call(skillBody("약속 현황"));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const json = await res.json();
    expect(json.version).toBe("2.0");
    expect(json.template.outputs[0].simpleText.text).toContain("초대 링크");
    expect(lookupInviteLink).not.toHaveBeenCalled();
  });

  it("확정된 약속이면 카드와 링크 버튼으로 답하고 확정 시각은 담지 않는다", async () => {
    lookupInviteLink.mockResolvedValueOnce(okResult("confirmed"));
    const res = await call(skillBody(`https://yaksok.example/p/${TOKEN}`));
    expect(res.status).toBe(200);
    expect(lookupInviteLink).toHaveBeenCalledWith(TOKEN);
    const card = (await res.json()).template.outputs[0].basicCard;
    expect(card.title).toBe("약속 시간이 확정됐어요!");
    expect(card.buttons).toEqual([
      {
        action: "webLink",
        label: "확정 시간 보기",
        webLinkUrl: `https://yaksok.example/p/${TOKEN}`,
      },
    ]);
  });

  it("없는 링크·만료된 링크는 안내 문장으로 답한다", async () => {
    lookupInviteLink.mockResolvedValueOnce({ kind: "not_found" });
    const notFound = await (await call(skillBody(TOKEN))).json();
    expect(notFound.template.outputs[0].simpleText.text).toContain("찾지 못했어요");

    lookupInviteLink.mockResolvedValueOnce({ kind: "expired" });
    const expired = await (await call(skillBody(TOKEN))).json();
    expect(expired.template.outputs[0].simpleText.text).toContain("기간이 지나");
  });

  it("조회가 실패해도 200 스킬 응답으로 안내하고 원문 오류를 내보내지 않는다", async () => {
    lookupInviteLink.mockRejectedValueOnce(new Error("postgresql://secret@host"));
    const res = await call(skillBody(TOKEN));
    expect(res.status).toBe(200);
    const text = JSON.stringify(await res.json());
    expect(text).toContain("다시 시도");
    expect(text).not.toContain("postgresql");
  });
});
