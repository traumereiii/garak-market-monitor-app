import { create } from "zustand";
import type { ProductCategory } from "@/lib/models";

// 날짜 범위 타입
export type DateRange = "today" | "week" | "month";

// 메인 페이지 상태 인터페이스
interface MarketState {
  // 필터 상태
  selectedCategory: ProductCategory | "all";
  searchQuery: string;
  dateRange: DateRange;

  // 액션
  setSelectedCategory: (category: ProductCategory | "all") => void;
  setSearchQuery: (query: string) => void;
  setDateRange: (range: DateRange) => void;
  resetFilters: () => void;
}

// 초기 상태
const initialState = {
  selectedCategory: "all" as ProductCategory | "all",
  searchQuery: "",
  dateRange: "today" as DateRange,
};

// 메인 페이지 스토어
export const useMarketStore = create<MarketState>((set) => ({
  ...initialState,

  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setDateRange: (range) => set({ dateRange: range }),
  resetFilters: () => set(initialState),
}));
