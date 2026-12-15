import Image, { type StaticImageData } from "next/image";
import { CardStackFit } from "@/components/home/card-stack-fit";
import heart from "@/public/home/heart.webp";
import shot1 from "@/public/home/shots/01-join.webp";
import shot2 from "@/public/home/shots/02-created.webp";
import shot3 from "@/public/home/shots/03-time.webp";
import shot4 from "@/public/home/shots/04-pick.webp";
import shot5 from "@/public/home/shots/05-result.webp";
import star from "@/public/home/star.webp";
import tapeBlue from "@/public/home/tape-blue.webp";
import tapeCheck from "@/public/home/tape-check.webp";
import tapeDot from "@/public/home/tape-dot.webp";

// 사용 흐름 01~05: 우표·티켓 모양 카드가 스크롤하면 한 장씩 겹쳐 쌓인다(sticky). 카드마다 기울기가 다르다
// 캡쳐는 휴대폰(390×844) 화면이다. 실제 화면이 바뀌면 public/home/shots/를 새로 찍는다

type Step = {
  no: string;
  code: string;
  script: string;
  title: string;
  desc: string;
  info: [string, string][];
  shot: StaticImageData;
  shotAlt: string;
  memo: string;
};

const STEPS: Step[] = [
  {
    no: "01",
    code: "CHECK-IN",
    script: "check in",
    title: "가입 없이 바로 참여",
    desc: "닉네임과 숫자 4자리 PIN이면 충분해요. 다음에 들어올 때도 같은 닉네임과 PIN으로 이어서 쓸 수 있어요.",
    info: [
      ["필요한 것", "닉네임 + PIN 4자리"],
      ["회원가입", "없음"],
    ],
    shot: shot1,
    shotAlt: "초대 링크로 들어와 닉네임과 PIN을 입력하는 참여 화면",
    memo: "닉네임 + PIN 4자리",
  },
  {
    no: "02",
    code: "SHARE",
    script: "invite",
    title: "링크 하나로 초대",
    desc: "날짜, 시간대, 응답 마감을 정하면 초대 링크가 만들어져요. 단톡방에 그대로 붙여 넣으세요.",
    info: [
      ["정하는 것", "날짜 · 시간대 · 마감"],
      ["보내는 곳", "단톡방"],
    ],
    shot: shot2,
    shotAlt: "약속을 만든 직후 초대 링크와 복사 버튼이 보이는 화면",
    memo: "링크 복사 → 단톡방",
  },
  {
    no: "03",
    code: "TIME",
    script: "pick your time",
    title: "되는 시간만 칠하기",
    desc: "가능한 시간을 손가락으로 쭉 그어 표시해요. 다른 사람이 고른 시간은 색의 진하기로 보여요.",
    info: [
      ["입력", "쭉 그어서 칠하기"],
      ["함께 보기", "모두의 시간"],
    ],
    shot: shot3,
    shotAlt: "내 가능 시간을 칠한 주간 시간표",
    memo: "쭉 그으면 돼요",
  },
  {
    no: "04",
    code: "PICK",
    script: "candidates",
    title: "겹치는 시간은 알아서",
    desc: "모두가 되는 시간을 후보로 모아 드려요. 방장이 하나를 골라 확정하면 돼요.",
    info: [
      ["후보", "모두 되는 시간"],
      ["확정", "방장"],
    ],
    shot: shot4,
    shotAlt: "모두 가능한 후보 시간 목록과 확정 버튼",
    memo: "방장이 골라서 확정",
  },
  {
    no: "05",
    code: "ARRIVAL",
    script: "arrival",
    title: "정해진 약속, 바로 공유",
    desc: "확정된 시간은 참여한 모두에게 바로 보여요. 같은 링크로 결과를 다시 보낼 수 있어요.",
    info: [
      ["공개", "참여자 모두"],
      ["공유", "같은 링크"],
    ],
    shot: shot5,
    shotAlt: "확정된 날짜와 출발·도착 시각, 함께 가는 사람이 적힌 결과 티켓",
    memo: "다 같이 확인",
  },
];

