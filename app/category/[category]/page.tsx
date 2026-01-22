"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useCategoryDetailStore } from "./store/category-detail-store";
import { CategoryDetailHeader } from "./components/category-detail-header";
import { CategorySummaryCards } from "./components/category-summary-cards";
import { CategoryGradePriceChart } from "./components/category-grade-price-chart";
import { CategoryVolumeChart } from "./components/category-volume-chart";
import { CategoryRankingSection } from "./components/category-ranking-section";
import { CategoryProductList } from "./components/category-product-list";
import type { ProductCategory } from "@/lib/models";

// 유효한 카테고리 목록
const VALID_CATEGORIES: ProductCategory[] = ["vegetable", "fruit", "seafood", "livestock"];

export default function CategoryDetailPage() {
  const params = useParams();
  const categoryParam = params.category as string;
  const [calendarOpen, setCalendarOpen] = useState(false);

  const {
    category,
    summary,
    priceHistory,
    volumeTopRanking,
    priceUpRanking,
    filteredProducts,
    isLoading,
    selectedDate,
    availableDates,
    searchQuery,
    loadCategory,
    setSearchQuery,
    setSelectedDate,
    reset,
  } = useCategoryDetailStore();

  // 카테고리 데이터 로드
  useEffect(() => {
    if (VALID_CATEGORIES.includes(categoryParam as ProductCategory)) {
      loadCategory(categoryParam as ProductCategory);
    }
    return () => reset();
  }, [categoryParam, loadCategory, reset]);

  // 로딩 중
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex items-center justify-center">
        <p className="text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  // 유효하지 않은 카테고리
  if (!VALID_CATEGORIES.includes(categoryParam as ProductCategory) || !category || !summary) {
    return (
      <div className="container mx-auto px-4 py-20 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>카테고리를 찾을 수 없습니다</CardTitle>
            <CardDescription>
              요청하신 카테고리 정보가 존재하지 않습니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/category">
                <ArrowLeft className="mr-2 h-4 w-4" />
                카테고리 목록으로
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* 헤더 */}
      <CategoryDetailHeader
        category={category}
        selectedDate={selectedDate}
        availableDates={availableDates}
        onDateSelect={setSelectedDate}
        calendarOpen={calendarOpen}
        onCalendarOpenChange={setCalendarOpen}
      />

      {/* 요약 카드 */}
      <CategorySummaryCards summary={summary} />

      {/* 차트 영역 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <CategoryGradePriceChart data={priceHistory} />
        <CategoryVolumeChart data={priceHistory} />
      </div>

      {/* 랭킹 영역 */}
      <CategoryRankingSection
        volumeTopRanking={volumeTopRanking}
        priceUpRanking={priceUpRanking}
      />

      {/* 상품 목록 */}
      <CategoryProductList
        products={filteredProducts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </div>
  );
}
