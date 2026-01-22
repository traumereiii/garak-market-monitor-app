// 가격 포맷팅 (원화)
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(price);
}

// 거래량 포맷팅 (한국어 단위)
export function formatVolume(volume: number): string {
  if (volume >= 1000000) {
    return `${(volume / 1000000).toFixed(1)}백만`;
  }
  if (volume >= 10000) {
    return `${(volume / 10000).toFixed(1)}만`;
  }
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}천`;
  }
  return volume.toLocaleString("ko-KR");
}

// 금액 포맷팅 (억 단위)
export function formatAmount(amount: number): string {
  if (amount >= 100000000) {
    return `${(amount / 100000000).toFixed(1)}억`;
  }
  if (amount >= 10000000) {
    return `${(amount / 10000000).toFixed(1)}천만`;
  }
  if (amount >= 10000) {
    return `${(amount / 10000).toFixed(0)}만`;
  }
  return amount.toLocaleString("ko-KR");
}

// 변동률 포맷팅
export function formatChangePercent(change: number): string {
  const sign = change > 0 ? "+" : "";
  return `${sign}${change.toFixed(1)}%`;
}
