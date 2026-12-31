import { unsplash } from "@/lib/utils";

export type CategorySlug =
  | "men"
  | "women"
  | "shoes"
  | "bags"
  | "beauty"
  | "accessories";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "men",
    name: "Men",
    blurb: "Street-ready tees, denim & jackets",
    image: unsplash("1617137968427-85924c800a22", 900),
  },
  {
    slug: "women",
    name: "Women",
    blurb: "Dresses, sets & statement pieces",
    image: unsplash("1509631179647-0177331693ae", 900),
  },
  {
    slug: "shoes",
    name: "Shoes",
    blurb: "Sneakers & everyday kicks",
    image: unsplash("1542291026-7eec264c27ff", 900),
  },
  {
    slug: "bags",
    name: "Bags",
    blurb: "Handbags, crossbody & backpacks",
    image: unsplash("1548036328-c9fa89d128fa", 900),
  },
  {
    slug: "beauty",
    name: "Beauty",
    blurb: "Makeup & signature fragrances",
    image: unsplash("1596462502278-27bfdc403348", 900),
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "Watches, shades & jewellery",
    image: unsplash("1523275335684-37898b6baf30", 900),
  },
];

export const CATEGORY_SLUGS = categories.map((c) => c.slug);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
