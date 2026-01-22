"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceChangeBadge } from "@/components/price-change-badge";
import { formatPrice, formatVolume } from "@/lib/utils/format";
import { GRADE_LABELS, CATEGORY_LABELS, type Product, type GradePrice, type Grade } from "@/lib/models";

interface GradePriceRowProps {
  gradePrice: GradePrice;
}

// 등급별 가격 행 컴포넌트
function GradePriceRow({ gradePrice }: GradePriceRowProps) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="w-8 justify-center">
          {GRADE_LABELS[gradePrice.grade]}
        </Badge>
        <span className="font-medium">{formatPrice(gradePrice.price)}</span>
      </div>
      <PriceChangeBadge change={gradePrice.changePercent} />
    </div>
  );
}

interface ProductPriceCardProps {
  product: Product;
}

// 상품 가격 카드 컴포넌트
export function ProductPriceCard({ product }: ProductPriceCardProps) {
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
