import type { Block } from "@/lib/blocks";

import { BlockCodeViewer, type BlockViewerFile } from "@/components/block-code-viewer";
import { ComponentPreviewTabs } from "@/components/component-preview-tabs";
import { ComponentSource } from "@/components/component-source";

/** Where the file is installed, e.g. `components/b-data-table-1/columns.tsx`. */
function treePath(file: string) {
  return `components/${file.split("/").slice(5).join("/")}`;
}

export function BlockViewer({ block }: { block: Block }) {
  const files: BlockViewerFile[] = block.files.map((file) => ({
    path: treePath(file),
    content: <ComponentSource collapsible={false} src={file} title={treePath(file)} />,
  }));

  const mainFile = block.files.find((file) => file.endsWith(`/${block.name}.tsx`));

  return (
    <ComponentPreviewTabs
      align="start"
      className="mt-4 mb-0"
      component={
        <div className="w-full min-w-0">
          <block.component />
        </div>
      }
      source={
        <BlockCodeViewer defaultPath={mainFile ? treePath(mainFile) : undefined} files={files} />
      }
    />
  );
}
