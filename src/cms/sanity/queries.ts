export const homePageQuery = `
*[_type == "homePage"][0]{
  heroEyebrow,
  heroTitle,
  heroDescription,
  heroCtaLabel,
  introTitle,
  introDescription,
  introButton,
  quote,
  featuredTitle,
  featuredDescription,
  lookbookPreviewTitle,
  lookbookPreviewDescription,
  valuesTitle,
  valueCraft,
  valueBelarus,
  valueStyle,
  valueExclusive,
  newsletterTitle,
  newsletterPlaceholder,
  newsletterButton
}
`;

export const productsQuery = `
*[_type == "product"] | order(order asc, _createdAt asc) {
  "id": coalesce(string(order), _id),
  "slug": slug.current,
  category,
  title,
  story,
  description,
  highlights,
  materials,
  fit,
  care,
  palette,
  featured,
  order,
  "primaryImageUrl": primaryImage.asset->url,
  "secondaryImageUrl": secondaryImage.asset->url
}
`;

export const productBySlugQuery = `
*[_type == "product" && slug.current == $slug][0] {
  "id": coalesce(string(order), _id),
  "slug": slug.current,
  category,
  title,
  story,
  description,
  highlights,
  materials,
  fit,
  care,
  palette,
  featured,
  order,
  "primaryImageUrl": primaryImage.asset->url,
  "secondaryImageUrl": secondaryImage.asset->url
}
`;

export const lookbookFramesQuery = `
*[_type == "lookbookFrame"] | order(order asc, _createdAt asc) {
  "id": _id,
  title,
  subtitle,
  order,
  "imageUrl": image.asset->url
}
`;
