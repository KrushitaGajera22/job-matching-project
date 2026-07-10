import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

function PageHeader({ title, subtitle, action }: Props) {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">{title}</h1>

        {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}

export default PageHeader;
