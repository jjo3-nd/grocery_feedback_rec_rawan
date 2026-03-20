"use client";

import { useState } from "react";
import { GroceryItem, HealthFilter, HEALTH_FILTERS, UNITS } from "@/types";

interface GroceryListProps {
  items: GroceryItem[];
  onItemsChange: (items: GroceryItem[]) => void;
}

export default function GroceryList({ items, onItemsChange }: GroceryListProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState("each");
  const [selectedFilters, setSelectedFilters] = useState<HealthFilter[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newItem: GroceryItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      quantity,
      unit,
      ...(selectedFilters.length > 0 && {
        filters: { health_filters: selectedFilters },
      }),
    };

    onItemsChange([...items, newItem]);
    setName("");
    setQuantity(1);
    setUnit("each");
    setSelectedFilters([]);
  };

  const removeItem = (id: string) => {
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const toggleFilter = (filter: HealthFilter) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Grocery List ({items.length} items)
      </h2>

      <form onSubmit={addItem} className="mb-5">
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Add item (e.g. Organic Bananas)"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
          />
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
            className="w-20 px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
          >
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!name.trim()}
            className="px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Add
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="text-sm text-green-600 hover:text-green-700 font-medium"
        >
          {showFilters ? "Hide filters" : "Add dietary filters"}
        </button>

        {showFilters && (
          <div className="flex flex-wrap gap-2 mt-2">
            {HEALTH_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => toggleFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedFilters.includes(filter)
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                }`}
              >
                {filter.replace(/_/g, " ")}
              </button>
            ))}
          </div>
        )}
      </form>

      {items.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">
          Your grocery list is empty. Add items above to get started.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between py-3"
            >
              <div>
                <span className="text-sm font-medium text-gray-800">
                  {item.name}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  {item.quantity} {item.unit}
                </span>
                {item.filters?.health_filters &&
                  item.filters.health_filters.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {item.filters.health_filters.map((f) => (
                        <span
                          key={f}
                          className="px-2 py-0.5 bg-green-50 text-green-600 text-xs rounded-full"
                        >
                          {f.replace(/_/g, " ")}
                        </span>
                      ))}
                    </div>
                  )}
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
