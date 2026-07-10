import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../common/Card";
import type { DashboardJob } from "../../types/dashboard";
import EmptyState from "../common/EmptyState";
import StatusBadge from "../common/StatusBadge";

type Props = {
  jobs: DashboardJob[];
};

function RecentJobsCard({ jobs }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Recent Jobs</h2>

        <button
          onClick={() => navigate("/recruiter/jobs")}
          className="flex items-center gap-1 text-sm font-medium text-violet-600 transition hover:text-violet-700"
        >
          View All
          <ArrowRight size={16} />
        </button>
      </div>

      {jobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Create your first job to start receiving applications."
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <button
              key={job.id}
              onClick={() => navigate(`/recruiter/jobs/${job.id}`)}
              className="
                flex
                w-full
                items-center
                justify-between
                rounded-xl
                border
                border-slate-200
                p-4
                text-left
                transition
                hover:border-violet-300
                hover:bg-violet-50
              "
            >
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-slate-900">
                  {job.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>

              <StatusBadge status={job.isPublished ? "published" : "draft"} />
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}

export default RecentJobsCard;
