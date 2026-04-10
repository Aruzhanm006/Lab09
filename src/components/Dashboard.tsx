import { useState } from "react";
import { UserCard } from "./UserCard";
import { AnalyticsChart } from "./AnalyticsChart";
import { ParentComponent } from "./Button";

export function Dashboard() {
  const [count, setCount] = useState(0);

  const user = {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
  };

  const items = ["item1", "item2", "item3"];

  return (
    <div>
      <h1>Dashboard (count: {count})</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <UserCard user={user} />
      <AnalyticsChart items={items} />
      <ParentComponent />
    </div>
  );
}