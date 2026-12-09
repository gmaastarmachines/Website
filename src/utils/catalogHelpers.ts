import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductCategorySlug,
  type ProductModel,
} from '../data/catalog';
import {type SocialProfile} from '../data/company';

export function getCategoryBySlug(
  slug: string | null | undefined,
  categories: ProductCategory[] = PRODUCT_CATEGORIES,
): ProductCategory | undefined {
  if (!slug) return undefined;
  return categories.find((category) => category.id === slug);
}

export function getProductsByCategory(
  categoryId: ProductCategorySlug,
  products: ProductModel[] = PRODUCTS,
): ProductModel[] {
  return products.filter((product) => product.categoryId === categoryId);
}

export function getActiveSocialLinks(profiles: SocialProfile[]): SocialProfile[] {
  return profiles.filter((profile) => Boolean(profile.url));
}

export function getEnquiryProductOptions(
  categories: ProductCategory[] = PRODUCT_CATEGORIES,
): string[] {
  return [...categories.map((category) => category.name), 'General Manufacturing Enquiry'];
}
