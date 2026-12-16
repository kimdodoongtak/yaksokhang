import type { LinkLookupResult } from "@/lib/member/link-lookup";
import type { PromiseStatusView } from "@/lib/member/link-status";
import {
  basicCard,
  simpleText,
  skillResponse,
  webLinkButton,
  type SkillResponse,
} from "./skill-response";

// 「약속 현황」 스킬의 답장. 로그인 없이 초대 링크만으로 알 수 있는 정보(MEMBER-API-01과 같은 범위)만 담는다
// 후보·참여자·확정 시각은 세션이 있어야 보이므로 여기서 내보내지 않고 링크로 안내한다

export const ASK_FOR_LINK_TEXT =
  "약속 현황을 알려드릴게요! 확인하고 싶은 약속의 초대 링크를 보내 주세요.";

const STATUS_CARD: Record<
  PromiseStatusView,
  { title: string; description: string; button: string }
> = {
  unclaimed: {
    title: "아직 방장이 없는 약속이에요",
    description: "링크를 연 사람이 방장으로 등록하면 약속 만들기가 시작돼요.",
    button: "방장으로 시작하기",
  },
  draft: {
    title: "방장이 약속을 설정하고 있어요",
    description: "날짜와 시간 범위를 정하는 중이에요. 조금만 기다려 주세요.",
    button: "링크 열기",
  },
  collecting: {
    title: "가능한 시간을 모으고 있어요",
    description: "아직 시간을 안 넣었다면 링크에서 가능한 시간을 골라 주세요.",
    button: "시간 입력하러 가기",
  },
  closed: {
    title: "투표가 마감됐어요",
    description: "방장이 후보 중에서 약속 시간을 확정하기를 기다리는 중이에요.",
    button: "후보 보러 가기",
  },
  confirmed: {
    title: "약속 시간이 확정됐어요!",
    description: "확정된 시간은 링크에서 확인할 수 있어요.",
    button: "확정 시간 보기",
  },
  cancelled: {
    title: "취소된 약속이에요",
    description: "방장이 이 약속을 취소했어요.",
    button: "링크 열기",
  },
};

// inviteUrl이 없으면(기준 주소 미설정) 버튼 없이 카드만 보낸다
export function promiseStatusSkillResponse(
  result: LinkLookupResult | null,
  inviteUrl: string | null,
): SkillResponse {
  if (result === null) return skillResponse(simpleText(ASK_FOR_LINK_TEXT));
  if (result.kind === "not_found") {
    return skillResponse(
      simpleText("이 링크로 된 약속을 찾지 못했어요. 링크를 다시 확인해 주세요."),
    );
  }
  if (result.kind === "expired") {
    return skillResponse(simpleText("기간이 지나 더 이상 열 수 없는 약속 링크예요."));
  }

  const card = STATUS_CARD[result.body.promiseStatus];
  const buttons = inviteUrl ? [webLinkButton(card.button, inviteUrl)] : [];
  return skillResponse(basicCard(card.title, card.description, buttons));
}
