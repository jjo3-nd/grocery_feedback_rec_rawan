"use client";

import { useState } from "react";
import StoreSelector from "@/components/StoreSelector";
import GroceryList from "@/components/GroceryList";
import ShoppingListActions from "@/components/ShoppingListActions";
import { GroceryItem, Retailer } from "@/types";

export default function Home() {
  const [retailers, setRetailers] = useState<Retailer[]>([]);
  const [selectedRetailers, setSelectedRetailers] = useState<Retailer[]>([]);
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchRetailers = async (postalCode: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/retailers?postal_code=${encodeURIComponent(postalCode)}&country_code=US`
      );
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to fetch retailers");
      }
      const data = await res.json();
      setRetailers(data.retailers || []);
      setSelectedRetailers([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setRetailers([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-5">
          <h1 className="text-2xl font-bold text-gray-900">Grocery List</h1>
          <p className="text-sm text-gray-500 mt-1">
            Build your list, pick your stores, and shop on Instacart
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <StoreSelector
          retailers={retailers}
          selectedRetailers={selectedRetailers}
          onRetailersChange={setSelectedRetailers}
          onSearch={searchRetailers}
          loading={loading}
        />

        <GroceryList items={items} onItemsChange={setItems} />

        <ShoppingListActions
          items={items}
          selectedRetailers={selectedRetailers}
        />
      </div>
    </main>
  );
}
