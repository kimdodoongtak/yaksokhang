import { Courier_Prime, Gowun_Batang, Nanum_Pen_Script, Pinyon_Script } from "next/font/google";
import { HeroEnvelope } from "@/components/home/hero-envelope";
import { HomeHeader } from "@/components/home/home-header";
import { LastCall } from "@/components/home/last-call";
import { SiteFooter } from "@/components/home/site-footer";
import { StepCards } from "@/components/home/step-cards";
import "./home.css";

// 약속행 홈: 여행 편지 콘셉트. 봉투(첫 화면) → 사용 흐름 01~05 → 마지막 탑승권 → 푸터
// 홈 글꼴은 이 페이지에서만 읽는다(빌드 때 받아 우리 사이트에서 보낸다). 한글 글꼴은 글자 묶음별로 나눠 받아 미리 읽지 않는다
const batang = Gowun_Batang({
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-hm-batang",
});
const pen = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-hm-pen",
});
const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hm-pinyon",
});
const courier = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hm-courier",
});

export default function Home() {
  return (
    <div
      className={`hm-root hm-tex ${batang.variable} ${pen.variable} ${pinyon.variable} ${courier.variable}`}
    >
      <HomeHeader />
      <main>
        <HeroEnvelope />
        <StepCards />
        <LastCall />
      </main>
      <SiteFooter tone="warm" />
    </div>
  );
}
