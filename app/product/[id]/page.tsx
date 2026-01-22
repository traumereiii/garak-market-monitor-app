"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarBlank, ChartLine } from "@phosphor-icons/react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { useProductDetailStore } from "./store/product-store";
import { MetricCard } from "./components/metric-card";
import { PriceChart } from "./components/price-chart";
import { VolumeChart } from "./components/volume-chart";
import { GradePriceTable } from "./components/grade-price-table";
import { MarketInfoCard } from "./components/market-info-card";
import { formatPrice } from "@/lib/utils/format";
import { CATEGORY_LABELS } from "@/lib/models";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;

  const { product, priceHistory, comparison, isLoading, loadProduct, reset } = useProductDetailStore();

  // 상품 데이터 로드
  useEffect(() => {
    loadProduct(productId);
    return () => reset();
  }, [productId, loadProduct, reset]);

  // 로딩 중
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  // 상품이 없는 경우
  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>상품을 찾을 수 없습니다</CardTitle>
            <CardDescription>
              요청하신 상품 정보가 존재하지 않습니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                목록으로 돌아가기
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* 헤더 */}
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              목록으로
            </Link>
          </Button>

          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <Badge variant="secondary">
              {CATEGORY_LABELS[product.category]}
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <CalendarBlank className="h-4 w-4" />
            {product.tradeDate} 기준
          </p>
        </div>

        {/* 핵심 지표 카드 */}
        {comparison && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <MetricCard
              title="전일 대비"
              currentValue={formatPrice(comparison.currentPrice)}
              compareValue={formatPrice(comparison.previousDayPrice)}
              change={comparison.previousDayChange}
              icon={<CalendarBlank className="h-4 w-4 text-muted-foreground" />}
            />
            <MetricCard
              title="7일 전 대비"
              currentValue={formatPrice(comparison.currentPrice)}
              compareValue={formatPrice(comparison.weekAgoPrice)}
              change={comparison.weekAgoChange}
              icon={<ChartLine className="h-4 w-4 text-muted-foreground" />}
            />
            <MetricCard
              title="전년 동월동일 대비"
              currentValue={formatPrice(comparison.currentPrice)}
              compareValue={formatPrice(comparison.yearAgoPrice)}
              change={comparison.yearAgoChange}
              icon={<CalendarBlank className="h-4 w-4 text-muted-foreground" />}
            />
          </div>
        )}

        {/* 메인 콘텐츠 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 왼쪽: 차트 영역 */}
          <div className="lg:col-span-2 space-y-6">
            <PriceChart data={priceHistory} />
            <VolumeChart data={priceHistory} />
          </div>

          {/* 오른쪽: 상세 정보 */}
          <div className="space-y-6">
            <MarketInfoCard
              category={CATEGORY_LABELS[product.category]}
              unit={product.unit}
              tradeDate={product.tradeDate}
              totalVolume={product.totalVolume}
            />
            <GradePriceTable grades={product.grades} />
          </div>
        </div>
      </div>
    </div>
  );
}
