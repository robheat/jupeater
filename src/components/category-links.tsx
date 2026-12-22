import Link from "next/link";

import type { RestaurantCategory } from "@/lib/restaurant-categories";

export function CategoryLinks({ categories }: { categories: RestaurantCategory[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/categories/${category.slug}`}
          className="rounded-full border border-teal-900/20 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-teal-900"
        >
          {category.keyword}
        </Link>
      ))}
    </div>
  );
}
