import Link from "next/link";

import { SiteLogo } from "@/layouts/site-logo";
import { cn } from "@/lib/cn";

export function SiteFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer className={cn("flex items-end justify-between", className)} {...props}>
      <div>
        <SiteLogo />
        <p className="text-muted-foreground text-sm">
          Built by the{" "}
          <Link
            href="https://zubayer.dev"
            target="_blank"
            rel="me noopener noreferrer"
            className="underline underline-offset-4 hover:text-primary"
          >
            ZBM
          </Link>
          .
        </p>
      </div>
      <p className="text-muted-foreground text-sm">
        © {new Date().getFullYear()} ZBM ui. All rights reserved.
      </p>
    </footer>
  );
}
