"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";

type SelectOption = { label: string; value: string };
type SelectProps = {
  "aria-label": string;
  defaultValue: string;
  name: string;
  options: SelectOption[];
};

const EMPTY_VALUE = "__all__";

export function Select({ "aria-label": ariaLabel, defaultValue, name, options }: SelectProps) {
  const [value, setValue] = useState(defaultValue || EMPTY_VALUE);

  return (
    <>
      <input type="hidden" name={name} value={value === EMPTY_VALUE ? "" : value} />
      <SelectPrimitive.Root value={value} onValueChange={setValue}>
        <SelectPrimitive.Trigger
          className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-tile border border-line bg-white px-4 text-sm text-ink focus-visible:outline-primary data-[state=open]:border-primary"
          aria-label={ariaLabel}
        >
          <SelectPrimitive.Value />
          <SelectPrimitive.Icon asChild>
            <ChevronDown size={16} className="text-muted transition-transform data-[state=open]:rotate-180" aria-hidden="true" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            className="z-30 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-tile border border-line bg-white shadow-lg"
            position="popper"
            sideOffset={6}
            collisionPadding={16}
          >
            <SelectPrimitive.Viewport className="p-1.5">
              {options.map((option) => (
                <SelectPrimitive.Item
                  className="relative flex min-h-[38px] cursor-pointer items-center rounded-md px-3 py-2 pr-8 text-sm text-ink outline-none data-[highlighted]:bg-surface data-[highlighted]:text-primary data-[state=checked]:font-semibold"
                  key={option.value || EMPTY_VALUE}
                  value={option.value || EMPTY_VALUE}
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute right-2.5 flex items-center justify-center text-primary">
                    <Check size={15} aria-hidden="true" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </>
  );
}
