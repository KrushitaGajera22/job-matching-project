import type { ReactNode } from "react";

type Props = {
  title: string;
  value: number;
  icon: ReactNode;
  iconBgClass?: string;
};

function DashboardStatCard({
  title,
  value,
  icon,
  iconBgClass = "bg-violet-100 text-violet-600",
}: Props) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-all
        hover:-translate-y-1
        hover:shadow-md
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">{value}</h2>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconBgClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default DashboardStatCard;
