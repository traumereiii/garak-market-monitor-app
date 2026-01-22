"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriceChangeBadge } from "@/components/price-change-badge";

interface SummaryCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

// 시장 요약 카드 컴포넌트
export function SummaryCard({ title, value, change, icon }: SummaryCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-2 mt-1">
          <PriceChangeBadge change={change} />
          <span className="text-xs text-muted-foreground">전일 대비</span>
        </div>
      </CardContent>
    </Card>
  );
}
