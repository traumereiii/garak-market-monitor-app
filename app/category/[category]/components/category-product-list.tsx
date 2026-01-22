"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { Input } from "@/components/ui/input";
import { ProductPriceCard } from "@/app/components/product-price-card";
import type { Product } from "@/lib/models";

interface CategoryProductListProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

// 카테고리 상품 목록 컴포넌트
export function CategoryProductList({
  products,
  searchQuery,
  onSearchChange,
}: CategoryProductListProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">상품 목록</h2>
        <div className="relative w-64">
          <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="상품명 검색..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          {searchQuery ? "검색 결과가 없습니다." : "등록된 상품이 없습니다."}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductPriceCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
