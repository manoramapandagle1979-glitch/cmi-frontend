import * as React from "react";

type InputProps = React.ComponentProps<"input">;

export function Input({ className = "", ...props }: InputProps) {
  return <input className={`ui-input ${className}`.trim()} {...props} />;
}
