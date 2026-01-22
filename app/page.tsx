"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendUp,
  TrendDown,
  MagnifyingGlass,
  CurrencyKrw,
  Package,
  ChartLine,
  ShoppingCart,
} from "@phosphor-icons/react";

// ============================================================================
// 타입 정의
// ============================================================================

type ProductCategory = "vegetable" | "fruit" | "seafood" | "livestock" | "other";
type Grade = "special" | "high" | "medium" | "low";

interface GradePrice {
  grade: Grade;
  price: number;
  previousPrice: number;
  changePercent: number;
  volume: number;
}

interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  unit: string;
  grades: GradePrice[];
  totalVolume: number;
  tradeDate: string;
}

interface SummaryData {
  totalAmount: number;
  totalAmountChange: number;
  totalVolume: number;
  totalVolumeChange: number;
  averagePrice: number;
  averagePriceChange: number;
  totalItems: number;
  totalItemsChange: number;
}

// ============================================================================
// 상수 정의
// ============================================================================

const GRADE_LABELS: Record<Grade, string> = {
  special: "특",
  high: "상",
  medium: "중",
  low: "하",
};

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  vegetable: "채소",
  fruit: "과일",
  seafood: "수산",
  livestock: "축산",
  other: "기타",
};

const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "vegetable", label: "채소" },
  { value: "fruit", label: "과일" },
  { value: "seafood", label: "수산" },
  { value: "livestock", label: "축산" },
  { value: "other", label: "기타" },
];

// ============================================================================
// 샘플 데이터
// ============================================================================

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "배추",
    category: "vegetable",
    unit: "kg",
    totalVolume: 150000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 8500, previousPrice: 8095, changePercent: 5.0, volume: 45000 },
      { grade: "high", price: 6200, previousPrice: 6019, changePercent: 3.0, volume: 55000 },
      { grade: "medium", price: 4800, previousPrice: 4848, changePercent: -1.0, volume: 35000 },
      { grade: "low", price: 3200, previousPrice: 3137, changePercent: 2.0, volume: 15000 },
    ],
  },
  {
    id: "2",
    name: "무",
    category: "vegetable",
    unit: "kg",
    totalVolume: 280000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 3200, previousPrice: 3265, changePercent: -2.0, volume: 70000 },
      { grade: "high", price: 2500, previousPrice: 2475, changePercent: 1.0, volume: 100000 },
      { grade: "medium", price: 1800, previousPrice: 1765, changePercent: 2.0, volume: 80000 },
      { grade: "low", price: 1200, previousPrice: 1212, changePercent: -1.0, volume: 30000 },
    ],
  },
  {
    id: "3",
    name: "사과",
    category: "fruit",
    unit: "kg",
    totalVolume: 120000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 12500, previousPrice: 12000, changePercent: 4.2, volume: 30000 },
      { grade: "high", price: 9800, previousPrice: 9500, changePercent: 3.2, volume: 45000 },
      { grade: "medium", price: 7200, previousPrice: 7200, changePercent: 0, volume: 35000 },
      { grade: "low", price: 4500, previousPrice: 4600, changePercent: -2.2, volume: 10000 },
    ],
  },
  {
    id: "4",
    name: "고등어",
    category: "seafood",
    unit: "kg",
    totalVolume: 85000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 18000, previousPrice: 17500, changePercent: 2.9, volume: 15000 },
      { grade: "high", price: 14500, previousPrice: 14200, changePercent: 2.1, volume: 35000 },
      { grade: "medium", price: 11000, previousPrice: 11200, changePercent: -1.8, volume: 25000 },
      { grade: "low", price: 7500, previousPrice: 7500, changePercent: 0, volume: 10000 },
    ],
  },
  {
    id: "5",
    name: "한우",
    category: "livestock",
    unit: "kg",
    totalVolume: 45000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 85000, previousPrice: 82000, changePercent: 3.7, volume: 8000 },
      { grade: "high", price: 68000, previousPrice: 67000, changePercent: 1.5, volume: 15000 },
      { grade: "medium", price: 52000, previousPrice: 53000, changePercent: -1.9, volume: 15000 },
      { grade: "low", price: 38000, previousPrice: 38500, changePercent: -1.3, volume: 7000 },
    ],
  },
  {
    id: "6",
    name: "당근",
    category: "vegetable",
    unit: "kg",
    totalVolume: 95000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 4200, previousPrice: 4100, changePercent: 2.4, volume: 25000 },
      { grade: "high", price: 3400, previousPrice: 3350, changePercent: 1.5, volume: 35000 },
      { grade: "medium", price: 2600, previousPrice: 2650, changePercent: -1.9, volume: 25000 },
      { grade: "low", price: 1800, previousPrice: 1800, changePercent: 0, volume: 10000 },
    ],
  },
];

const SAMPLE_SUMMARY: SummaryData = {
  totalAmount: 12500000000,
  totalAmountChange: 2.5,
  totalVolume: 2340000,
  totalVolumeChange: -1.2,
  averagePrice: 4230,
  averagePriceChange: 0.8,
  totalItems: 156,
  totalItemsChange: 5,
};

// ============================================================================
// 유틸리티 함수
// ============================================================================

// 가격 포맷 (원화)
function formatPrice(price: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(price);
}

// 거래량 포맷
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

