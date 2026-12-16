-- 약속 이름(037). 선택 값이라 NULL을 허용하고, 기존 약속은 NULL로 둔다
-- 길이·문자 규칙(1~20자, 이모지 금지)은 보이는 글자 단위라 닉네임처럼 서버가 검사한다
ALTER TABLE "promises" ADD COLUMN "title" VARCHAR;
