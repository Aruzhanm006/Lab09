export interface Item {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
}

export function generateItems(count: number): Item[] {
  const categories = ["Tech", "Science", "Business"];

  const items: Item[] = [];

  for (let i = 0; i < count; i++) {
    const randomDays = Math.floor(Math.random() * 365);
    const date = new Date();
    date.setDate(date.getDate() - randomDays);
    
    items.push({
      id: i,
      title: `Item ${i + 1}`,
      description: `Description ${i + 1}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      date: date.toISOString().split('T')[0],
    });
  }

  return items;
}