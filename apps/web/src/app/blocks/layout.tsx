import { SiteFooter } from "@/layouts/site-footer";

export default function BlocksLayout({ children }: LayoutProps<"/blocks">) {
  return (
    <div className="flex min-h-[calc(100svh-var(--header-height))] flex-col">
      <main className="flex-1">{children}</main>
      <div className="border-t">
        <SiteFooter className="container px-4 py-10 sm:px-6" />
      </div>
    </div>
  );
}
