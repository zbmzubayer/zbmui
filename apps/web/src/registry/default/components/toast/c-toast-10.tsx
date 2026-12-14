"use client";

import { useRef } from "react";

import { IconCheck, IconCopy } from "@tabler/icons-react";

import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard";
import { Button } from "@/registry/default/ui/button";
import { anchoredToastManager } from "@/registry/default/ui/toast";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@/registry/default/ui/tooltip";

export function ToastDemo() {
  const copyButtonRef = useRef<HTMLButtonElement>(null);
  const toastTimeout = 2000;
  const { copyToClipboard, isCopied } = useCopyToClipboard({
    onCopy: () => {
      if (copyButtonRef.current) {
        anchoredToastManager.add({
          title: "Copied!",
          tooltipStyle: true,
          timeout: toastTimeout,
          positionerProps: {
            anchor: copyButtonRef.current,
          },
        });
      }
    },
    timeout: toastTimeout,
  });

  function handleCopy() {
    const url = "https://ui.zubayer.dev";
    copyToClipboard(url);
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label="Copy link"
            size="icon"
            variant="outline"
            disabled={isCopied}
            onClick={handleCopy}
            ref={copyButtonRef}
          />
        }
      >
        {isCopied ? <IconCheck /> : <IconCopy />}
      </TooltipTrigger>
      <TooltipPopup>
        <p>Copy to clipboard</p>
      </TooltipPopup>
    </Tooltip>
  );
}