const LOOK = [
  { bg: "#fffdf8", tilt: "-2.2deg", photo: "2.5deg", rot: "14deg", tape: tapeDot, sticker: star },
  { bg: "#e4eef5", tilt: "1.6deg", photo: "-2deg", rot: "-12deg", tape: tapeCheck, sticker: heart },
  { bg: "#fff7dc", tilt: "-1.2deg", photo: "3deg", rot: "10deg", tape: tapeBlue, sticker: star },
  { bg: "#dde9f2", tilt: "2deg", photo: "-2.5deg", rot: "-14deg", tape: tapeDot, sticker: heart },
  { bg: "#fffdf8", tilt: "-1.6deg", photo: "2deg", rot: "12deg", tape: tapeCheck, sticker: star },
];

export function StepCards() {
  return (
    <section
      id="how"
      aria-labelledby="hm-how-title"
      className="mx-auto max-w-[1100px] scroll-mt-4 px-4 pt-10"
    >
      <p className="hm-script m-0 text-center text-[40px] text-[#5f7488]" aria-hidden="true">
        how to board
      </p>
      <h2 id="hm-how-title" className="mt-2 mb-[72px] text-center text-[clamp(26px,3.6vw,38px)]">
        약속이 정해지기까지
      </h2>

      <ol className="m-0 list-none p-0">
        {STEPS.map((s, i) => (
          <StepCard key={s.no} step={s} index={i} />
        ))}
      </ol>
      <CardStackFit />
    </section>
  );
}

