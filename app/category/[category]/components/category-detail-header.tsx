"use client";

import Link from "next/link";
import { ArrowLeft, CalendarBlank, Carrot, Orange, Fish, Cow } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { ProductCategory } from "@/lib/models";
import { CATEGORY_LABELS } from "@/lib/models";

// 카테고리별 아이콘 매핑
const CATEGORY_ICONS: Record<ProductCategory, React.ElementType> = {
  vegetable: Carrot,
  fruit: Orange,
  seafood: Fish,
  livestock: Cow,
  other: Carrot,
};

interface CategoryDetailHeaderProps {
  category: ProductCategory;
  selectedDate: string;
  availableDates: string[];
  onDateSelect: (date: string) => void;
  calendarOpen: boolean;
  onCalendarOpenChange: (open: boolean) => void;
}

// 카테고리 상세 페이지 헤더 컴포넌트
export function CategoryDetailHeader({
  category,
  selectedDate,
  availableDates,
  onDateSelect,
  calendarOpen,
  onCalendarOpenChange,
}: CategoryDetailHeaderProps) {
  const Icon = CATEGORY_ICONS[category];
  const availableDateSet = new Set(availableDates);

  // 날짜 선택 핸들러
  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      const dateStr = date.toISOString().split("T")[0];
      if (availableDateSet.has(dateStr)) {
        onDateSelect(dateStr);
        onCalendarOpenChange(false);
      }
    }
  };

  // 선택 불가능한 날짜 판별
  const isDateDisabled = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return !availableDateSet.has(dateStr);
  };

  return (
    <div className="mb-6">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/category">
          <ArrowLeft className="mr-2 h-4 w-4" />
          목록으로
        </Link>
      </Button>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold">{CATEGORY_LABELS[category]}</h1>
        </div>

        <Popover open={calendarOpen} onOpenChange={onCalendarOpenChange}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[160px] justify-start">
              <CalendarBlank className="h-4 w-4 mr-2" />
              {selectedDate || "날짜 선택"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selectedDate ? new Date(selectedDate) : undefined}
              onSelect={handleDateSelect}
              disabled={isDateDisabled}
              defaultMonth={selectedDate ? new Date(selectedDate) : undefined}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
