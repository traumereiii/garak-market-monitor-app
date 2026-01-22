"use client";

import { Package } from "@phosphor-icons/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceChangeBadge } from "@/components/price-change-badge";
import { formatPrice, formatVolume } from "@/lib/utils/format";
import { GRADE_LABELS, type GradePrice } from "@/lib/models";

interface GradePriceTableProps {
  grades: GradePrice[];
}

// 등급별 가격 테이블 컴포넌트
export function GradePriceTable({ grades }: GradePriceTableProps) {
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
