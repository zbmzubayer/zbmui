export const siteConfig = {
  name: "ZBM UI",
  url: "https://ui.zubayer.dev",
  description:
    "A comprehensive, accessible component library and design system built with Base UI and Tailwind CSS. Copy the code, own the components.",
  githubUrl: "https://github.com/zbmzubayer/zbmui",
  navItems: [
    { label: "Docs", href: "/docs" },
    { label: "Blocks", href: "/blocks" },
  ],
  docs: {
    pages_new: ["/docs/components/number-input"],
  },
} as const;

export type SiteConfig = typeof siteConfig;
