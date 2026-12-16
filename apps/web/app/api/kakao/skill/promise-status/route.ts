import { buildInviteUrl } from "@/lib/member/invite-link";
import { lookupInviteLink } from "@/lib/member/link-lookup";
import { noStore } from "@/lib/no-store";
import { promiseStatusSkillResponse } from "@/lib/kakao/promise-status-skill";
import { inviteTokenFromSkillRequest } from "@/lib/kakao/skill-request";
import { simpleText, skillResponse } from "@/lib/kakao/skill-response";
import { checkSkillSecret } from "@/lib/kakao/skill-secret";
import { inviteBaseUrl } from "@/lib/public-url";

// 카카오 i 오픈빌더 스킬 「약속 현황」. 초대 링크를 받으면 MEMBER-API-01과 같은 판정으로 상태를 알려 준다
// 로그인 없이 링크만으로 알 수 있는 정보만 답한다. 브라우저 요청이 아니므로 Origin 대신 비밀 헤더를 검사한다
// 카카오는 5초 안에 응답해야 하므로 조회 한 번(lookupInviteLink)만 한다
export async function POST(request: Request) {
  return noStore(await handle(request));
}

async function handle(request: Request): Promise<Response> {
  const secret = checkSkillSecret(request, process.env.KAKAO_SKILL_SECRET);
  if (secret === "not_configured") {
    console.error("카카오 스킬 비밀값(KAKAO_SKILL_SECRET)이 설정되지 않았습니다.");
    return Response.json({ error: "SKILL_NOT_CONFIGURED" }, { status: 503 });
  }
  if (secret === "mismatch") return Response.json({ error: "UNAUTHORIZED" }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const inviteToken = inviteTokenFromSkillRequest(body);
  if (!inviteToken) return Response.json(promiseStatusSkillResponse(null, null));

  try {
    const result = await lookupInviteLink(inviteToken);
    const baseUrl = inviteBaseUrl(process.env, null);
    const inviteUrl = baseUrl ? buildInviteUrl(baseUrl, inviteToken) : null;
    return Response.json(promiseStatusSkillResponse(result, inviteUrl));
  } catch (error) {
    // 연결 문자열이 섞일 수 있는 원문 메시지 대신 오류 종류만 남긴다
    const code = (error as { code?: unknown } | null)?.code;
    console.error(
      "카카오 스킬 약속 현황 조회 실패",
      error instanceof Error ? error.name : "unknown",
      code ?? "",
    );
    // 챗봇 사용자에게는 오류 대신 안내 문장을 보여 주도록 200 스킬 응답으로 답한다
    return Response.json(
      skillResponse(simpleText("잠시 문제가 생겼어요. 조금 뒤에 다시 시도해 주세요.")),
    );
  }
}
