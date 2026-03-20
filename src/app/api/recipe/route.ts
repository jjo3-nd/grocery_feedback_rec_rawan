import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, ingredients, servings, cookingTime, instructions, retailerKey } = body;

  if (!title || !ingredients || ingredients.length === 0) {
    return NextResponse.json(
      { error: "title and ingredients are required" },
      { status: 400 }
    );
  }

  const baseUrl = process.env.INSTACART_BASE_URL;
  const apiKey = process.env.INSTACART_API_KEY;

  const ingredientItems = ingredients.map(
    (item: { name: string; quantity?: number; unit?: string }) => ({
      name: item.name,
      display_text: item.name,
      measurements: [
        {
          quantity: item.quantity || 1,
          unit: item.unit || "each",
        },
      ],
    })
  );

  const payload: Record<string, unknown> = {
    title,
    ingredients: ingredientItems,
    ...(servings && { servings }),
    ...(cookingTime && { cooking_time: cookingTime }),
    ...(instructions && { instructions }),
  };

  let url = `${baseUrl}/idp/v1/products/recipe`;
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
      { error: "Failed to create recipe", details: text },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}
