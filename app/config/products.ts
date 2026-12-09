export type Product = {
  slug: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  /** null = not yet verified. The UI shows "Sizes on request". */
  dimensions: string | null;
  /** Strength grade, e.g. verified test class. null until supplied. */
  grade: string | null;
  description: string;
};

/**
 * Add, remove or edit entries here. Dimensions and grades are intentionally
 * empty until the business confirms them, nothing is invented.
 */
export const products: Product[] = [
  {
    slug: "standard-fly-ash-bricks",
    name: "Fly Ash Bricks",
    category: "Standard range",
    image: "/images/brick-closeup.webp",
    alt: "Close-up of a stacked brick embossed with MHFB",
    dimensions: null,
    grade: null,
    description:
      "Machine-moulded fly ash bricks for load-bearing and partition walls in homes, shops and institutional buildings.",
  },
  {
    slug: "bulk-project-supply",
    name: "Bulk Project Supply",
    category: "Builders and contractors",
    image: "/images/pallet-mhfb.webp",
    alt: "Pallets of stacked MHFB bricks ready for supply",
    dimensions: null,
    grade: null,
    description:
      "Planned supply for larger sites. Share your quantity and delivery location to get availability and a quote.",
  },
  {
    slug: "custom-sizes-grades",
    name: "Other Sizes and Grades",
    category: "On enquiry",
    image: "/images/mixing-machine.webp",
    alt: "Mixing pan and brick-making machine under the production shed",
    dimensions: null,
    grade: null,
    description:
      "Looking for a particular size or strength grade? Tell us what your project specification needs and we will confirm what can be supplied.",
  },
];
