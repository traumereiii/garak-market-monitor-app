"use client";

import { Button } from "@/components/ui/button";
import { useMarketStore } from "@/app/store/market-store";
import type { ProductCategory, Product } from "@/lib/models";

// 카테고리 옵션
const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "vegetable", label: "채소류" },
  { value: "fruit", label: "과일류" },
  { value: "seafood", label: "수산물" },
  { value: "livestock", label: "축산물" },
  { value: "other", label: "기타" },
];

interface CategoryFilterProps {
  products: Product[];
}

// 카테고리 필터 컴포넌트
export function CategoryFilter({ products }: CategoryFilterProps) {
  const { selectedCategory, setSelectedCategory } = useMarketStore();

  // 카테고리별 상품 수 계산
  const getCategoryCount = (category: ProductCategory | "all"): number => {
    if (category === "all") return products.length;
    return products.filter((p) => p.category === category).length;
  };

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <Button
          key={category.value}
          variant={selectedCategory === category.value ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory(category.value)}
        >
          {category.label}
          <span className="ml-1 text-xs opacity-70">
            ({getCategoryCount(category.value)})
          </span>
        </Button>
      ))}
    </div>
  );
}
