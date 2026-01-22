import { create } from "zustand";
import type { Product, PriceHistory, RankingItem, CategoryDetailSummary, ProductCategory } from "@/lib/models";
import {
  getProductsByCategory,
  generateCategoryGradePriceHistory,
  getCategoryVolumeTopRanking,
  getCategoryPriceUpRanking,
  getCategoryDetailSummary,
} from "@/lib/data";

// 카테고리 상세 페이지 상태 인터페이스
interface CategoryDetailState {
  // 데이터
  category: ProductCategory | null;
  products: Product[];
  summary: CategoryDetailSummary | null;
  priceHistory: PriceHistory[];
  volumeTopRanking: RankingItem[];
  priceUpRanking: RankingItem[];
  isLoading: boolean;

  // 날짜 선택
  selectedDate: string;
  availableDates: string[];

  // 검색
  searchQuery: string;
  filteredProducts: Product[];

  // 액션
  loadCategory: (category: ProductCategory) => void;
  setSearchQuery: (query: string) => void;
  setSelectedDate: (date: string) => void;
  reset: () => void;
}

// 초기 상태
const initialState = {
  category: null,
  products: [] as Product[],
  summary: null,
  priceHistory: [] as PriceHistory[],
  volumeTopRanking: [] as RankingItem[],
  priceUpRanking: [] as RankingItem[],
  isLoading: false,
  selectedDate: "",
  availableDates: [] as string[],
  searchQuery: "",
  filteredProducts: [] as Product[],
};

// 카테고리 상세 페이지 스토어
export const useCategoryDetailStore = create<CategoryDetailState>((set, get) => ({
  ...initialState,

  loadCategory: (category: ProductCategory) => {
    set({ isLoading: true });

    const products = getProductsByCategory(category);
    const summary = getCategoryDetailSummary(category);
    const priceHistory = generateCategoryGradePriceHistory(category);
    const volumeTopRanking = getCategoryVolumeTopRanking(category, 5);
    const priceUpRanking = getCategoryPriceUpRanking(category, 5);

    const availableDates = priceHistory.map(h => h.date);
    const selectedDate = availableDates[availableDates.length - 1] || "";

    set({
      category,
      products,
      summary,
      priceHistory,
      volumeTopRanking,
      priceUpRanking,
      isLoading: false,
      selectedDate,
      availableDates,
      searchQuery: "",
      filteredProducts: products,
    });
  },

  setSearchQuery: (query: string) => {
    const { products } = get();
    const lowerQuery = query.toLowerCase();
    const filteredProducts = query
      ? products.filter(p => p.name.toLowerCase().includes(lowerQuery))
      : products;

    set({ searchQuery: query, filteredProducts });
  },

  setSelectedDate: (date: string) => {
    set({ selectedDate: date });
  },

  reset: () => set(initialState),
}));
