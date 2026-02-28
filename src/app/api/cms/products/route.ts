import { NextRequest, NextResponse } from "next/server";
import { parseLocale } from "@/cms/sanity/locale";
import { getFeaturedProductsFromCms, getProducts } from "@/cms/sanity/repository";

export async function GET(request: NextRequest) {
  const locale = parseLocale(request.nextUrl.searchParams.get("locale"));
  const featuredOnly = request.nextUrl.searchParams.get("featured") === "1";

  const result = featuredOnly
    ? await getFeaturedProductsFromCms(locale)
    : await getProducts(locale);

  return NextResponse.json(result);
}
