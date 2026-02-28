import { NextRequest, NextResponse } from "next/server";
import { parseLocale } from "@/cms/sanity/locale";
import { getHomeContent } from "@/cms/sanity/repository";

export async function GET(request: NextRequest) {
  const locale = parseLocale(request.nextUrl.searchParams.get("locale"));
  const result = await getHomeContent(locale);

  return NextResponse.json(result);
}
