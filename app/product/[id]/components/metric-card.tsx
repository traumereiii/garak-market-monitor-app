"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriceChangeBadge } from "@/components/price-change-badge";

interface MetricCardProps {
  title: string;
  currentValue: string;
  compareValue: string;
  change: number;
  icon: React.ReactNode;
}

// 지표 카드 컴포넌트
export function MetricCard({
  title,
  currentValue,
  compareValue,
  change,
  icon,
}: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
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
