import Image from "next/image";
import { BoardingTicket } from "@/components/home/boarding-ticket";
import clip from "@/public/home/clip.webp";
import label from "@/public/home/label.webp";
import star from "@/public/home/star.webp";

// 마지막 섹션: 버터색 판 위에 바인더 클립으로 집은 「약속 만들러 가기」 탑승권
export function LastCall() {
  return (
    <section
      id="go"
      aria-labelledby="hm-go-title"
      className="relative mx-4 mt-10 mb-20 rounded-[40px] bg-[#feefb8] px-5 pt-[88px] pb-[104px] min-[1132px]:mx-auto min-[1132px]:max-w-[1100px]"
    >
      <div aria-hidden="true" className="hm-hide-m absolute top-10 left-9 w-[170px] -rotate-8">
        {/* 그림자는 천 그림에만 준다. 감싼 상자에 주면 크롬에서 위 글씨가 그려지지 않는다 */}
        <Image
          src={label}
          alt=""
          sizes="170px"
          className="block h-auto w-full"
          style={{ filter: "drop-shadow(0 4px 6px rgb(67 47 46 / .14))" }}
        />
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-0.5 text-[#5f7488]">
          <span className="hm-mono text-[9px] tracking-[0.26em]">YAKSOK LINE</span>
          <span className="hm-script text-[26px] leading-none text-[#432f2e]">bon voyage</span>
          <span className="hm-mono text-[9px] tracking-[0.2em]">SINCE 2026</span>
        </div>
      </div>
      <Image
        src={star}
        alt=""
        sizes="64px"
        className="absolute top-9 right-10 h-auto w-16 rotate-[14deg]"
        style={{ filter: "drop-shadow(0 4px 5px rgb(67 47 46 / .18))" }}
      />
      <p className="hm-script m-0 text-center text-[40px] text-[#5f7488]" aria-hidden="true">
        last call
      </p>
      <h2 id="hm-go-title" className="mt-2 mb-16 text-center text-[clamp(26px,3.6vw,38px)]">
        이제 출발해 볼까요?
      </h2>
      <div className="relative mx-auto max-w-[640px] -rotate-[1.5deg]">
        <Image
          src={clip}
          alt=""
          sizes="84px"
          className="absolute top-[-46px] left-1/2 z-[3] -ml-[42px] h-auto w-[84px]"
          style={{ filter: "drop-shadow(0 3px 4px rgb(0 0 0 / .2))" }}
        />
        <BoardingTicket variant="final" />
      </div>
      <p className="mt-[34px] mb-0 text-center text-[15px] text-[#6a5552]">
        초대받았다면 전달받은 링크를 열어 참여해 주세요.
      </p>
    </section>
  );
}
