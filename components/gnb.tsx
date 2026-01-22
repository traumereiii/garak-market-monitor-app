"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Storefront, SquaresFour, ListDashes } from "@phosphor-icons/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

// 가격조회 서브메뉴 항목
const PRICE_MENU_ITEMS = [
  {
    href: "/category",
    title: "카테고리별 조회",
    description: "채소류, 과일류, 수산물, 축산물 카테고리별 시세 조회",
    icon: SquaresFour,
  },
  {
    href: "/products",
    title: "품목별 조회",
    description: "개별 품목의 상세 시세 및 거래 정보 조회",
    icon: ListDashes,
  },
];

// 리스트 아이템 컴포넌트
function ListItem({
  href,
  title,
  description,
  icon: Icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="flex items-center gap-3">
            <div className="shrink-0 text-muted-foreground">
              <Icon className="size-5" weight="duotone" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-sm font-medium leading-none">{title}</div>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {description}
              </p>
            </div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

// 글로벌 네비게이션 바 컴포넌트
export function GNB() {
  const pathname = usePathname();
  const isPriceMenuActive = pathname.startsWith("/category") || pathname.startsWith("/products");

  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center gap-8">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Storefront className="size-6 text-primary" weight="duotone" />
          <span className="text-xl font-bold">가락시장 경매 모니터</span>
        </Link>

        {/* 네비게이션 메뉴 (왼쪽 정렬) */}
        <NavigationMenu>
          <NavigationMenuList>
            {/* 가격조회 - 드롭다운 메뉴 */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(isPriceMenuActive && "bg-accent text-accent-foreground")}
              >
                가격조회
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-1 p-2">
                  {PRICE_MENU_ITEMS.map((item) => (
                    <ListItem
                      key={item.href}
                      href={item.href}
                      title={item.title}
                      description={item.description}
                      icon={item.icon}
                    />
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
