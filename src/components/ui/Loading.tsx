import { cn } from "@/lib/utils";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  className?: string;
}

const sizeClasses = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-3",
  lg: "w-12 h-12 border-4",
};

export function LoadingSpinner({ size = "md", text, className }: LoadingProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <div
        className={cn(
          sizeClasses[size],
          "rounded-full border-[var(--color-border)] border-t-[var(--color-primary)] animate-spin"
        )}
      />
      {text && (
        <p className="text-sm text-[var(--color-text-muted)]">{text}</p>
      )}
    </div>
  );
}

interface LoadingSkeletonProps {
  className?: string;
  variant?: "text" | "circle" | "rect";
  width?: string;
  height?: string;
}

export function LoadingSkeleton({
  className,
  variant = "rect",
  width,
  height,
}: LoadingSkeletonProps) {
  const variantClasses = {
    text: "rounded",
    circle: "rounded-full",
    rect: "rounded-md",
  };

  return (
    <div
      className={cn(
        "bg-[var(--color-bg-hover)] animate-pulse",
        variantClasses[variant],
        className
      )}
      style={{ width, height }}
    />
  );
}

interface LoadingCardProps {
  count?: number;
}

export function LoadingCard({ count = 1 }: LoadingCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="glass-card overflow-hidden animate-pulse"
        >
          <LoadingSkeleton
            variant="rect"
            width="100%"
            height="200px"
            className="rounded-none"
          />
          <div className="p-6 space-y-3">
            <LoadingSkeleton variant="text" width="40%" height="16px" />
            <LoadingSkeleton variant="text" width="80%" height="16px" />
            <LoadingSkeleton variant="text" width="60%" height="16px" />
          </div>
        </div>
      ))}
    </>
  );
}
