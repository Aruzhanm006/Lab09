import { useMemo, useState } from "react";
import { generateItems } from "../utils/generateItems";

interface RegularListProps {
  itemCount: number;
}

export function RegularList({ itemCount }: RegularListProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  const items = useMemo(() => {
    const generated = generateItems(itemCount);
    if (sortOrder) {
      return generated.sort((a, b) => {
        const comparison = a.title.localeCompare(b.title);
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }
    return generated;
  }, [itemCount, sortOrder]);

  console.log("RegularList render");

  return (
    <div>
      <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
        Sort {sortOrder === 'asc' ? 'Z-A' : 'A-Z'}
      </button>
      <div style={{ maxHeight: 400, overflowY: 'auto' }}>
        {items.map((item) => (
          <div key={item.id} style={{ borderBottom: "1px solid gray" }}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}