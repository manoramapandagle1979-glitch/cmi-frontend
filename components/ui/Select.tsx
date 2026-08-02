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
        <SelectPrimitive.Trigger className="ui-select-trigger" aria-label={ariaLabel}>
          <SelectPrimitive.Value />
          <SelectPrimitive.Icon asChild>
            <ChevronDown size={16} aria-hidden="true" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content className="ui-select-content" position="popper" sideOffset={6} collisionPadding={16}>
            <SelectPrimitive.Viewport className="ui-select-viewport">
              {options.map((option) => (
                <SelectPrimitive.Item
                  className="ui-select-item"
                  key={option.value || EMPTY_VALUE}
                  value={option.value || EMPTY_VALUE}
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="ui-select-indicator">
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
