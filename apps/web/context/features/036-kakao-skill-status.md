# 카카오 챗봇 스킬: 약속 현황 (036)

## 식별자와 상태

- 스펙 ID: `036-kakao-skill-status`
- 상태: 진행 중 — 서버 구현·단위 검증 완료, 배포 뒤 오픈빌더 「스킬서버로 전송」 확인 대기

## 근거

- 비즈니스 규칙: MEMBER-01-02(링크 만료), STATE-02-02(draft 만료) — 판정은 MEMBER-API-01과 같은 `lookupInviteLink` 재사용
- ERD: 변경 없음
- API: MEMBER-API-01(`docs/specs/api/member.md`)과 같은 공개 범위. 스킬 API 명세는 A-01 미결 — 이 스펙의 「데이터와 인터페이스」가 잠정 계약
- 관련 미결·충돌: A-01(스킬 API 명세), R-01(카카오 로그인은 MVP 밖), R-05(카카오 5초 제한), R-42(이번 잠정 결정)

## 사용자와 문제

카카오톡 채널 챗봇 사용자가 초대 링크를 가지고 있지만 웹을 열지 않고 "이 약속 지금 어떻게 됐지?"를 알고 싶다. 카카오 로그인이 없어서(R-01) 챗봇은 사용자가 어느 약속의 참여자인지 모른다.

## 목표와 범위

- 이번에 구현할 동작: 오픈빌더 스킬 `POST /api/kakao/skill/promise-status`. 발화·블록 파라미터·바로가기 `clientExtra`에서 초대 링크(또는 토큰)를 찾아 약속 상태를 카드(제목·설명·링크 버튼)로 답한다. 비밀 헤더 검사
- 이번에 구현하지 않을 동작: 챗봇 초대 때 링크 발급(사용자 결정 2026-12-16 — 오픈빌더 시나리오로 처리), 후보·참여자·확정 시각 답장(세션 필요), 카카오 로그인·사용자 연결(`appUserId`/`botUserKey`), 최근 약속 목록·내 닉네임

## 선행 작업

없음. 001(`invite-link.ts`)·002(`link-lookup.ts`)·032(`inviteBaseUrl`)를 재사용한다.

## 사용자 흐름

채널 챗봇에서 「약속 현황」 블록 발화 → 오픈빌더가 스킬 서버로 POST(헤더 `x-skill-secret`) → 서버가 링크를 찾아 상태 조회 → 카드 답장.

- 링크가 없으면: 「초대 링크를 보내 주세요」 문장(블록 파라미터로 되묻기를 쓰면 이 경우가 줄어든다)
- 없는 링크 / 만료 링크: 안내 문장
- DB 실패: 200 스킬 응답으로 「잠시 뒤 다시 시도」 문장(원문 오류 미노출)

## 수용 기준

- [x] AC-1 (MEMBER-API-01): 초대 링크가 담긴 요청이면 상태 6가지(unclaimed·draft·collecting·closed·confirmed·cancelled)별 카드와 초대 링크 웹 버튼으로 답한다
- [x] AC-2 (MEMBER-01-02): 없는 링크·만료 링크는 각각 안내 문장으로 답한다
- [x] AC-3 (R-42): 비밀 헤더가 없거나 다르면 401, `KAKAO_SKILL_SECRET`이 비어 있으면 503이고 DB를 조회하지 않는다
- [x] AC-4 (R-42): 답장에 후보·참여자·확정 시각을 담지 않는다
- [x] AC-5 (API_CONVENTIONS): 모든 응답 `Cache-Control: no-store`, JSON이 아닌 본문은 400
- [x] AC-6 (R-05): DB 조회는 `lookupInviteLink` 한 번
- [ ] AC-7: 배포 주소에서 오픈빌더 「스킬서버로 전송」으로 카드 응답 확인

## 데이터와 인터페이스

DB 변경 없음.

| 항목 | 값                                                                                                                       |
| ---- | ------------------------------------------------------------------------------------------------------------------------ |
| 주소 | `POST /api/kakao/skill/promise-status`                                                                                   |
| 헤더 | `x-skill-secret` = 환경 변수 `KAKAO_SKILL_SECRET`. 미리보기는 `x-vercel-protection-bypass`도 함께                        |
| 입력 | 오픈빌더 스킬 요청 본문. `action.params`·`action.clientExtra`의 문자열 값 → `userRequest.utterance` 순서로 링크를 찾는다 |
| 출력 | 스킬 응답 `version: "2.0"`, `simpleText` 또는 `basicCard`(버튼 `webLink` 1개)                                            |
| 오류 | 401 `UNAUTHORIZED`, 503 `SKILL_NOT_CONFIGURED`, 400 `INVALID_REQUEST`. 조회 실패는 200 안내 문장                         |

## 구현 계획

- `lib/kakao/skill-response.ts` — 응답 모양·길이 상한(순수)
- `lib/kakao/skill-request.ts` — 요청에서 토큰 찾기(순수)
- `lib/kakao/skill-secret.ts` — 비밀 헤더 비교(해시 + `timingSafeEqual`)
- `lib/kakao/promise-status-skill.ts` — 상태별 문구(순수)
- `app/api/kakao/skill/promise-status/route.ts` — Route Handler
- `.env.example` — `KAKAO_SKILL_SECRET` 설명

## 검증 계획

Vitest(토큰 찾기 7건, Route 7건 — `lookupInviteLink`·`prisma` 모킹), lint·typecheck·prettier. 배포 뒤 오픈빌더 스킬 테스트(AC-7).

## 미정 사항

- A-01 스킬 API 명세 전체(다른 스킬·로그인 연동)는 팀 결정 대기
- 확정 시각을 챗봇에서 바로 보여 줄지(공개 범위 확대)는 팀 결정 필요 — 지금은 링크로 안내
- 스킬마다 주소를 나누는 방식(R-42)을 다른 스킬에도 쓸지

## 결과

2026-12-16, Node.js 24.21.0, macOS

| 단계      | 명령                                                                              | 결과                        |
| --------- | --------------------------------------------------------------------------------- | --------------------------- |
| 새 테스트 | `npx vitest run lib/kakao app/api/kakao`                                          | 14 passed                   |
| 전체      | `npx vitest run`                                                                  | 90 files, 1845 passed       |
| 정적 검사 | `npx eslint lib/kakao app/api/kakao`, `npm run typecheck`, `npx prettier --check` | 모두 통과                   |
| 빌드      | `npm run build`                                                                   | 미실행(이 PC에 `.env` 없음) |
| AC-7      | 오픈빌더 스킬 테스트                                                              | 미확인(배포 전)             |
