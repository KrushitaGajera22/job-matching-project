import type { ReactNode } from "react";

type JobInfoCardProps = {
  label: string;
  value: ReactNode;
};

function JobInfoCard({ label, value }: JobInfoCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export default JobInfoCard;
