import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const postalCode = request.nextUrl.searchParams.get("postal_code");
  const countryCode = request.nextUrl.searchParams.get("country_code") || "US";

  if (!postalCode) {
    return NextResponse.json(
      { error: "postal_code is required" },
      { status: 400 }
    );
  }

  const baseUrl = process.env.INSTACART_BASE_URL;
  const apiKey = process.env.INSTACART_API_KEY;

  const url = `${baseUrl}/idp/v1/retailers?postal_code=${encodeURIComponent(postalCode)}&country_code=${encodeURIComponent(countryCode)}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json(
      { error: "Failed to fetch retailers", details: text },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}
