import React from "react";

export default function MenuButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      aria-label="Open menu"
      type="button"
      className="flex h-8 w-8 appearance-none flex-col items-center justify-center gap-[3px] bg-transparent p-0 border-0 shadow-none outline-none ring-0 rounded-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
      {...props}
    >
      <span className="block h-px w-[18px] bg-[#172019]" />
      <span className="block h-px w-[18px] bg-[#172019]" />
      <span className="block h-px w-[18px] bg-[#172019]" />
    </button>
  );
}
