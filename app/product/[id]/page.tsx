"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TrendUp,
  TrendDown,
  Minus,
  CalendarBlank,
  Package,
  ChartLine,
  Info,
} from "@phosphor-icons/react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getProductById,
  generatePriceHistory,
  calculatePriceComparison,
} from "@/lib/data";
import {
  GRADE_LABELS,
  CATEGORY_LABELS,
  type Grade,
  type PriceHistory,
  type PriceComparison,
} from "@/lib/types";

// 가격 포맷팅
function formatPrice(price: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(price);
}

// 변동률 포맷팅
function formatChangePercent(change: number): string {
  const sign = change > 0 ? "+" : "";
  return `${sign}${change.toFixed(1)}%`;
}

// 거래량 포맷팅
function formatVolume(volume: number): string {
  if (volume >= 1000000) {
    return `${(volume / 1000000).toFixed(1)}백만`;
  }
  if (volume >= 10000) {
    return `${(volume / 10000).toFixed(1)}만`;
  }
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}천`;
  }
  return volume.toLocaleString("ko-KR");
}

// 변동 배지 컴포넌트
function PriceChangeBadge({ change }: { change: number }) {
  if (change > 0) {
    return (
      <Badge variant="destructive" className="gap-1">
        <TrendUp weight="bold" className="h-3 w-3" />
        {formatChangePercent(change)}
      </Badge>
    );
  }
  if (change < 0) {
    return (
      <Badge variant="secondary" className="gap-1 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
        <TrendDown weight="bold" className="h-3 w-3" />
        {formatChangePercent(change)}
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="gap-1">
      <Minus weight="bold" className="h-3 w-3" />
      0.0%
    </Badge>
  );
}

// 지표 카드 컴포넌트
function MetricCard({
  title,
  currentValue,
  compareValue,
  change,
  icon: Icon,
}: {
  title: string;
  currentValue: string;
  compareValue: string;
  change: number;
  icon: React.ComponentType<{ className?: string; weight?: "bold" | "regular" }>;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" weight="regular" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{currentValue}</div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground">
            비교가: {compareValue}
          </span>
          <PriceChangeBadge change={change} />
        </div>
      </CardContent>
    </Card>
  );
}

// 등급별 가격 테이블 컴포넌트
function GradePriceTable({
  grades,
}: {
  grades: { grade: Grade; price: number; previousPrice: number; changePercent: number; volume: number }[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          등급별 현재 시세
        </CardTitle>
        <CardDescription>오늘 거래된 등급별 가격 정보</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-medium">등급</th>
                <th className="text-right py-3 px-2 font-medium">현재가</th>
                <th className="text-right py-3 px-2 font-medium">전일가</th>
                <th className="text-right py-3 px-2 font-medium">변동</th>
                <th className="text-right py-3 px-2 font-medium">거래량</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade) => (
                <tr key={grade.grade} className="border-b last:border-0">
                  <td className="py-3 px-2">
                    <Badge variant="outline">{GRADE_LABELS[grade.grade]}</Badge>
                  </td>
                  <td className="text-right py-3 px-2 font-semibold">
                    {formatPrice(grade.price)}
                  </td>
                  <td className="text-right py-3 px-2 text-muted-foreground">
                    {formatPrice(grade.previousPrice)}
                  </td>
                  <td className="text-right py-3 px-2">
                    <PriceChangeBadge change={grade.changePercent} />
                  </td>
                  <td className="text-right py-3 px-2 text-muted-foreground">
                    {formatVolume(grade.volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// 가격 추이 차트 컴포넌트
function PriceChart({ data }: { data: PriceHistory[] }) {
  // 차트 색상 정의
  const colors = {
    special: "#ef4444",
    high: "#f97316",
    medium: "#eab308",
    low: "#22c55e",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ChartLine className="h-5 w-5" />
          등급별 가격 추이 (30일)
        </CardTitle>
        <CardDescription>최근 30일간 등급별 가격 변동 현황</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return `${date.getMonth() + 1}/${date.getDate()}`;
                }}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `₩${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number) => formatPrice(value)}
                labelFormatter={(label) => {
                  const date = new Date(label);
                  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="special"
                name="특"
                stroke={colors.special}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="high"
                name="상"
                stroke={colors.high}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="medium"
                name="중"
                stroke={colors.medium}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="low"
                name="하"
                stroke={colors.low}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

// 거래량 차트 컴포넌트
function VolumeChart({ data }: { data: PriceHistory[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          거래량 추이 (30일)
        </CardTitle>
        <CardDescription>최근 30일간 일별 거래량 현황</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return `${date.getMonth() + 1}/${date.getDate()}`;
                }}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => formatVolume(value)}
              />
              <Tooltip
                formatter={(value: number) => [formatVolume(value), "거래량"]}
                labelFormatter={(label) => {
                  const date = new Date(label);
                  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
                }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                name="거래량"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

// 시장 정보 카드
function MarketInfoCard({
  category,
  unit,
  tradeDate,
  totalVolume,
}: {
  category: string;
  unit: string;
  tradeDate: string;
  totalVolume: number;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="h-5 w-5" />
          상품 정보
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-muted-foreground">카테고리</dt>
            <dd className="font-medium">{category}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">단위</dt>
            <dd className="font-medium">{unit}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">거래일</dt>
            <dd className="font-medium">{tradeDate}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">총 거래량</dt>
            <dd className="font-medium">{formatVolume(totalVolume)}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  // 상품 데이터 조회
  const product = useMemo(() => getProductById(productId), [productId]);

  // 가격 히스토리 생성
  const priceHistory = useMemo(() => {
    if (!product) return [];
    return generatePriceHistory(product);
  }, [product]);

  // 가격 비교 지표 계산
  const comparison = useMemo(() => {
    if (!product || priceHistory.length === 0) return null;
    return calculatePriceComparison(product, priceHistory);
  }, [product, priceHistory]);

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
              icon={CalendarBlank}
            />
            <MetricCard
              title="7일 전 대비"
              currentValue={formatPrice(comparison.currentPrice)}
              compareValue={formatPrice(comparison.weekAgoPrice)}
              change={comparison.weekAgoChange}
              icon={ChartLine}
            />
            <MetricCard
              title="전년 동월동일 대비"
              currentValue={formatPrice(comparison.currentPrice)}
              compareValue={formatPrice(comparison.yearAgoPrice)}
              change={comparison.yearAgoChange}
              icon={CalendarBlank}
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
