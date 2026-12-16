// 카카오 i 오픈빌더 스킬 응답(version 2.0) 중 지금 쓰는 모양만 둔다. DB·환경 변수를 읽지 않는 순수 함수다
// 길이 상한은 오픈빌더 응답 가이드 기준: simpleText 1000자, basicCard 제목 50자·설명 230자, 버튼 3개·라벨 14자

export type SkillButton = { action: "webLink"; label: string; webLinkUrl: string };

export type SkillOutput =
  | { simpleText: { text: string } }
  | { basicCard: { title: string; description: string; buttons?: SkillButton[] } };

export type SkillResponse = {
  version: "2.0";
  template: { outputs: SkillOutput[] };
};

const SIMPLE_TEXT_MAX = 1000;
const CARD_TITLE_MAX = 50;
const CARD_DESCRIPTION_MAX = 230;
const BUTTON_LABEL_MAX = 14;
const BUTTONS_MAX = 3;

function clip(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}

export function simpleText(text: string): SkillOutput {
  return { simpleText: { text: clip(text, SIMPLE_TEXT_MAX) } };
}

export function webLinkButton(label: string, webLinkUrl: string): SkillButton {
  return { action: "webLink", label: clip(label, BUTTON_LABEL_MAX), webLinkUrl };
}

export function basicCard(
  title: string,
  description: string,
  buttons: SkillButton[] = [],
): SkillOutput {
  const card: { title: string; description: string; buttons?: SkillButton[] } = {
    title: clip(title, CARD_TITLE_MAX),
    description: clip(description, CARD_DESCRIPTION_MAX),
  };
  if (buttons.length > 0) card.buttons = buttons.slice(0, BUTTONS_MAX);
  return { basicCard: card };
}

export function skillResponse(...outputs: SkillOutput[]): SkillResponse {
  return { version: "2.0", template: { outputs } };
}