function StepCard({ step: s, index: i }: { step: Step; index: number }) {
  const look = LOOK[i];
  return (
    <li
      className="hm-card mx-auto mb-[160px] max-sm:mb-[112px]"
      data-top={78 + i * 14}
      style={{
        top: 78 + i * 14,
        rotate: look.tilt,
        filter: "drop-shadow(0 16px 26px rgb(67 47 46 / .13))",
      }}
    >
      <article
        aria-labelledby={`hm-step-${s.no}`}
        className="hm-tcard hm-tex"
        style={{ background: look.bg }}
      >
        <div className="relative flex flex-wrap rounded-xl border-[1.5px] border-[#8c9dad] outline outline-1 -outline-offset-[7px] outline-[#c9d2dc]">
          {/* 왼쪽 번호 칸 */}
          <div
            aria-hidden="true"
            className="hm-stub box-border flex flex-[0_0_112px] flex-col items-center justify-between gap-6 border-r-2 border-dotted border-[#8c9dad] py-7"
          >
            <span className="hm-mono text-[11px] tracking-[0.24em] text-[#5f7488]">NO.</span>
            <b className="hm-mono text-[46px] leading-none text-[#432f2e] max-sm:text-[34px]">
              {s.no}
            </b>
            <span className="hm-mono hm-stub-code text-xs tracking-[0.3em] text-[#5f7488]">
              {s.code}
            </span>
            <svg viewBox="0 0 60 20" className="w-9">
              <path
                d="M2 8 L24 8 L30 14 L36 8 L58 8 L48 12 L36 12 L30 18 L24 12 L12 12 Z"
                fill="#8c9dad"
              />
            </svg>
          </div>

          <div className="flex min-w-0 flex-[1_1_520px] flex-wrap items-center gap-x-[clamp(40px,6vw,80px)] gap-y-12 px-[clamp(28px,5vw,64px)] py-[clamp(28px,3.6vw,44px)] max-sm:gap-y-7 max-sm:px-[22px] max-sm:pt-5 max-sm:pb-8">
            {/* 설명 */}
            <div className="min-w-0 flex-[1_1_300px]">
              <p
                className="hm-script m-0 text-3xl text-[#5f7488] max-sm:text-2xl"
                aria-hidden="true"
              >
                {s.script}
              </p>
              <h3
                id={`hm-step-${s.no}`}
                className="mt-2.5 mb-6 text-[clamp(28px,3.6vw,40px)] leading-[1.3] tracking-[-0.02em] max-sm:mt-1 max-sm:mb-3 max-sm:text-[25px]"
              >
                <span className="sr-only">{Number(s.no)}단계. </span>
                {s.title}
              </h3>
              <p className="m-0 max-w-[430px] text-[17px] leading-[1.85] text-[#6a5552] max-sm:text-[15px] max-sm:leading-[1.75]">
                {s.desc}
              </p>
              <dl className="mt-10 mb-0 max-sm:mt-6 grid max-w-[430px] grid-cols-2 border-y-[1.5px] border-dashed border-[#8c9dad]">
                {s.info.map(([k, v], j) => (
                  <div
                    key={k}
                    className={
                      j === 0
                        ? "border-r-[1.5px] border-dashed border-[#c9d2dc] py-[18px] pr-4 max-sm:py-3"
                        : "py-[18px] pl-5 max-sm:py-3"
                    }
                  >
                    <dt className="hm-mono text-[11px] tracking-[0.14em] text-[#5f7488]">{k}</dt>
                    <dd className="mt-2 mb-0 ml-0 text-[15px] font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 폴라로이드 안 휴대폰 캡쳐 */}
            <div className="relative mx-auto flex-none" style={{ rotate: look.photo }}>
              <Image
                src={look.tape}
                alt=""
                sizes="120px"
                className="absolute top-[-16px] left-1/2 z-[2] -ml-[60px] h-auto w-[120px] rotate-3"
              />
              <figure className="hm-tex m-0 rounded-[26px] bg-[#fffefb] px-3 pt-3 pb-[54px] max-sm:rounded-[22px] max-sm:px-2.5 max-sm:pt-2.5 max-sm:pb-12 shadow-[0_1px_2px_rgb(67_47_46/.08),0_10px_20px_rgb(67_47_46/.12)]">
                <div className="relative box-border h-[392px] w-[196px] overflow-hidden rounded-[34px] border-8 max-sm:h-[300px] max-sm:w-[150px] max-sm:rounded-[28px] max-sm:border-[6px] border-[#3a2a29] bg-[#f1f5f8]">
                  <Image
                    src={s.shot}
                    alt={s.shotAlt}
                    sizes="180px"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="hm-hand absolute inset-x-0 bottom-3.5 text-center text-[22px] text-[#5f7488] max-sm:bottom-3 max-sm:text-[19px]">
                  {s.memo}
                </figcaption>
              </figure>
              {/* 소인 */}
              <svg
                viewBox="0 0 150 80"
                aria-hidden="true"
                className="absolute top-[46px] left-[-54px] z-[3] w-[150px] opacity-55"
                style={{ rotate: look.rot }}
              >
                <g fill="none" stroke="#5f7488" strokeWidth="2.2">
                  <circle cx="40" cy="40" r="32" />
                  <circle cx="40" cy="40" r="25" strokeWidth="1" />
                  <path d="M78 28 q8 -5 16 0 t16 0 t16 0 t16 0 M78 40 q8 -5 16 0 t16 0 t16 0 t16 0 M78 52 q8 -5 16 0 t16 0 t16 0 t16 0" />
                </g>
                <g fill="#5f7488" fontFamily="var(--f-mono)" fontWeight="700" textAnchor="middle">
                  <text x="40" y="37" fontSize="8">
                    YAKSOK
                  </text>
                  <text x="40" y="50" fontSize="11">
                    STEP {s.no}
                  </text>
                </g>
              </svg>
              <Image
                src={look.sticker}
                alt=""
                sizes="62px"
                className="absolute right-[-28px] bottom-14 h-auto w-[62px]"
                style={{ rotate: look.rot, filter: "drop-shadow(0 4px 5px rgb(67 47 46 / .18))" }}
              />
            </div>
          </div>
          <span
            aria-hidden="true"
            className="hm-mono absolute right-[18px] bottom-3 text-[10px] tracking-[0.24em] text-[#8c9dad]"
          >
            YAKSOK POST
          </span>
        </div>
      </article>
    </li>
  );
}