// 금액 포맷 (억 단위)
function formatAmount(amount: number): string {
  if (amount >= 100000000) {
    return `₩${(amount / 100000000).toFixed(0)}억`;
  }
  if (amount >= 10000) {
    return `₩${(amount / 10000).toFixed(0)}만`;
  }
  return formatPrice(amount);
}

// 변동률 포맷
function formatChangePercent(percent: number): string {
  const sign = percent > 0 ? "+" : "";
  return `${sign}${percent.toFixed(1)}%`;
}

// ============================================================================
// 서브 컴포넌트
// ============================================================================

// 가격 변동 표시 컴포넌트
function PriceChangeBadge({ changePercent }: { changePercent: number }) {
  if (changePercent === 0) {
    return (
      <span className="text-muted-foreground text-xs">-</span>
    );
  }

  const isUp = changePercent > 0;

  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-medium ${
        isUp ? "text-red-600" : "text-blue-600"
      }`}
    >
      {isUp ? <TrendUp className="size-3" /> : <TrendDown className="size-3" />}
      {formatChangePercent(changePercent)}
    </span>
  );
}

// 요약 카드 컴포넌트
function SummaryCard({
  title,
  value,
  change,
  icon: Icon,
  isItemCount = false,
}: {
  title: string;
  value: string;
  change: number;
  icon: React.ComponentType<{ className?: string }>;
  isItemCount?: boolean;
}) {
  const isUp = change > 0;
  const changeText = isItemCount
    ? `${isUp ? "+" : ""}${change}개`
    : formatChangePercent(change);

  return (
    <Card size="sm">
      <CardHeader className="pb-2">
        <CardDescription className="flex items-center gap-1.5">
          <Icon className="size-4" />
          {title}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="mt-1">
          {change === 0 ? (
            <span className="text-muted-foreground text-xs">전일 대비 변동 없음</span>
          ) : (
            <span
              className={`inline-flex items-center gap-0.5 text-xs ${
                isUp ? "text-red-600" : "text-blue-600"
              }`}
            >
              {isUp ? <TrendUp className="size-3" /> : <TrendDown className="size-3" />}
              {changeText} 전일 대비
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// 등급별 가격 행 컴포넌트
function GradePriceRow({ gradePrice }: { gradePrice: GradePrice }) {
  const badgeVariant =
    gradePrice.grade === "special"
      ? "default"
      : gradePrice.grade === "high"
        ? "secondary"
        : "outline";

  return (
    <div className="flex items-center justify-between py-1.5">
      <Badge
        variant={badgeVariant}
        className={gradePrice.grade === "low" ? "opacity-60" : ""}
      >
        {GRADE_LABELS[gradePrice.grade]}
      </Badge>
      <div className="flex items-center gap-3">
        <span className="font-medium">{formatPrice(gradePrice.price)}</span>
        <PriceChangeBadge changePercent={gradePrice.changePercent} />
      </div>
    </div>
  );
}

// 품목 가격 카드 컴포넌트
function ProductPriceCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className="cursor-pointer transition-shadow hover:shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{product.name}</CardTitle>
            <Badge variant="outline">{CATEGORY_LABELS[product.category]}</Badge>
          </div>
          <CardDescription>단위: {product.unit}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {product.grades.map((grade) => (
            <GradePriceRow key={grade.grade} gradePrice={grade} />
          ))}
          <div className="border-t pt-3 mt-3">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>총 거래량</span>
              <span className="font-medium text-foreground">
                {formatVolume(product.totalVolume)}{product.unit}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// ============================================================================
// 메인 페이지 컴포넌트
// ============================================================================

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("today");

  // 필터링된 품목 목록
  const filteredProducts = SAMPLE_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 카테고리별 품목 수
  const getCategoryCount = (category: ProductCategory | "all"): number => {
    if (category === "all") return SAMPLE_PRODUCTS.length;
    return SAMPLE_PRODUCTS.filter((p) => p.category === category).length;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 헤더 */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold">가락시장 경매 모니터</h1>
              <p className="text-sm text-muted-foreground">
                거래일: {SAMPLE_PRODUCTS[0]?.tradeDate || "2026-01-22"}
              </p>
            </div>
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
              <Select value={dateRange} onValueChange={setDateRange}>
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
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* 요약 카드 영역 */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <SummaryCard
              title="총 거래액"
              value={formatAmount(SAMPLE_SUMMARY.totalAmount)}
              change={SAMPLE_SUMMARY.totalAmountChange}
              icon={CurrencyKrw}
            />
            <SummaryCard
              title="총 거래량"
              value={`${formatVolume(SAMPLE_SUMMARY.totalVolume)}kg`}
              change={SAMPLE_SUMMARY.totalVolumeChange}
              icon={Package}
            />
            <SummaryCard
              title="평균 가격"
              value={formatPrice(SAMPLE_SUMMARY.averagePrice)}
              change={SAMPLE_SUMMARY.averagePriceChange}
              icon={ChartLine}
            />
            <SummaryCard
              title="거래 품목"
              value={`${SAMPLE_SUMMARY.totalItems}개`}
              change={SAMPLE_SUMMARY.totalItemsChange}
              icon={ShoppingCart}
              isItemCount
            />
          </div>
        </section>

        {/* 카테고리 탭 */}
        <section>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label} ({getCategoryCount(category.value)})
              </Button>
            ))}
          </div>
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
      </main>
    </div>
  );
}
