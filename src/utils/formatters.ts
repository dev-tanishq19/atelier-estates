export function formatPrice(price: number): string {
  const crores = price / 10000000;
  if (crores >= 1) {
    return `₹${crores.toFixed(2)} crore`;
  }
  const lakhs = price / 100000;
  return `₹${lakhs.toFixed(0)} lakh`;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString()} sq ft`;
}
