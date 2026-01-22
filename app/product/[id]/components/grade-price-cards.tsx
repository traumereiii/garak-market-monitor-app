"use client";

import { useState } from "react";
import { TrendUp, TrendDown, Minus, CurrencyKrw, Package } from "@phosphor-icons/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPrice, formatChangePercent, formatVolume } from "@/lib/utils/format";
import { GRADE_LABELS, type GradePriceExtended } from "@/lib/models";
import { cn } from "@/lib/utils";

interface GradePriceCardsProps {
  grades: GradePriceExtended[];
}

type ViewMode = "price" | "volume";

// 등급별 색상 매핑
const GRADE_COLORS: Record<string, string> = {
  special: "bg-amber-500/10 border-amber-500/30 text-amber-600",
  high: "bg-green-500/10 border-green-500/30 text-green-600",
  medium: "bg-blue-500/10 border-blue-500/30 text-blue-600",
  low: "bg-gray-500/10 border-gray-500/30 text-gray-600",
};

// 변동 표시 컴포넌트
function ChangeIndicator({ change }: { change: number }) {
  const isUp = change > 0;
  const isDown = change < 0;

  return (
    <span
      className={cn(
        "flex items-center gap-0.5 font-medium tabular-nums",
        isUp && "text-red-500",
        isDown && "text-blue-500",
        !isUp && !isDown && "text-muted-foreground"
      )}
    >
      {isUp && <TrendUp className="size-3" />}
      {isDown && <TrendDown className="size-3" />}
      {!isUp && !isDown && <Minus className="size-3" />}
      {formatChangePercent(Math.abs(change))}
    </span>
  );
}

// 등급별 당일가 카드 컴포넌트
export function GradePriceCards({ grades }: GradePriceCardsProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("price");

  return (
    <div className="space-y-4">
      {/* 토글 탭 */}
      <div className="flex justify-end">
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
          <TabsList className="grid w-[160px] grid-cols-2">
            <TabsTrigger value="price" className="gap-1">
              <CurrencyKrw className="size-3.5" />
              가격
            </TabsTrigger>
            <TabsTrigger value="volume" className="gap-1">
              <Package className="size-3.5" />
              거래량
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 등급별 카드 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {grades.map((grade) => (
          <Card key={grade.grade} className="relative overflow-hidden">
            <CardContent className="p-4">
              {/* 헤더: 등급 */}
              <div className="mb-3">
                <Badge
                  variant="outline"
                  className={cn("font-semibold", GRADE_COLORS[grade.grade])}
                >
                  {GRADE_LABELS[grade.grade]}
                </Badge>
              </div>

              {viewMode === "price" ? (
                <>
                  {/* 당일가 */}
                  <p className="text-2xl font-bold tabular-nums mb-2">
                    {formatPrice(grade.price)}
                  </p>

                  {/* 거래량 (보조 정보) */}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Package className="size-3" />
                    <span>거래량 {formatVolume(grade.volume)}</span>
                  </div>

                  {/* 가격 비교 테이블 */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">전일</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatPrice(grade.previousPrice)}
                        </span>
                        <ChangeIndicator change={grade.changePercent} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">7일전</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatPrice(grade.weekAgoPrice)}
                        </span>
                        <ChangeIndicator change={grade.weekAgoChange} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">전년</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatPrice(grade.yearAgoPrice)}
                        </span>
                        <ChangeIndicator change={grade.yearAgoChange} />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* 당일 거래량 */}
                  <p className="text-2xl font-bold tabular-nums mb-2">
                    {formatVolume(grade.volume)}
                  </p>

                  {/* 가격 (보조 정보) */}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <CurrencyKrw className="size-3" />
                    <span>가격 {formatPrice(grade.price)}</span>
                  </div>

                  {/* 거래량 비교 테이블 */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">전일</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatVolume(grade.previousVolume)}
                        </span>
                        <ChangeIndicator change={grade.volumeChange} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">7일전</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatVolume(grade.weekAgoVolume)}
                        </span>
                        <ChangeIndicator change={grade.weekAgoVolumeChange} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">전년</span>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground tabular-nums">
                          {formatVolume(grade.yearAgoVolume)}
                        </span>
                        <ChangeIndicator change={grade.yearAgoVolumeChange} />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
