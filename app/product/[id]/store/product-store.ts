import { create } from "zustand";
import type { Product, PriceHistory, GradePriceExtended, Grade } from "@/lib/models";
import { getProductById, generatePriceHistory } from "@/lib/data";

// 상세 페이지 상태 인터페이스
interface ProductDetailState {
  // 데이터
  product: Product | null;
  priceHistory: PriceHistory[];
  isLoading: boolean;

  // 날짜 선택
  selectedDate: string;
  availableDates: string[];

  // 선택된 날짜의 등급별 가격 (확장)
  selectedDateGrades: GradePriceExtended[];

  // 액션
  loadProduct: (id: string) => void;
  setSelectedDate: (date: string) => void;
  reset: () => void;
}

// 초기 상태
const initialState = {
  product: null,
  priceHistory: [] as PriceHistory[],
  isLoading: false,
  selectedDate: "",
  availableDates: [] as string[],
  selectedDateGrades: [] as GradePriceExtended[],
};

// 등급별 가격 키 매핑
const GRADE_KEYS: Record<Grade, keyof Pick<PriceHistory, "special" | "high" | "medium" | "low">> = {
  special: "special",
  high: "high",
  medium: "medium",
  low: "low",
};

// 등급별 거래량 비율
const GRADE_VOLUME_RATIO: Record<Grade, number> = {
  special: 0.25,
  high: 0.35,
  medium: 0.28,
  low: 0.12,
};

// 등급별 확장 가격 정보 계산
function calculateExtendedGrades(
  dateIndex: number,
  priceHistory: PriceHistory[],
  product: Product
): GradePriceExtended[] {
  const currentHistory = priceHistory[dateIndex];
  const grades: Grade[] = ["special", "high", "medium", "low"];

  return grades.map((grade) => {
    const key = GRADE_KEYS[grade];
    const ratio = GRADE_VOLUME_RATIO[grade];
    const currentPrice = currentHistory[key];
    const currentVolume = Math.round(currentHistory.volume * ratio);

    // 전일 가격/거래량
    const prevIndex = dateIndex - 1;
    const previousPrice = prevIndex >= 0 ? priceHistory[prevIndex][key] : currentPrice;
    const previousVolume = prevIndex >= 0 ? Math.round(priceHistory[prevIndex].volume * ratio) : currentVolume;
    const changePercent = previousPrice > 0 ? ((currentPrice - previousPrice) / previousPrice) * 100 : 0;
    const volumeChange = previousVolume > 0 ? ((currentVolume - previousVolume) / previousVolume) * 100 : 0;

    // 7일 전 가격/거래량
    const weekIndex = dateIndex - 7;
    const weekAgoPrice = weekIndex >= 0 ? priceHistory[weekIndex][key] : currentPrice;
    const weekAgoVolume = weekIndex >= 0 ? Math.round(priceHistory[weekIndex].volume * ratio) : currentVolume;
    const weekAgoChange = weekAgoPrice > 0 ? ((currentPrice - weekAgoPrice) / weekAgoPrice) * 100 : 0;
    const weekAgoVolumeChange = weekAgoVolume > 0 ? ((currentVolume - weekAgoVolume) / weekAgoVolume) * 100 : 0;

    // 전년 동월 가격/거래량 (샘플 데이터이므로 시뮬레이션)
    const yearAgoPrice = Math.round(currentPrice * (0.85 + Math.random() * 0.3));
    const yearAgoVolume = Math.round(currentVolume * (0.8 + Math.random() * 0.4));
    const yearAgoChange = yearAgoPrice > 0 ? ((currentPrice - yearAgoPrice) / yearAgoPrice) * 100 : 0;
    const yearAgoVolumeChange = yearAgoVolume > 0 ? ((currentVolume - yearAgoVolume) / yearAgoVolume) * 100 : 0;

    return {
      grade,
      price: currentPrice,
      previousPrice,
      changePercent,
      volume: currentVolume,
      weekAgoPrice,
      weekAgoChange,
      yearAgoPrice,
      yearAgoChange,
      previousVolume,
      volumeChange,
      weekAgoVolume,
      weekAgoVolumeChange,
      yearAgoVolume,
      yearAgoVolumeChange,
    };
  });
}

// 상세 페이지 스토어
export const useProductDetailStore = create<ProductDetailState>((set, get) => ({
  ...initialState,

  loadProduct: (id: string) => {
    set({ isLoading: true });

    const product = getProductById(id);
    if (!product) {
      set({ ...initialState, isLoading: false });
      return;
    }

    const priceHistory = generatePriceHistory(product);
    const availableDates = priceHistory.map(h => h.date);
    const selectedDate = product.tradeDate;
    const dateIndex = priceHistory.findIndex(h => h.date === selectedDate);
    const selectedDateGrades = calculateExtendedGrades(dateIndex, priceHistory, product);

    set({
      product,
      priceHistory,
      isLoading: false,
      selectedDate,
      availableDates,
      selectedDateGrades,
    });
  },

  setSelectedDate: (date: string) => {
    const { priceHistory, product } = get();
    if (!product) return;

    const dateIndex = priceHistory.findIndex(h => h.date === date);
    if (dateIndex === -1) return;

    const selectedDateGrades = calculateExtendedGrades(dateIndex, priceHistory, product);

    set({ selectedDate: date, selectedDateGrades });
  },

  reset: () => set(initialState),
}));
