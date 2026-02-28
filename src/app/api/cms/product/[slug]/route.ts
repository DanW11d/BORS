import { NextRequest, NextResponse } from "next/server";
import { parseLocale } from "@/cms/sanity/locale";
import { getProductBySlugFromCms } from "@/cms/sanity/repository";

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, context: RouteProps) {
  const locale = parseLocale(request.nextUrl.searchParams.get("locale"));
  const { slug } = await context.params;
  const result = await getProductBySlugFromCms(slug, locale);

  return NextResponse.json(result);
}
