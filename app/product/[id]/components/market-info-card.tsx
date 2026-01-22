"use client";

import { Info } from "@phosphor-icons/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatVolume } from "@/lib/utils/format";

interface MarketInfoCardProps {
  category: string;
  unit: string;
  tradeDate: string;
  totalVolume: number;
}

// 시장 정보 카드 컴포넌트
export function MarketInfoCard({
  category,
  unit,
  tradeDate,
  totalVolume,
}: MarketInfoCardProps) {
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
