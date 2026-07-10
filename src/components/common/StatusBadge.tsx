type Status =
  | "published"
  | "draft"
  | "active"
  | "inactive"
  | "success"
  | "warning"
  | "error";

type Props = {
  status: Status;
};

const styles: Record<Status, string> = {
  published: "bg-emerald-100 text-emerald-700",
  draft: "bg-amber-100 text-amber-700",
  active: "bg-blue-100 text-blue-700",
  inactive: "bg-slate-100 text-slate-600",
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-yellow-100 text-yellow-700",
  error: "bg-red-100 text-red-700",
};

const labels: Record<Status, string> = {
  published: "Published",
  draft: "Draft",
  active: "Active",
  inactive: "Inactive",
  success: "Success",
  warning: "Warning",
  error: "Error",
};

function StatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export default StatusBadge;
