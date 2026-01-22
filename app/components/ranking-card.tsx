"use client";

import Link from "next/link";
import { TrendUp, TrendDown, Package, CurrencyKrw } from "@phosphor-icons/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RankingItem, RankingType } from "@/lib/models";
import { formatVolume, formatPrice, formatChangePercent } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

interface RankingCardProps {
  title: string;
  type: RankingType;
  items: RankingItem[];
  icon: React.ReactNode;
}

// 랭킹 카드 컴포넌트
export function RankingCard({ title, type, items, icon }: RankingCardProps) {
  const isVolumeRanking = type === "volume-top" || type === "volume-bottom";
  const isPriceUp = type === "price-up";

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.productId}>
              <Link
                href={`/product/${item.productId}`}
                className="flex items-center justify-between py-1.5 px-2 rounded-md hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Badge
                    variant="outline"
                    className={cn(
                      "w-6 h-6 p-0 justify-center shrink-0",
                      item.rank <= 3 && "bg-primary/10 border-primary text-primary"
                    )}
                  >
                    {item.rank}
                  </Badge>
                  <span className="truncate text-sm font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  {isVolumeRanking ? (
                    <>
                      <Package className="size-3 text-muted-foreground" />
                      <span className="text-sm tabular-nums">
                        {formatVolume(item.value)}
                      </span>
                    </>
                  ) : (
                    <span
                      className={cn(
                        "text-sm font-medium tabular-nums flex items-center gap-0.5",
                        item.value > 0 ? "text-red-500" : "text-blue-500"
                      )}
                    >
                      {item.value > 0 ? (
                        <TrendUp className="size-3" />
                      ) : (
                        <TrendDown className="size-3" />
                      )}
                      {formatChangePercent(Math.abs(item.value))}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
