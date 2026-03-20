"use client";

import { useState } from "react";
import { GroceryItem, Retailer } from "@/types";

interface ShoppingListActionsProps {
  items: GroceryItem[];
  selectedRetailers: Retailer[];
}

export default function ShoppingListActions({
  items,
  selectedRetailers,
}: ShoppingListActionsProps) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<
    { retailerName: string; url: string }[]
  >([]);
  const [error, setError] = useState("");

  const generateShoppingLinks = async () => {
    if (items.length === 0) return;

    setLoading(true);
    setError("");
    setResults([]);

    const retailers =
      selectedRetailers.length > 0
        ? selectedRetailers
        : [{ retailer_key: "", name: "All Stores", retailer_logo_url: "" }];

    const newResults: { retailerName: string; url: string }[] = [];

    for (const retailer of retailers) {
      try {
        const res = await fetch("/api/shopping-list", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: "My Grocery List",
            items: items.map((item) => ({
              name: item.name,
              quantity: item.quantity,
              unit: item.unit,
              filters: item.filters,
            })),
            retailerKey: retailer.retailer_key || undefined,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to create shopping list");
        }

        const data = await res.json();
        newResults.push({
          retailerName: retailer.name,
          url: data.products_link_url,
        });
      } catch (err) {
        setError(
          `Error for ${retailer.name}: ${err instanceof Error ? err.message : "Unknown error"}`
        );
      }
    }

    setResults(newResults);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Generate Shopping Links
      </h2>

      <p className="text-sm text-gray-500 mb-4">
        Create Instacart shopping links for your grocery list.
        {selectedRetailers.length > 0
          ? ` Links will be generated for ${selectedRetailers.length} selected store(s).`
          : " Search for stores above to generate store-specific links."}
      </p>

      <button
        onClick={generateShoppingLinks}
        disabled={loading || items.length === 0}
        className="w-full px-5 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading
          ? "Generating..."
          : `Generate Shopping Link${selectedRetailers.length > 1 ? "s" : ""}`}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-4 space-y-3">
          {results.map((result, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
            >
              <span className="text-sm font-medium text-gray-800">
                {result.retailerName}
              </span>
              <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
              >
                Shop on Instacart
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
