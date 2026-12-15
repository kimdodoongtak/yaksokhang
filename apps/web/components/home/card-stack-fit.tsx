"use client";

import { useEffect } from "react";

// 사용 흐름 카드(sticky)가 화면보다 길면(휴대폰) 위쪽에 붙은 채 아래 캡쳐가 화면 밖에 남는다
// 카드마다 높이를 재서, 카드 아래 끝까지 다 보인 뒤에 멈추도록 top을 위로 당긴다(겹쳐 쌓이는 효과는 그대로)
const GAP = 16;

export function CardStackFit() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>("#how .hm-card")];
    const fit = () => {
      for (const card of cards) {
        const base = Number(card.dataset.top ?? 0);
        // 노트북은 카드 구역을 zoom으로 줄인다. top·높이는 카드 안 단위라 화면 기준 값을 그 배율로 나눈다
        // (멈추는 위치도 화면에서 원래 자리에 오게 — 머리 메뉴 아래)
        const zoom = (card as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
        const vh = window.innerHeight / zoom;
        card.style.top = `${Math.min(base / zoom, vh - card.offsetHeight - GAP / zoom)}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    for (const card of cards) ro.observe(card);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return null;
}
