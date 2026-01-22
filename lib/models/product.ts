// 상품 등급
export type Grade = "special" | "high" | "medium" | "low";

// 상품 카테고리
export type ProductCategory = "vegetable" | "fruit" | "seafood" | "livestock" | "other";

// 등급별 가격 정보
export interface GradePrice {
  grade: Grade;
  price: number;
  previousPrice: number;
  changePercent: number;
  volume: number;
}

// 상품 정보
export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  unit: string;
  grades: GradePrice[];
  totalVolume: number;
  tradeDate: string;
}

// 시장 요약 데이터
export interface SummaryData {
  averagePrice: number;
  averagePriceChange: number;
  totalVolume: number;
  totalVolumeChange: number;
  totalAmount: number;
  totalAmountChange: number;
  totalItems: number;
  totalItemsChange: number;
}

// 날짜별 가격 히스토리 (차트용)
export interface PriceHistory {
  date: string;
  special: number;
  high: number;
  medium: number;
  low: number;
  averagePrice: number;
  volume: number;
}

// 가격 비교 지표
export interface PriceComparison {
  currentPrice: number;
  previousDayPrice: number;
  previousDayChange: number;
  weekAgoPrice: number;
  weekAgoChange: number;
  yearAgoPrice: number;
  yearAgoChange: number;
}

// 등급 레이블 매핑
export const GRADE_LABELS: Record<Grade, string> = {
  special: "특",
  high: "상",
  medium: "중",
  low: "하",
};

// 카테고리 레이블 매핑
export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  vegetable: "채소류",
  fruit: "과일류",
  seafood: "수산물",
  livestock: "축산물",
  other: "기타",
};

// 확장된 등급별 가격 정보 (비교 데이터 포함)
export interface GradePriceExtended extends GradePrice {
  weekAgoPrice: number;
  weekAgoChange: number;
  yearAgoPrice: number;
  yearAgoChange: number;
  // 거래량 비교
  previousVolume: number;
  volumeChange: number;
  weekAgoVolume: number;
  weekAgoVolumeChange: number;
  yearAgoVolume: number;
  yearAgoVolumeChange: number;
}

// 랭킹 아이템
export interface RankingItem {
  rank: number;
  productId: string;
  name: string;
  category: ProductCategory;
  value: number;       // 거래량 또는 변동률
  subValue?: number;   // 부가 정보 (가격 등)
}

// 랭킹 타입
export type RankingType = "volume-top" | "volume-bottom" | "price-up" | "price-down";

// 카테고리별 집계 데이터
export interface CategorySummary {
  category: ProductCategory;
  name: string;
  averagePrice: number;
  totalVolume: number;
  productCount: number;
  // 전일 대비
  previousDayPrice: number;
  previousDayChange: number;
  // 7일전 대비
  weekAgoPrice: number;
  weekAgoChange: number;
  // 전년 동일 대비
  yearAgoPrice: number;
  yearAgoChange: number;
}

// 카테고리별 가격 추이 (차트용)
export interface CategoryPriceHistory {
  date: string;
  vegetable: number;
  fruit: number;
  seafood: number;
  livestock: number;
}

// 카테고리 상세 페이지 요약 데이터
export interface CategoryDetailSummary {
  category: ProductCategory;
  name: string;
  averagePrice: number;
  averagePriceChange: number;
  totalVolume: number;
  totalVolumeChange: number;
  productCount: number;
  totalAmount: number;
  totalAmountChange: number;
}
