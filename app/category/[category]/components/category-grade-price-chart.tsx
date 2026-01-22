"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartLine } from "@phosphor-icons/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatPrice } from "@/lib/utils/format";
import type { PriceHistory } from "@/lib/models";

// 차트 설정 (등급별)
const chartConfig = {
  special: {
    label: "특",
    color: "#ef4444",
  },
  high: {
    label: "상",
    color: "#f97316",
  },
  medium: {
    label: "중",
    color: "#eab308",
  },
  low: {
    label: "하",
    color: "#22c55e",
  },
} satisfies ChartConfig;

interface CategoryGradePriceChartProps {
  data: PriceHistory[];
}

// 카테고리 등급별 가격 추이 차트 컴포넌트
export function CategoryGradePriceChart({ data }: CategoryGradePriceChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ChartLine className="h-5 w-5" />
          등급별 평균 가격 추이
        </CardTitle>
        <CardDescription>최근 30일간 카테고리 등급별 평균 가격 변동</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80 w-full">
          <LineChart data={data} margin={{ top: 5, right: 12, left: 12, bottom: 5 }}>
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
              tickFormatter={(value) => `₩${(value / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => {
                    const date = new Date(label);
                    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
                  }}
                  formatter={(value, name) => (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">{chartConfig[name as keyof typeof chartConfig]?.label}</span>
                      <span className="font-mono font-medium">{formatPrice(value as number)}</span>
                    </div>
                  )}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              type="monotone"
              dataKey="special"
              stroke="var(--color-special)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="high"
              stroke="var(--color-high)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="medium"
              stroke="var(--color-medium)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="low"
              stroke="var(--color-low)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
