import type { Metadata } from "next";
import Link from "next/link";

import { IconArrowUpRight, IconLayoutGrid } from "@tabler/icons-react";

import { blockCategories } from "@/lib/blocks";

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Ready-made compositions built from ZBM UI components. Browse by category, preview them live, and copy the code into your project.",
  alternates: { canonical: "/blocks" },
};

export default function BlocksPage() {
  return (
    <>
      <header className="container flex flex-col gap-3 px-4 pt-12 pb-10 sm:px-6 sm:pt-16">
        <h1 className="text-balance font-semibold text-3xl tracking-tight sm:text-4xl">Blocks</h1>
        <p className="max-w-2xl text-balance text-muted-foreground sm:text-lg">
          Ready-made compositions built from ZBM UI components. Pick a category, preview the blocks
          live, then copy the code into your project and make it yours.
        </p>
      </header>

      <ul
        aria-label="Block categories"
        className="container grid gap-4 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-3"
      >
        {blockCategories.map((category) => (
          <li key={category.slug}>
            <Link
              className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border bg-card p-5 shadow-black/5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
              href={`/blocks/${category.slug}`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100 sm:opacity-60"
              />
              <div className="flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl border bg-muted/60 text-foreground">
                  <IconLayoutGrid className="size-5" />
                </span>
                <IconArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-semibold text-lg">{category.name}</h2>
                <p className="text-muted-foreground text-sm">
                  {category.blocks.length} {category.blocks.length === 1 ? "block" : "blocks"}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
