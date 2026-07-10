import type { ReactNode } from "react";
import { SearchX } from "lucide-react";
import Button from "./Button";

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600">
        {icon ?? <SearchX size={42} />}
      </div>

      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>

      {description && (
        <p className="mt-3 max-w-md text-slate-500">{description}</p>
      )}

      {actionLabel && onAction && (
        <div className="mt-8">
          <Button fullWidth={false} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export default EmptyState;
