"use client";

import { type ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AnimatedButtonProps = ComponentProps<typeof Button>;

export function AnimatedButton({ className, ...props }: AnimatedButtonProps) {
  return (
    <Button
      className={cn(
        "transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none",
        className,
      )}
      {...props}
    />
  );
}
