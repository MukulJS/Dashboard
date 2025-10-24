import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import { cards } from "../data/mock";
import { useState } from "react";

export default function Dashboard() {
  const [query, setQuery] = useState("");

  const filteredCards = cards.filter(card =>
    card.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="p-6">
          {/* Search bar */}
          <input
            type="text"
            placeholder="Search cards..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-2 border rounded mb-6"
          />
          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCards.map(card => (
              <Card key={card.id} title={card.title} description={card.description} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
