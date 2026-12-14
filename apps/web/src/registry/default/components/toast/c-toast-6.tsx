"use client";

import { Button } from "@/registry/default/ui/button";
import { toastManager } from "@/registry/default/ui/toast";

export function ToastDemo() {
  return (
    <Button
      onClick={() => {
        toastManager.add({
          description: "Monday, January 3rd at 6:00pm",
          title: "Event has been created",
          type: "info",
          showCloseButton: true,
        });
      }}
      variant="outline"
    >
      Default Toast
    </Button>
  );
}
