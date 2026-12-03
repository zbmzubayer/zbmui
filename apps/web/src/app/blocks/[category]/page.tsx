import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { IconArrowLeft } from "@tabler/icons-react";

import { blockCategories, getBlockCategory } from "@/lib/blocks";

import { BlockViewer } from "@/components/block-viewer";

export function generateStaticParams() {
  return blockCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(props: PageProps<"/blocks/[category]">): Promise<Metadata> {
  const { category: slug } = await props.params;
  const category = getBlockCategory(slug);
  if (!category) notFound();

  return {
    title: `${category.name} blocks`,
    description: `${category.name} blocks built from ZBM UI components. Preview them live and copy the code.`,
    alternates: { canonical: `/blocks/${category.slug}` },
  };
}

export default async function BlockCategoryPage(props: PageProps<"/blocks/[category]">) {
  const { category: slug } = await props.params;
  const category = getBlockCategory(slug);
  if (!category) notFound();

  return (
    <>
      <header className="container flex flex-col gap-3 px-4 pt-10 pb-8 sm:px-6 sm:pt-14">
        <nav aria-label="Breadcrumb">
          <Link
            className="inline-flex w-fit items-center gap-1.5 text-muted-foreground text-sm transition-colors hover:text-foreground"
            href="/blocks"
          >
            <IconArrowLeft className="size-4" />
            All blocks
          </Link>
        </nav>
        <h1 className="text-balance font-semibold text-3xl tracking-tight sm:text-4xl">
          {category.name}
        </h1>
        <p className="text-muted-foreground sm:text-lg">
          {category.blocks.length} {category.blocks.length === 1 ? "block" : "blocks"}
        </p>
      </header>

      <div className="container flex flex-col gap-10 px-4 pb-16 sm:px-6">
        {category.blocks.map((block) => (
          <article
            aria-labelledby={`${block.name}-title`}
            className="scroll-mt-(--header-height)"
            id={block.name}
            key={block.name}
          >
            <h2 className="font-semibold text-xl" id={`${block.name}-title`}>
              {block.title}
            </h2>
            <p className="mt-1 max-w-2xl text-muted-foreground text-sm">{block.description}</p>

            <BlockViewer block={block} />
          </article>
        ))}
      </div>
    </>
  );
}
