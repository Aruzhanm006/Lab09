import { useMemo } from "react";

interface Props {
  items: string[];
}

function calculate(items: string[]) {
  console.log("Calculating...");

  let result = 0;
  for (let i = 0; i < 10000000; i++) {
    result += Math.sqrt(i);
  }

  return result + items.length;
}

export function AnalyticsChart({ items }: Props) {
  const value = useMemo(() => calculate(items), [items]);

  console.log("Analytics render");

  return (
    <div>
      <h3>Analytics</h3>
      <p>{value}</p>
    </div>
  );
}