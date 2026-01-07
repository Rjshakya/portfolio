import { cn } from "@/lib/utils";

export const BoxSeparator = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(`h-8 border-b-2 border-foreground/60`, className)}
      style={{
        backgroundColor: "#e5e5f7",
        opacity: 0.2,
        background:
          "repeating-linear-gradient( -45deg, #828282, #828282 1px, #e5e5f7 1px, #e5e5f7 3px )",
      }}
    />
  );
};
