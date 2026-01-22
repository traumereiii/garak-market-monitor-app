"use client";

import { TrendUp, TrendDown, Minus } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { formatChangePercent } from "@/lib/utils/format";

interface PriceChangeBadgeProps {
  change: number;
}

// 가격 변동 배지 컴포넌트 (공통)
export function PriceChangeBadge({ change }: PriceChangeBadgeProps) {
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
