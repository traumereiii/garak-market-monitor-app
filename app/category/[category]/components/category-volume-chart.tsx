"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { Package } from "@phosphor-icons/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatVolume } from "@/lib/utils/format";
import type { PriceHistory } from "@/lib/models";

// 차트 설정
const chartConfig = {
  volume: {
    label: "거래량",
    color: "#3b82f6",
  },
} satisfies ChartConfig;

interface CategoryVolumeChartProps {
  data: PriceHistory[];
}

// 카테고리 거래량 차트 컴포넌트
export function CategoryVolumeChart({ data }: CategoryVolumeChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          거래량 추이
        </CardTitle>
        <CardDescription>최근 30일간 카테고리 총 거래량 현황</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-60 w-full">
          <AreaChart data={data} margin={{ top: 5, right: 12, left: 12, bottom: 5 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => formatVolume(value)}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => {
                    const date = new Date(label);
                    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
                  }}
                  formatter={(value) => (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">거래량</span>
                      <span className="font-mono font-medium">{formatVolume(value as number)}</span>
                    </div>
                  )}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="volume"
              stroke="var(--color-volume)"
              fill="var(--color-volume)"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
