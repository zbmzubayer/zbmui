"use client";

import { useMemo, useState } from "react";

import { IconChevronRight, IconFile, IconFolder, IconFolderOpen } from "@tabler/icons-react";

import { cn } from "@/lib/cn";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

import { getIconForLanguageExtension } from "@/components/icons";

export type BlockViewerFile = {
  /** Install path shown in the tree, e.g. `components/b-data-table-1/columns.tsx`. */
  path: string;
  /** Pre-rendered (server) code for this file. */
  content: React.ReactNode;
};

type TreeNode =
  | { type: "file"; name: string; path: string }
  | { type: "folder"; name: string; path: string; children: TreeNode[] };

const KNOWN_EXTENSIONS = new Set(["css", "json", "js", "ts", "jsx", "tsx"]);

function buildTree(paths: string[]): TreeNode[] {
  const root: TreeNode[] = [];

  for (const path of paths) {
    const segments = path.split("/");
    let level = root;

    segments.forEach((name, index) => {
      const fullPath = segments.slice(0, index + 1).join("/");
      if (index === segments.length - 1) {
        level.push({ type: "file", name, path: fullPath });
        return;
      }

      let folder = level.find(
        (node): node is Extract<TreeNode, { type: "folder" }> =>
          node.type === "folder" && node.name === name
      );
      if (!folder) {
        folder = { type: "folder", name, path: fullPath, children: [] };
        level.push(folder);
      }
      level = folder.children;
    });
  }

  const sort = (nodes: TreeNode[]) => {
    nodes.sort((a, b) =>
      a.type === b.type ? a.name.localeCompare(b.name) : a.type === "folder" ? -1 : 1
    );
    for (const node of nodes) {
      if (node.type === "folder") {
        sort(node.children);
      }
    }
  };
  sort(root);

  return root;
}

function FileIcon({ name }: { name: string }) {
  const extension = name.split(".").pop() ?? "";
  return KNOWN_EXTENSIONS.has(extension) ? (
    getIconForLanguageExtension(extension)
  ) : (
    <IconFile className="size-4" />
  );
}

function TreeItems({
  nodes,
  depth,
  activePath,
  onSelect,
}: {
  nodes: TreeNode[];
  depth: number;
  activePath: string;
  onSelect: (path: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-0.5">
      {nodes.map((node) => {
        const indent = { paddingInlineStart: `${depth * 0.75 + 0.5}rem` };

        if (node.type === "folder") {
          return (
            <li key={node.path}>
              <Collapsible defaultOpen>
                <CollapsibleTrigger
                  className="group flex w-full items-center gap-1.5 rounded-md py-1.5 pe-2 text-left text-code-foreground/80 text-sm outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring"
                  style={indent}
                >
                  <IconChevronRight className="size-3.5 shrink-0 transition-transform group-data-panel-open:rotate-90" />
                  <IconFolder className="size-4 shrink-0 group-data-panel-open:hidden" />
                  <IconFolderOpen className="hidden size-4 shrink-0 group-data-panel-open:block" />
                  <span className="truncate">{node.name}</span>
                </CollapsibleTrigger>
                <CollapsiblePanel>
                  <TreeItems
                    activePath={activePath}
                    depth={depth + 1}
                    nodes={node.children}
                    onSelect={onSelect}
                  />
                </CollapsiblePanel>
              </Collapsible>
            </li>
          );
        }

        const active = node.path === activePath;
        return (
          <li key={node.path}>
            <button
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1.5 pe-2 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-accent font-medium text-foreground"
                  : "text-code-foreground/80 hover:bg-accent/60"
              )}
              onClick={() => onSelect(node.path)}
              style={{ paddingInlineStart: `${depth * 0.75 + 0.5 + 1.125}rem` }}
              type="button"
            >
              <span className="shrink-0 [&_svg]:size-4">
                <FileIcon name={node.name} />
              </span>
              <span className="truncate">{node.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function BlockCodeViewer({
  files,
  defaultPath,
}: {
  files: BlockViewerFile[];
  defaultPath?: string;
}) {
  const tree = useMemo(() => buildTree(files.map((file) => file.path)), [files]);
  const [activePath, setActivePath] = useState(defaultPath ?? files[0]?.path ?? "");
  const active = files.find((file) => file.path === activePath) ?? files[0];

  return (
    <div className="grid md:grid-cols-[14rem_minmax(0,1fr)]">
      <nav
        aria-label="Block files"
        className="max-h-56 overflow-y-auto border-b p-2 md:max-h-112.5 md:border-r md:border-b-0"
      >
        <TreeItems
          activePath={active?.path ?? ""}
          depth={0}
          nodes={tree}
          onSelect={setActivePath}
        />
      </nav>
      <div className="min-w-0">{active?.content}</div>
    </div>
  );
}
