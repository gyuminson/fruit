export type PurchaseLink = {
  label: string
  url: string
}

export type Product = {
  slug: string
  name: string
  description: string
  image: string
  highlight: string
  price: string
  weight: string
  origin: string
  stockStatus: string
  shippingInfo: string
  tastingNotes: string[]
  benefits: string[]
  nutrition: {
    label: string
    value: string
  }[]
  purchaseLinks: PurchaseLink[]
}

export const products: Product[] = [
  {
    slug: "premium-apple",
    name: "프리미엄 사과",
    description: "청정 지역에서 재배한 아삭하고 달콤한 사과",
    image: "/fresh-red-apples.png",
    highlight: "청송 고랭지에서 아침 이슬을 머금고 자란 최상급 부사 사과입니다.",
    price: "₩38,000 / 3kg 박스",
    weight: "3kg (18~20과)",
    origin: "경북 청송",
    stockStatus: "하루 50박스 한정 수확",
    shippingInfo: "평일 오후 2시 이전 주문 시 당일 선별·출고",
    tastingNotes: [
      "잘 익은 꿀사과의 농밀한 단맛",
      "한 입 베어 물면 퍼지는 산뜻한 산미",
      "아삭한 식감과 풍부한 과즙"
    ],
    benefits: [
      "비타민 C와 식이섬유가 풍부해 면역력에 도움",
      "천연 펙틴 성분으로 장 건강 서포트",
      "저온 저장으로 연중 안정적인 품질 유지"
    ],
    nutrition: [
      { label: "칼로리", value: "52kcal / 100g" },
      { label: "당도", value: "12~13 Brix" },
      { label: "비타민 C", value: "6mg / 100g" }
    ],
    purchaseLinks: [
      {
        label: "네이버 쇼핑",
        url: "https://search.shopping.naver.com/search/all?query=%ED%94%84%EB%A6%AC%EB%AF%B8%EC%97%84%20%EC%82%AC%EA%B3%BC"
      },
      {
        label: "쿠팡",
        url: "https://www.coupang.com/np/search?q=%ED%94%84%EB%A6%AC%EB%AF%B8%EC%97%84%20%EC%82%AC%EA%B3%BC"
      }
    ]
  },
  {
    slug: "organic-strawberry",
    name: "유기농 딸기",
    description: "무농약으로 재배한 향긋하고 신선한 딸기",
    image: "/organic-fresh-strawberries.jpg",
    highlight: "토양 살충제 없이 키운 새벽 수확 유기농 설향 품종입니다.",
    price: "₩29,500 / 1kg 패키지",
    weight: "500g × 2팩",
    origin: "전남 담양",
    stockStatus: "새벽 수확 당일 배송",
    shippingInfo: "얼음팩을 동봉해 산지 직송 택배",
    tastingNotes: [
      "한 번에 느껴지는 진한 향",
      "부드럽게 녹는 과육",
      "끝까지 남는 상큼한 뒷맛"
    ],
    benefits: [
      "유기농 인증으로 안심하고 섭취",
      "비타민 C가 풍부해 피부 미용에 도움",
      "자연 숙성으로 깊은 풍미"
    ],
    nutrition: [
      { label: "칼로리", value: "32kcal / 100g" },
      { label: "당도", value: "10~12 Brix" },
      { label: "비타민 C", value: "59mg / 100g" }
    ],
    purchaseLinks: [
      {
        label: "마켓컬리",
        url: "https://www.kurly.com/search?sword=%EC%9C%A0%EA%B8%B0%EB%86%8D%20%EB%94%B0%EA%B8%B0"
      },
      {
        label: "SSG",
        url: "https://www.ssg.com/search.ssg?target=all&query=%EC%9C%A0%EA%B8%B0%EB%86%8D%20%EB%94%B0%EA%B8%B0"
      }
    ]
  },
  {
    slug: "tropical-mango",
    name: "열대 망고",
    description: "달콤하고 부드러운 프리미엄 열대 망고",
    image: "/ripe-tropical-mangoes.jpg",
    highlight: "페루에서 항공 직송되는 애플망고급 프리미엄 라인입니다.",
    price: "₩42,000 / 4과 세트",
    weight: "개당 350~400g",
    origin: "페루 피우라",
    stockStatus: "주 2회 항공 입고",
    shippingInfo: "항공입고 후 바로 수령지로 콜드체인 배송",
    tastingNotes: [
      "폭발적인 열대 과일 향",
      "버터처럼 부드러운 식감",
      "꿀과 같은 고농축 단맛"
    ],
    benefits: [
      "베타카로틴과 항산화 성분 풍부",
      "자연 숙성으로 진한 풍미 유지",
      "미리 숙성된 상태로 받아 바로 섭취 가능"
    ],
    nutrition: [
      { label: "칼로리", value: "60kcal / 100g" },
      { label: "당도", value: "14~16 Brix" },
      { label: "비타민 A", value: "54µg / 100g" }
    ],
    purchaseLinks: [
      {
        label: "롯데온",
        url: "https://www.lotteon.com/search/search/search.ecn?render=search&platform=pc&q=%EC%97%B4%EB%8C%80%20%EB%A7%9D%EA%B3%A0"
      },
      {
        label: "쿠팡",
        url: "https://www.coupang.com/np/search?q=%EC%97%B4%EB%8C%80%20%EB%A7%9D%EA%B3%A0"
      }
    ]
  },
  {
    slug: "seasonal-grape",
    name: "제철 포도",
    description: "알이 굵고 당도 높은 신선한 포도",
    image: "/fresh-purple-grapes-cluster.jpg",
    highlight: "충북 영동에서 재배한 거봉 품종을 산지 바로 공급합니다.",
    price: "₩24,000 / 2kg 박스",
    weight: "500g 송이 × 4",
    origin: "충북 영동",
    stockStatus: "주문 다음 날 수확",
    shippingInfo: "냉장 보냉 포장으로 안전하게 배송",
    tastingNotes: [
      "입안을 채우는 진한 향",
      "껍질째 먹어도 되는 부드러움",
      "적당한 산미가 밸런스를 잡아줌"
    ],
    benefits: [
      "폴리페놀과 레스베라트롤이 풍부",
      "씨가 거의 없어 아이들도 먹기 좋음",
      "저농약 재배 인증"
    ],
    nutrition: [
      { label: "칼로리", value: "69kcal / 100g" },
      { label: "당도", value: "16~18 Brix" },
      { label: "칼륨", value: "191mg / 100g" }
    ],
    purchaseLinks: [
      {
        label: "네이버 쇼핑",
        url: "https://search.shopping.naver.com/search/all?query=%EC%A0%9C%EC%B2%A0%20%ED%8F%AC%EB%8F%84"
      },
      {
        label: "쿠팡",
        url: "https://www.coupang.com/np/search?q=%EA%B1%B0%EB%B4%89%20%ED%8F%AC%EB%8F%84"
      }
    ]
  },
  {
    slug: "gold-kiwi",
    name: "골드 키위",
    description: "비타민이 풍부한 달콤한 골드키위",
    image: "/golden-kiwi-fruit-sliced.jpg",
    highlight: "뉴질랜드 제스프리 선골드로 균일한 당도와 식감을 자랑합니다.",
    price: "₩21,500 / 1.2kg 패키지",
    weight: "110g × 11과 내외",
    origin: "뉴질랜드 베이오브플렌티",
    stockStatus: "항온창고에서 상시 비축",
    shippingInfo: "전용 완충재 포장으로 bruise 최소화",
    tastingNotes: [
      "꿀처럼 달콤한 첫맛",
      "부드러운 과육과 미세한 씨앗 감촉",
      "은은한 열대 과일 향"
    ],
    benefits: [
      "비타민 C 1일 권장량 2배",
      "소화를 돕는 액티니딘 효소 함유",
      "저칼로리 간식으로 부담 없음"
    ],
    nutrition: [
      { label: "칼로리", value: "60kcal / 100g" },
      { label: "비타민 C", value: "161mg / 100g" },
      { label: "식이섬유", value: "3g / 100g" }
    ],
    purchaseLinks: [
      {
        label: "마켓컬리",
        url: "https://www.kurly.com/search?sword=%EA%B3%A8%EB%93%9C%20%ED%82%A4%EC%9C%84"
      },
      {
        label: "쿠팡",
        url: "https://www.coupang.com/np/search?q=%EA%B3%A8%EB%93%9C%20%ED%82%A4%EC%9C%84"
      }
    ]
  },
  {
    slug: "fresh-watermelon",
    name: "수박",
    description: "시원하고 달콤한 여름 수박",
    image: "/fresh-red-watermelon-sliced.jpg",
    highlight: "무안 들녘에서 자란 당도 선별 수박만 골라 보내드립니다.",
    price: "₩22,900 / 6kg 통수박",
    weight: "6~7kg (중대형)",
    origin: "전남 무안",
    stockStatus: "레이저 당도 선별 후 바로 출하",
    shippingInfo: "외상 방지 전용 박스와 에어캡으로 안전 배송",
    tastingNotes: [
      "입안 가득 번지는 시원한 과즙",
      "설탕을 뿌린 듯한 달콤함",
      "꿀수박 특유의 바삭한 식감"
    ],
    benefits: [
      "수분 함량 90% 이상으로 수분 보충에 탁월",
      "라이코펜이 풍부해 항산화 효과 기대",
      "저칼로리로 여름철 간식으로 제격"
    ],
    nutrition: [
      { label: "칼로리", value: "30kcal / 100g" },
      { label: "당도", value: "11~12 Brix" },
      { label: "수분 함량", value: "92%" }
    ],
    purchaseLinks: [
      {
        label: "네이버 쇼핑",
        url: "https://search.shopping.naver.com/search/all?query=%EC%88%98%EB%B0%95"
      },
      {
        label: "이마트몰",
        url: "https://emart.ssg.com/search.ssg?target=all&query=%EC%88%98%EB%B0%95"
      }
    ]
  }
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}


