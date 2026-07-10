import type { ReactNode } from "react";

type DashboardSectionProps = {
  title: string;
  children: ReactNode;
};

function DashboardSection({ title, children }: DashboardSectionProps) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">{title}</h2>

      <div className="rounded-lg border bg-white p-4">{children}</div>
    </section>
  );
}

export default DashboardSection;
