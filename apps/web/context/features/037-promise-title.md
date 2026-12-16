# 약속 이름 (037)

## 식별자와 상태

- 스펙 ID: `037-promise-title`
- 상태: 검토 중 — 구현·로컬 검증 완료, 본인 개발 DB(Neon) 적용 확인 대기
- 문서 작성만으로 구현이나 검증을 완료 처리하지 않는다.

## 근거

- 비즈니스 규칙: 약속 이름을 직접 정한 규칙은 없다. MEMBER-01-04 「생각할 점」(새 링크와 이전 링크를 구별할 약속 제목), STATE-01-02·STATE-04-01(모집 중 설정 변경), STATE-09-02(재조율), MEMBER-08-01(비참여자 조회 — 모집 시작 뒤 범위는 본문이 비어 있고 MEMBER-API-01이 채운다), MEMBER-05-01(닉네임 길이·이모지, 문자 규칙의 참고)
- ERD: DATABASE.md 3.2절(`promises`)
- API: STATE-API-01·02·03·06 (`docs/specs/api/state.md`), MEMBER-API-01 「공개 범위 — 등록해야 보인다」(`docs/specs/api/member.md`)
- 관련 미결·충돌: R-15(약속 이름 제외, 팀 안건) → 이번 결정 R-43

## 사용자와 문제

약속을 여러 개 하는 사람은 화면에 날짜와 정원만 있어 어떤 모임의 약속인지 알기 어렵다. 방장이 이름을 붙이면 참여자도 화면 맨 위에서 바로 알아볼 수 있다.

## 목표와 범위

- 이번에 구현할 동작:
  - `promises.title` 컬럼 추가(NULL 허용)
  - 모집 시작(STATE-API-02)·모집 중 설정 변경(STATE-API-03)·재조율(STATE-API-06)에서 이름을 받는다
  - 약속 조회(STATE-API-01)와 02·03 응답의 `settings.title`에 이름을 담는다
  - 방장 설정 화면과 설정 변경·다시 열기 화면에 입력란, 약속 화면(시간 입력·후보·결과) 맨 위에 이름 표시
- 이번에 구현하지 않을 동작: 카카오 스킬 답장에 이름 넣기(036 담당), 카카오 로그인, 등록 전 화면과 링크 조회(MEMBER-API-01)에 이름 공개, 마감·확정 상태에서 다시 열지 않고 이름만 바꾸기

## 선행 작업

005(`start-settings.ts`), 014(`promise-view.ts`), 020·021(`settings-patch.ts`·`settings-change.ts`), 027(`settings-form.ts`·설정 폼). 구현을 막는 미결 규칙은 없다(아래 「미정 사항」의 세 가지는 결정됨).

## 사용자 흐름

1. 방장이 「새 약속 만들기」에서 약속 이름을 적거나 비워 둔 채 모집을 시작한다
2. 방장과 참여자가 약속 화면을 열면 맨 위에 이름이 보인다. 이름이 없으면 지금 화면 그대로다
3. 방장이 모집 중에는 「설정 변경」, 마감·확정 뒤에는 「다시 열기」의 「설정도 바꾸기」에서 이름을 바꾸거나 지운다. 다른 참여자 화면은 다음 상태 조회(5초)에서 바뀐다
4. 규칙에 어긋난 이름은 입력란 아래에 이유가 나오고 저장되지 않는다

## 수용 기준

- [x] AC-1 (R-43): 이름 없이 모집을 시작할 수 있다. 보내지 않음·`null`·빈 문자열·공백만은 모두 NULL로 저장한다
- [x] AC-2 (R-43): 앞뒤 공백을 지우고 NFC로 바꾼 1~20자만 저장한다. 21자 이상·이모지·줄바꿈 등 제어 문자는 422 `VALIDATION_FAILED`(`details.field: "title"`)이고 아무것도 저장하지 않는다. 문자열도 `null`도 아니면 400
- [x] AC-3 (STATE-04-01, R-43): 모집 중 방장이 이름만 바꾸거나 지울 수 있고 제출·슬롯·버전·세션은 그대로다. 마감·확정 상태에서는 409
- [x] AC-4 (STATE-09-02, R-43): 재조율 때 이름을 함께 바꿀 수 있고, 보내지 않으면 유지한다
- [x] AC-5 (STATE-API-01): 조회 응답 `settings.title`이 이름 또는 `null`이다
- [x] AC-6 (MEMBER-API-01 공개 범위): 링크 조회 응답에는 이름이 없다
- [x] AC-7: 이름이 있으면 시간 입력·후보·결과 화면 맨 위에 보이고, 없으면 기존 화면과 같다
- [x] AC-8: 마이그레이션이 기존 행을 바꾸지 않는다(기존 약속은 NULL)

