import { Index } from "@/registry/__index__";

export type Block = {
  /** Registry item name, also the section anchor (`/blocks/<category>#<name>`). */
  name: string;
  title: string;
  description: string;
  /** Display name of the category, e.g. "Data table". */
  category: string;
  component: React.ComponentType;
  /** Source files shown in the Code tab, relative to the web root. */
  files: string[];
};

export type BlockCategory = {
  /** URL slug, e.g. `data-table`. */
  slug: string;
  name: string;
  blocks: Block[];
};

function humanize(slug: string) {
  const text = slug.replace(/-/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Every `registry:block` item in the generated registry index. */
export const blocks: Block[] = Object.values(Index)
  .filter((item) => item.type === "registry:block")
  .map((item) => ({
    name: item.name,
    title: item.title ?? humanize(item.name),
    description: item.description,
    category: humanize(item.categories?.[0] ?? "other"),
    component: item.component,
    files: item.files.map((file: { path: string }) => file.path),
  }));

export function categorySlug(category: string) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const blockCategories: BlockCategory[] = Object.values(
  blocks.reduce<Record<string, BlockCategory>>((acc, block) => {
    const slug = categorySlug(block.category);
    acc[slug] ??= { slug, name: block.category, blocks: [] };
    acc[slug].blocks.push(block);
    return acc;
  }, {})
);

export function getBlockCategory(slug: string) {
  return blockCategories.find((category) => category.slug === slug);
}
