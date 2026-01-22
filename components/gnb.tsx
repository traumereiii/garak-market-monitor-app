"use client";

import Link from "next/link";
import { Storefront } from "@phosphor-icons/react";

// 글로벌 네비게이션 바 컴포넌트
export function GNB() {
  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <Storefront className="size-6 text-primary" />
          <span className="text-xl font-bold">가락시장 경매 모니터</span>
        </Link>
      </div>
    </header>
  );
}
