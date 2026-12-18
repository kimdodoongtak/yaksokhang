-- 약속행: 약속 이름. 모집 시작(STATE-API-02) 때 방장이 정한다 (R-43)
-- draft와 이 칸 이전에 만든 약속은 NULL로 둔다. 화면은 NULL이면 날짜 범위로 대신 보여 준다
ALTER TABLE "promises" ADD COLUMN "title" VARCHAR;

-- 앞뒤 공백을 지운 1~30자. 서버 검증(lib/state/promise-title.ts)과 같은 기준
ALTER TABLE promises ADD CONSTRAINT ck_promise_title
  CHECK (title IS NULL OR (title = btrim(title) AND char_length(title) BETWEEN 1 AND 30));
