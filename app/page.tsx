"use client";

import { useMemo } from "react";
import {
  MagnifyingGlass,
  CurrencyKrw,
  Package,
  ChartLine,
  ShoppingCart,
  TrendUp,
  TrendDown,
} from "@phosphor-icons/react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useMarketStore } from "@/app/store/market-store";
import { SummaryCard } from "@/app/components/summary-card";
import { ProductPriceCard } from "@/app/components/product-price-card";
import { CategoryFilter } from "@/app/components/category-filter";
import { RankingCard } from "@/app/components/ranking-card";
import {
  SAMPLE_PRODUCTS,
  SAMPLE_SUMMARY,
  getVolumeTopRanking,
  getVolumeBottomRanking,
  getPriceUpRanking,
  getPriceDownRanking,
} from "@/lib/data";
import { formatPrice, formatVolume, formatAmount } from "@/lib/utils/format";

export default function Page() {
  const { selectedCategory, searchQuery, dateRange, setSearchQuery, setDateRange } = useMarketStore();

  // 필터링된 품목 목록
  const filteredProducts = SAMPLE_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 랭킹 데이터 (메모이제이션)
  const volumeTopRanking = useMemo(() => getVolumeTopRanking(SAMPLE_PRODUCTS, 10), []);
  const volumeBottomRanking = useMemo(() => getVolumeBottomRanking(SAMPLE_PRODUCTS, 10), []);
  const priceUpRanking = useMemo(() => getPriceUpRanking(SAMPLE_PRODUCTS, 10), []);
  const priceDownRanking = useMemo(() => getPriceDownRanking(SAMPLE_PRODUCTS, 10), []);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* 검색 및 필터 영역 */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            거래일: {SAMPLE_PRODUCTS[0]?.tradeDate || "2026-01-22"}
          </p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <MagnifyingGlass className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="품목 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 w-48"
              />
            </div>
            <Select value={dateRange} onValueChange={(value) => setDateRange(value as "today" | "week" | "month")}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="기간 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">오늘</SelectItem>
                <SelectItem value="week">최근 1주</SelectItem>
                <SelectItem value="month">최근 1개월</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>
        {/* 요약 카드 영역 */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <SummaryCard
              title="총 거래액"
              value={formatAmount(SAMPLE_SUMMARY.totalAmount)}
              change={SAMPLE_SUMMARY.totalAmountChange}
              icon={<CurrencyKrw className="size-4" />}
            />
            <SummaryCard
              title="총 거래량"
              value={`${formatVolume(SAMPLE_SUMMARY.totalVolume)}kg`}
              change={SAMPLE_SUMMARY.totalVolumeChange}
              icon={<Package className="size-4" />}
            />
            <SummaryCard
              title="평균 가격"
              value={formatPrice(SAMPLE_SUMMARY.averagePrice)}
              change={SAMPLE_SUMMARY.averagePriceChange}
              icon={<ChartLine className="size-4" />}
            />
            <SummaryCard
              title="거래 품목"
              value={`${SAMPLE_SUMMARY.totalItems}개`}
              change={SAMPLE_SUMMARY.totalItemsChange}
              icon={<ShoppingCart className="size-4" />}
            />
          </div>
        </section>

        {/* 랭킹 섹션 */}
        <section>
          <h2 className="text-lg font-semibold mb-4">오늘의 랭킹</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <RankingCard
              title="거래량 TOP 10"
              type="volume-top"
              items={volumeTopRanking}
              icon={<Package className="size-4 text-green-500" />}
            />
            <RankingCard
              title="거래량 하위 10"
              type="volume-bottom"
              items={volumeBottomRanking}
              icon={<Package className="size-4 text-orange-500" />}
            />
            <RankingCard
              title="전년 대비 상승 TOP 10"
              type="price-up"
              items={priceUpRanking}
              icon={<TrendUp className="size-4 text-red-500" />}
            />
            <RankingCard
              title="전년 대비 하락 TOP 10"
              type="price-down"
              items={priceDownRanking}
              icon={<TrendDown className="size-4 text-blue-500" />}
            />
          </div>
        </section>

        {/* 카테고리 필터 */}
        <section>
          <CategoryFilter products={SAMPLE_PRODUCTS} />
        </section>

        {/* 품목 카드 그리드 */}
        <section>
          {filteredProducts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  검색 결과가 없습니다.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductPriceCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