## 데이터와 인터페이스

- DB: `promises.title VARCHAR NULL`. 길이·문자 규칙은 닉네임처럼 서버 코드가 검사한다(보이는 글자 단위라 SQL `char_length`와 다르다)
- 요청: STATE-API-02·03·06에 `title?: string | null`. 02는 생략이 이름 없음, 03·06은 생략이 유지·`null`이 지우기
- 응답: STATE-API-01·02·03의 `settings.title: string | null`
- 배포 순서: 새 코드가 `title`을 읽으므로 **마이그레이션을 먼저 적용**한다. 예전 코드는 이 컬럼을 몰라도 그대로 동작한다

## 구현 계획

1. `lib/state/promise-title.ts` — 정리·검증 순수 함수. 글자 수와 이모지 기준은 `lib/member/nickname.ts`를 함께 쓴다
2. `start-settings.ts`·`settings-patch.ts`·`settings-change.ts`·`start-collecting.ts` — 요청과 저장
3. `promise-detail.ts`·`promise-view.ts`·Route Handler — 응답
4. `setup-form.tsx`·`settings-panel.tsx`·`promise-room.tsx` — 화면
5. 마이그레이션 `20261216154111_promise_title` — 컬럼 추가만

## 검증 계획

- AC-1~5: Vitest(`promise-title`·`start-settings`·`settings-patch`·`update-settings`·`reopen-promise`·`start-collecting`·`promise-detail`·`promise-view`·`settings-form`)와 라우트 테스트
- AC-6: 링크 조회 코드를 바꾸지 않았는지 diff로 확인
- AC-7·AC-8: 개발 DB에 마이그레이션을 적용한 뒤 브라우저로 확인
- 전체 test·lint·typecheck·prettier·build

## 미정 사항

- 결정(사용자, 2026-12-16): ① 이름은 선택 ② 1~20자, 문자 규칙은 닉네임과 같고 이모지 금지 ③ 모집 중과 다시 열 때만 변경
- 닉네임과 같은 이모지 판정을 쓰므로 국기 이모지는 걸러지지 않고 `©`·`®`·`™`는 거절된다(MEMBER-05-02 ❗미결과 함께 정리)
- 팀 확인 필요: 등록 전 이름 공개. USER_STORIES 「참여 전 정보 공개」는 「등록 전에는 약속 이름·진행 상태만 공개」라고 적었지만, 더 나중에 정한 MEMBER-API-01은 모든 상태에서 비참여자 비공개로 채우고 이름 컬럼이 필요 없다고 적었다. 문서 우선순위(API 명세 > PRD)에 따라 숨긴다. 공개로 바꾸면 링크 조회 응답과 참여 등록 화면을 함께 고친다

## 결과

AC-1~8 충족(2026-12-17, Node.js 24.20.0, Windows).

- 단위·라우트(AC-1~5): `npm run test` 91 files, 1891 passed. lint·typecheck·build 통과
- 마이그레이션(AC-8): 일회용 로컬 PostgreSQL에 이전 4개를 적용하고 약속을 만든 뒤 새 마이그레이션 적용 — 기존 약속은 `title` NULL, 스키마와 차이 없음
- 브라우저(AC-2·3·4·6·7): 같은 로컬 DB와 운영 빌드, Chromium 375px·1280px. 규칙 위반 안내, 시간 입력·마감·확정 화면의 이름, 변경이 참여자 화면에 반영, 마감 뒤 이름만 변경 409, 다시 열며 삭제, 등록 전 화면과 링크 조회에 이름 없음, 이름 없이 시작
- 미확인: 본인 개발 DB(Neon) 적용, 통합 테스트(`npm run test:e2e`, `.env.e2e` 없음), 실기기
