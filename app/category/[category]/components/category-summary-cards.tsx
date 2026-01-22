"use client";

import { CurrencyKrw, Package, ShoppingCart, Coins } from "@phosphor-icons/react";
import { SummaryCard } from "@/app/components/summary-card";
import { formatPrice, formatVolume, formatAmount } from "@/lib/utils/format";
import type { CategoryDetailSummary } from "@/lib/models";

interface CategorySummaryCardsProps {
  summary: CategoryDetailSummary;
}

// 카테고리 요약 카드 컴포넌트
export function CategorySummaryCards({ summary }: CategorySummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <SummaryCard
        title="평균가격"
        value={formatPrice(summary.averagePrice)}
        change={summary.averagePriceChange}
        icon={<CurrencyKrw className="h-4 w-4 text-muted-foreground" />}
      />
      <SummaryCard
        title="총 거래량"
        value={formatVolume(summary.totalVolume)}
        change={summary.totalVolumeChange}
        icon={<Package className="h-4 w-4 text-muted-foreground" />}
      />
      <SummaryCard
        title="품목 수"
        value={`${summary.productCount}개`}
        change={0}
        icon={<ShoppingCart className="h-4 w-4 text-muted-foreground" />}
      />
      <SummaryCard
        title="총 거래금액"
        value={formatAmount(summary.totalAmount)}
        change={summary.totalAmountChange}
        icon={<Coins className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}
