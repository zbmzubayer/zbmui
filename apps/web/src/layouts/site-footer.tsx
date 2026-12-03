import Link from "next/link";

import { IconBrandGithub } from "@tabler/icons-react";

import { siteConfig } from "@/config/site-config";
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
      <div className="flex items-center gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} ZBM ui. All rights reserved.
        </p>
        <Link
          aria-label="GitHub repository"
          className="text-muted-foreground transition-colors hover:text-foreground"
          href={siteConfig.githubUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <IconBrandGithub className="size-5" />
        </Link>
      </div>
    </footer>
  );
}
