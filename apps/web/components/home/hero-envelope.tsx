"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { BoardingTicket } from "@/components/home/boarding-ticket";
import doily from "@/public/home/doily.webp";
import gingham from "@/public/home/gingham.webp";
import heart from "@/public/home/heart.webp";
import paperclip from "@/public/home/paperclip.webp";
import seal from "@/public/home/seal.webp";
import stamp from "@/public/home/stamp.webp";

// 첫 화면: 기울어진 가로 봉투. 스크롤을 내리는 만큼 뚜껑이 열리고 → 편지가 올라오고 → 탑승권이 편지 위로 나온다
// 저절로 열리지 않는다. 맨 위로 올리면 다시 닫힌다. 탑승권이 다 나온 뒤에도 한동안 화면이 멈춰 있어 누를 여유가 있다
// 진행값은 CSS 변수(--flap·--lift·--tk)로 넣고 움직임은 app/about/travel.css가 그린다

// 스크롤 진행값 p(0~1) 구간: 뚜껑 0.03~0.25 → 편지 0.25~0.48 → 탑승권 0.48~0.72, 나머지는 누를 여유
function seg(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const PAPER = "url(/home/paper.webp)";

export function HeroEnvelope() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let cur: number | null = null;

    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = Math.min(window.innerHeight, 900);
      const total = Math.max(1, r.height - vh);
      const target = Math.min(1, Math.max(0, -r.top / total));
      // 휠 한 칸씩 튀는 값을 바로 쓰지 않고 매 프레임 조금씩 따라가 부드럽게 움직인다(움직임 줄이기면 바로)
      if (cur === null || reduce.matches) cur = target;
      else cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      else raf = requestAnimationFrame(tick);
      const flap = seg(cur, 0.03, 0.25);
      const tk = seg(cur, 0.48, 0.72);
      el.style.setProperty("--flap", flap.toFixed(4));
      el.style.setProperty("--lift", seg(cur, 0.25, 0.48).toFixed(4));
      el.style.setProperty("--tk", tk.toFixed(4));
      el.dataset.fz = flap > 0.5 ? "back" : "front";
      el.dataset.tk = tk < 0.02 ? "off" : "on";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      data-tk="off"
      aria-labelledby="hm-hero-title"
      className="relative -mt-[68px] h-[2800px]"
    >
      <div className="hm-hero-view sticky top-0 grid place-items-center overflow-hidden bg-[#f4efe7]">
        <div className="hm-stage">
          <div className="hm-spacer" />
          <div className="hm-env">
            {/* 봉투 뒤에 깔린 것: 레이스, 깅엄 천, 영수증 */}
            <Image
              src={doily}
              alt=""
              sizes="25vw"
              className="hm-prop"
              style={{ zIndex: 0, left: "-9cqw", top: "6cqw", width: "25cqw", rotate: "8deg" }}
            />
            <Image
              src={gingham}
              alt=""
              sizes="34vw"
              className="hm-prop"
              style={{ zIndex: 0, left: "-4cqw", top: "31cqw", width: "34cqw", rotate: "-2deg" }}
            />
            <div
              aria-hidden="true"
              className="hm-tex hm-prop hm-mono box-border bg-[#fbf8f0] text-[#5f7488]"
              style={{
                zIndex: 0,
                right: "-8cqw",
                top: "7cqw",
                width: "19cqw",
                height: "30cqw",
                rotate: "6deg",
                padding: "2.4cqw 2cqw",
              }}
            >
              <p
                className="m-0 tracking-[0.14em]"
                style={{ margin: "0 0 1.4cqw", paddingLeft: "6cqw", fontSize: "max(9px, 1.5cqw)" }}
              >
                RECORD
              </p>
              <i
                className="block border-b border-[#c9d2dc]"
                style={{ marginLeft: "6cqw", height: "1.6cqw" }}
              />
              <i
                className="block border-b border-[#c9d2dc]"
                style={{ marginLeft: "6cqw", height: "2.4cqw" }}
              />
              <i className="hm-barcode block" style={{ margin: "6cqw 0 0 6cqw", height: "4cqw" }} />
            </div>

            {/* 봉투 안쪽 */}
            <div
              className="hm-pp absolute inset-0 z-[1] bg-[#a9c1d6]"
              style={{ borderRadius: "1cqw" }}
            />

            {/* 뚜껑 (앞: 봉투 종이 / 뒤: 안쪽 면) + 밀랍 도장 */}
            <div
              className="hm-flapw absolute top-0 left-0 h-[55%] w-full"
              style={{ filter: "drop-shadow(0 3px 4px rgb(60 80 110 / .18))" }}
            >
              <div
                className="hm-face hm-pp"
                style={{
                  backgroundColor: "#bcd3e5",
                  backgroundImage: `${PAPER}, linear-gradient(180deg, #c4dae8, #b2cbdf)`,
                }}
              />
              <div
                className="hm-face hm-pp"
                style={{ transform: "rotateX(180deg)", backgroundColor: "#d3e3ee" }}
              />
              <Image
                src={seal}
                alt=""
                sizes="14vw"
                priority
                className="hm-seal-front absolute h-auto"
                style={{
                  left: "50%",
                  bottom: "-6.6cqw",
                  width: "13.5cqw",
                  marginLeft: "-6.75cqw",
                  backfaceVisibility: "hidden",
                  filter: "drop-shadow(0 3px 3px rgb(40 60 100 / .3))",
                }}
              />
              {/* 밀랍 뒷면: 뚜껑이 반 넘게 열리면 앞면 대신 보인다(travel.css의 data-fz). 같은 모양의 납작한 밀랍에 종이 결이 눌린 자국 */}
              <div
                aria-hidden="true"
                className="hm-seal-back absolute"
                style={{
                  left: "50%",
                  bottom: "-6.6cqw",
                  width: "13.5cqw",
                  marginLeft: "-6.75cqw",
                  aspectRatio: `${seal.width} / ${seal.height}`,
                  transform: "rotateX(180deg)",
                  backgroundColor: "#86aae2",
                  backgroundImage: `${PAPER}, radial-gradient(circle, #93b5e8 58%, #779fdc 72%, #86aae2)`,
                  backgroundSize: "45% auto, 100% 100%",
                  backgroundBlendMode: "multiply, normal",
                  maskImage: `url(${seal.src})`,
                  maskSize: "100% 100%",
                  WebkitMaskImage: `url(${seal.src})`,
                  WebkitMaskSize: "100% 100%",
                }}
              />
            </div>

            {/* 편지: 줄 노트 + 클립 */}
            <div
              className="hm-letter hm-tex absolute z-[3] box-border bg-[#fbf8f0]"
              style={{
                left: "7cqw",
                width: "86cqw",
                top: "3cqw",
                height: "44cqw",
                padding: "11cqw 6cqw 0 8cqw",
                borderRadius: ".4cqw",
                backgroundImage:
                  "repeating-linear-gradient(transparent 0 calc(4.6cqw - 1px), #d5dde6 calc(4.6cqw - 1px) 4.6cqw)",
                backgroundPosition: "0 9.6cqw",
                boxShadow: "0 2px 10px rgb(67 47 46 / .12)",
              }}
            >
              <h1
                id="hm-hero-title"
                className="m-0 leading-[1.1] tracking-[-0.02em]"
                style={{ fontSize: "max(20px, 4.2cqw)" }}
              >
                우리, 언제 만날까요?
              </h1>
              <p
                className="hm-hand m-0 leading-[1.05] text-[#5f7488]"
                style={{
                  margin: ".8cqw 0 0 .6cqw",
                  fontSize: "max(20px, 4.4cqw)",
                  rotate: "-2deg",
                }}
              >
                각자 되는 시간을 모아 봐요.
              </p>
              <Image
                src={paperclip}
                alt=""
                sizes="4vw"
                className="absolute h-auto"
                style={{
                  left: "-1.6cqw",
                  top: "9cqw",
                  width: "3.6cqw",
                  filter: "drop-shadow(1px 2px 2px rgb(0 0 0 / .2))",
                }}
              />
            </div>

            {/* 탑승권: 편지 위로 올라와 바로 누를 수 있다 */}
            <div className="hm-tkw">
              <BoardingTicket variant="hero" />
            </div>

            {/* 봉투 앞주머니: 양옆 + 아래 덮개 */}
            <div
              className="absolute inset-0 z-[4]"
              style={{ filter: "drop-shadow(0 12px 18px rgb(67 47 46 / .14))" }}
            >
              <div
                className="hm-pp absolute inset-0"
                style={{
                  borderRadius: "1cqw",
                  clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
                  backgroundColor: "#b6cde0",
                  backgroundImage: `${PAPER}, linear-gradient(90deg, #aec7dc, #c4dae8 50%, #aec7dc)`,
                }}
              />
              <div
                className="absolute inset-0"
                style={{ filter: "drop-shadow(0 -2px 3px rgb(60 80 110 / .16))" }}
              >
                <div
                  className="hm-pp absolute inset-0"
                  style={{
                    borderRadius: "0 0 1cqw 1cqw",
                    clipPath: "polygon(0 100%, 50% 45%, 100% 100%)",
                    backgroundColor: "#c9dceb",
                    backgroundImage: `${PAPER}, linear-gradient(0deg, #c4dae8, #d3e4ef)`,
                  }}
                />
              </div>
              <p
                aria-hidden="true"
                className="hm-mono absolute m-0 border-[1.5px] border-[#5f7488] tracking-[0.2em] text-[#5f7488] outline outline-1 outline-offset-2 outline-[#5f7488]"
                style={{
                  left: "4cqw",
                  bottom: "3.4cqw",
                  padding: ".5cqw 1.6cqw",
                  fontSize: "max(9px, 1.4cqw)",
                  rotate: "-4deg",
                }}
              >
                PAR AVION
              </p>
              <div
                className="absolute"
                style={{ right: "6cqw", bottom: "7cqw", width: "30cqw", rotate: "-4deg" }}
              >
                <p
                  className="hm-hand m-0 border-b border-[#8c9dad] text-[#432f2e]"
                  style={{ padding: "0 0 .6cqw 1cqw", fontSize: "max(16px, 3.2cqw)" }}
                >
                  <span className="hm-script text-[#5f7488]">To.</span> 함께 만날 우리에게
                </p>
                <i
                  className="block border-b border-[#8c9dad]"
                  style={{ marginLeft: "4cqw", height: "2.6cqw" }}
                />
              </div>
              <Image
                src={stamp}
                alt=""
                sizes="8vw"
                className="absolute h-auto"
                style={{
                  right: "5cqw",
                  top: "9cqw",
                  width: "8cqw",
                  rotate: "6deg",
                  filter: "drop-shadow(0 2px 3px rgb(0 0 0 / .18))",
                }}
              />
            </div>

            <Image
              src={heart}
              alt=""
              sizes="7vw"
              className="hm-prop"
              style={{ zIndex: 6, right: "-3cqw", bottom: "-3cqw", width: "7cqw", rotate: "14deg" }}
            />
          </div>
        </div>
        <a
          href="#how"
          className="absolute bottom-0 left-1/2 grid -translate-x-1/2 justify-items-center gap-0.5 px-3.5 pt-2 pb-1 text-sm text-[#5f7488] no-underline hover:text-[#432f2e]"
        >
          <span aria-hidden="true" className="text-xl">
            ↓
          </span>
          이용 방법 보기
        </a>
      </div>
    </section>
  );
}
