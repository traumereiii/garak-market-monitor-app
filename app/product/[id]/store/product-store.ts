import { create } from "zustand";
import type { Product, PriceHistory, PriceComparison } from "@/lib/models";
import { getProductById, generatePriceHistory, calculatePriceComparison } from "@/lib/data";

// 상세 페이지 상태 인터페이스
interface ProductDetailState {
  // 데이터
  product: Product | null;
  priceHistory: PriceHistory[];
  comparison: PriceComparison | null;
  isLoading: boolean;

  // 액션
  loadProduct: (id: string) => void;
  reset: () => void;
}

// 초기 상태
const initialState = {
  product: null,
  priceHistory: [],
  comparison: null,
  isLoading: false,
};

// 상세 페이지 스토어
export const useProductDetailStore = create<ProductDetailState>((set) => ({
  ...initialState,

  loadProduct: (id: string) => {
    set({ isLoading: true });

    const product = getProductById(id);
    if (!product) {
      set({ ...initialState, isLoading: false });
      return;
    }

    const priceHistory = generatePriceHistory(product);
    const comparison = calculatePriceComparison(product, priceHistory);

    set({
      product,
      priceHistory,
      comparison,
      isLoading: false,
    });
  },

  reset: () => set(initialState),
}));
