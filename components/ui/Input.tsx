import * as React from "react";

type InputProps = React.ComponentProps<"input">;

const base =
  "w-full min-h-[50px] rounded-tile border border-line bg-white px-4 text-sm text-ink placeholder:text-muted-light focus-visible:outline-primary";

export function Input({ className = "", ...props }: InputProps) {
  return <input className={`${base} ${className}`.trim()} {...props} />;
}
