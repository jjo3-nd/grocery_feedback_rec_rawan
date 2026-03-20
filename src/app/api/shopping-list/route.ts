import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, items, retailerKey } = body;

  if (!title || !items || items.length === 0) {
    return NextResponse.json(
      { error: "title and items are required" },
      { status: 400 }
    );
  }

  const baseUrl = process.env.INSTACART_BASE_URL;
  const apiKey = process.env.INSTACART_API_KEY;

  const lineItems = items.map(
    (item: { name: string; quantity?: number; unit?: string; filters?: { brand_filters?: string[]; health_filters?: string[] } }) => ({
      name: item.name,
      display_text: item.name,
      line_item_measurements: [
        {
          quantity: item.quantity || 1,
          unit: item.unit || "each",
        },
      ],
      ...(item.filters && { filters: item.filters }),
    })
  );

  const payload: Record<string, unknown> = {
    title,
    line_items: lineItems,
    link_type: "shopping_list",
  };

  let url = `${baseUrl}/idp/v1/products/products_link`;
  if (retailerKey) {
    url += `?retailer_key=${encodeURIComponent(retailerKey)}`;
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json(
      { error: "Failed to create shopping list", details: text },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}
