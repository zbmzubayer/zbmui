"use client";

import { useState } from "react";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  createComboboxItems,
} from "@/registry/default/ui/combobox";

const users = [
  { id: "usr_01", name: "Olivia Martin" },
  { id: "usr_02", name: "Jackson Lee" },
  { id: "usr_03", name: "Isabella Nguyen" },
  { id: "usr_04", name: "William Kim" },
  { id: "usr_05", name: "Sofia Davis" },
  { id: "usr_06", name: "Liam Johnson" },
];

// `getValue` is what gets selected; `getLabel` is used for the input text and filtering.
const items = createComboboxItems(users, {
  getValue: (user) => user.id,
  getLabel: (user) => user.name,
});

export function ComboboxDemo() {
  const [userId, setUserId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <Combobox items={items} value={userId} onValueChange={setUserId}>
        <label htmlFor="assignee-combobox">Assignee</label>
        <ComboboxInput
          id="assignee-combobox"
          placeholder="Select a user…"
          showClear
          inputGroupProps={{ className: "w-fit" }}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No users found.</ComboboxEmpty>
          <ComboboxList>
            {(user: (typeof users)[number]) => (
              <ComboboxItem key={user.id} value={user.id}>
                {user.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <p className="text-muted-foreground text-sm">Selected ID: {userId ?? "none"}</p>
    </div>
  );
}
