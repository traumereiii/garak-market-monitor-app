"use client";

import { Package, TrendUp } from "@phosphor-icons/react";
import { RankingCard } from "@/app/components/ranking-card";
import type { RankingItem } from "@/lib/models";

interface CategoryRankingSectionProps {
  volumeTopRanking: RankingItem[];
  priceUpRanking: RankingItem[];
}

// 카테고리 랭킹 섹션 컴포넌트
export function CategoryRankingSection({
  volumeTopRanking,
  priceUpRanking,
}: CategoryRankingSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <RankingCard
        title="거래량 TOP 5"
        type="volume-top"
        items={volumeTopRanking}
        icon={<Package className="h-5 w-5 text-blue-500" />}
      />
      <RankingCard
        title="가격상승 TOP 5"
        type="price-up"
        items={priceUpRanking}
        icon={<TrendUp className="h-5 w-5 text-red-500" />}
      />
    </div>
  );
}
