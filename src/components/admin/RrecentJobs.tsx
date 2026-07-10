import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

import Button from "../common/Button";
import Card from "../common/Card";
import EmptyState from "../common/EmptyState";
import StatusBadge from "../common/StatusBadge";

import type { RecentJob } from "../../types/admin";

type Props = {
  jobs: RecentJob[];
};

function RecentJobs({ jobs }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Recent Jobs</h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest jobs posted by recruiters.
          </p>
        </div>

        {/* <Button
          variant="secondary"
          size="sm"
          fullWidth={false}
          onClick={() => navigate("/admin/jobs")}
          className="flex items-center gap-2"
        >
          View All
          <ArrowRight size={16} />
        </Button> */}
      </div>

      {jobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Jobs will appear here once recruiters create them."
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="
                rounded-xl
                border
                border-slate-200
                p-5
                transition
                hover:border-violet-300
                hover:shadow-sm
              "
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <BriefcaseBusiness size={18} className="text-violet-600" />

                    <h3 className="truncate text-lg font-semibold text-slate-900">
                      {job.title}
                    </h3>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      {job.location}
                    </div>

                    <div>
                      {job.minExperience} - {job.maxExperience} Years
                    </div>
                  </div>

                  <div className="mt-4">
                    <StatusBadge
                      status={job.isPublished ? "published" : "draft"}
                    />
                  </div>
                </div>

                <Button
                  size="sm"
                  fullWidth={false}
                  onClick={() => navigate(`/admin/jobs/${job.id}`)}
                >
                  View
                </Button>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-400">
                <CalendarDays size={16} />
                Created {new Date(job.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export default RecentJobs;
