import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { VirtualList } from "./components/VirtualList";
import { RegularList } from "./components/RegularList";
import './App.css';

function App() {
  const [itemCount, setItemCount] = useState(10000);

  return (
    <div className="app">
      <h1>Performance Lab</h1>

      <div className="controls">
        <label>
          Item Count:
          <select value={itemCount} onChange={(e) => setItemCount(Number(e.target.value))}>
            <option value={1000}>1000</option>
            <option value={5000}>5000</option>
            <option value={10000}>10000</option>
            <option value={50000}>50000</option>
          </select>
        </label>
      </div>

      <Dashboard />

      <div className="lists">
        <div className="list-section">
          <h2>Virtual List (быстро)</h2>
          <VirtualList itemCount={itemCount} />
        </div>

        <div className="list-section">
          <h2>Regular List (медленно)</h2>
          <RegularList itemCount={itemCount} />
        </div>
      </div>
    </div>
  );
}

export default App;