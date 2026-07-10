import { useNavigate } from "react-router-dom";
import { User, FileText, Wrench } from "lucide-react";
import Card from "../common/Card";

function CandidateQuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Complete Profile",
      icon: User,
      path: "/candidate/profile",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Upload Resume",
      icon: FileText,
      path: "/candidate/resume",
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Manage Skills",
      icon: Wrench,
      path: "/candidate/skills",
      color: "bg-violet-100 text-violet-600",
    },
  ];

  return (
    <Card>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">
        Quick Actions
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className="rounded-xl border border-slate-200 p-5 text-left transition hover:border-violet-300 hover:shadow-sm"
            >
              <div
                className={`mb-4 inline-flex rounded-lg p-3 ${action.color}`}
              >
                <Icon size={22} />
              </div>

              <h3 className="font-semibold text-slate-900">{action.title}</h3>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export default CandidateQuickActions;
