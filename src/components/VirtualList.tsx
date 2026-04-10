import { useMemo, useState, useEffect } from "react";
import { List } from "react-window";
import { generateItems } from "../utils/generateItems";

interface VirtualListProps {
  itemCount: number;
}

export function VirtualList({ itemCount }: VirtualListProps) {
  const [filter, setFilter] = useState("");
  const [debouncedFilter, setDebouncedFilter] = useState("");
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilter(filter);
    }, 300);
    return () => clearTimeout(timer);
  }, [filter]);

  const items = useMemo(() => generateItems(itemCount), [itemCount]);

  const filtered = useMemo(() => {
    const start = performance.now();
    let result = items.filter((item) =>
      item.title.toLowerCase().includes(debouncedFilter.toLowerCase())
    );
    if (sortOrder) {
      result = result.sort((a, b) => {
        const comparison = a.title.localeCompare(b.title);
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }
    const end = performance.now();
    console.log(`VirtualList filter/sort time: ${end - start} ms`);
    return result;
  }, [items, debouncedFilter, sortOrder]);

  return (
    <div>
      <input
        placeholder="Search..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
        Sort {sortOrder === 'asc' ? 'Z-A' : 'A-Z'}
      </button>

      <p>
        Showing {filtered.length} of {items.length}
      </p>

      <List
        rowCount={filtered.length}
        rowHeight={80}
        style={{ height: 400, width: '100%' }}
        rowProps={{}}
        rowComponent={({ index, style }) => {
          const item = filtered[index];

          return (
            <div style={style}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          );
        }}
      />
    </div>
  );
}