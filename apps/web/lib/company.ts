// 푸터에 보이는 회사 정보. 카카오 비즈니스 심사에 등록한 사업자 정보와 글자까지 같아야 한다
// 값은 사업자등록증 기준이다. 바꿀 때는 이 파일만 고친다
export const COMPANY = {
  serviceName: "약속행",
  name: "비토브",
  representative: "배진호",
  address: "서울특별시 도봉구 도봉로180길 6-83, 1동 302호(도봉동, 삼환도봉아파트)",
  businessNumber: "245-57-00572",
  // 문의 메일. 비워 두면 푸터와 GNB의 「문의하기」가 보이지 않는다
  email: "yaksokhang@gmail.com",
} as const;

// 개인정보 처리방침·이용약관 시행일. 문서를 고쳐 다시 공개할 때 함께 바꾼다
export const LEGAL_EFFECTIVE_DATE = "2026년 12월 16일";
