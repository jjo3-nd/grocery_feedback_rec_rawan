"use client";

import { useState } from "react";
import { Retailer } from "@/types";

interface StoreSelectorProps {
  retailers: Retailer[];
  selectedRetailers: Retailer[];
  onRetailersChange: (retailers: Retailer[]) => void;
  onSearch: (postalCode: string) => void;
  loading: boolean;
}

export default function StoreSelector({
  retailers,
  selectedRetailers,
  onRetailersChange,
  onSearch,
  loading,
}: StoreSelectorProps) {
  const [postalCode, setPostalCode] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (postalCode.trim()) {
      onSearch(postalCode.trim());
    }
  };

  const toggleRetailer = (retailer: Retailer) => {
    const isSelected = selectedRetailers.some(
      (r) => r.retailer_key === retailer.retailer_key
    );
    if (isSelected) {
      onRetailersChange(
        selectedRetailers.filter(
          (r) => r.retailer_key !== retailer.retailer_key
        )
      );
    } else {
      onRetailersChange([...selectedRetailers, retailer]);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Find Nearby Stores
      </h2>

      <form onSubmit={handleSearch} className="flex gap-3 mb-5">
        <input
          type="text"
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
          placeholder="Enter zip code (e.g. 10001)"
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
        />
        <button
          type="submit"
          disabled={loading || !postalCode.trim()}
          className="px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {retailers.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 mb-3">
            Select your preferred stores ({selectedRetailers.length} selected)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {retailers.map((retailer) => {
              const isSelected = selectedRetailers.some(
                (r) => r.retailer_key === retailer.retailer_key
              );
              return (
                <button
                  key={retailer.retailer_key}
                  onClick={() => toggleRetailer(retailer)}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {retailer.retailer_logo_url && (
                    <img
                      src={retailer.retailer_logo_url}
                      alt={retailer.name}
                      className="w-8 h-8 rounded object-contain"
                    />
                  )}
                  <span className="text-sm font-medium text-gray-800 truncate">
                    {retailer.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
