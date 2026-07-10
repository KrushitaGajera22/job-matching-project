import Button from "../common/Button";
import type { Job } from "../../types/job";
import { useNavigate } from "react-router-dom";
import { useTogglePublish } from "../../hooks/jobs/useTogglePublish";
import StatusBadge from "../common/StatusBadge";

type Props = {
  job: Job;
};

function JobCard({ job }: Props) {
  const navigate = useNavigate();

  const { mutate: togglePublish, isPending } = useTogglePublish();

  function handleToggle(e: React.ChangeEvent<HTMLInputElement>) {
    togglePublish({
      id: job.id,
      isPublished: e.target.checked,
    });
  }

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
        hover:-translate-y-0.5
        hover:shadow-md
      "
    >
      <div className="flex items-start justify-between gap-6">
        {/* LEFT SIDE */}
        <div className="flex-1">
          {/* TITLE */}
          <h2 className="text-xl font-semibold text-slate-900">{job.title}</h2>

          {/* STATUS + TOGGLE ROW */}
          <div className="mt-2 flex items-center gap-3">
            {/* STATUS BADGE */}
            <StatusBadge status={job.isPublished ? "published" : "draft"} />

            {/* TOGGLE SWITCH */}
            <label
              className="relative inline-flex items-center cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="checkbox"
                checked={job.isPublished}
                onChange={handleToggle}
                disabled={isPending}
                className="sr-only peer"
              />

              {/* TRACK */}
              <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-emerald-500 transition-colors"></div>

              {/* THUMB */}
              <div className="absolute left-0.5 top-0.5 h-5 w-5 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-5"></div>
            </label>
          </div>

          {/* LOCATION + EXPERIENCE */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {job.location}
            </span>

            <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700">
              {job.minExperience}–{job.maxExperience} Years
            </span>
          </div>

          {/* EXPIRY */}
          <p className="mt-4 text-sm text-slate-500">
            Expires on{" "}
            <span className="font-medium text-slate-700">
              {job.expiresAt
                ? new Date(job.expiresAt).toLocaleDateString()
                : "N/A"}
            </span>
          </p>
        </div>

        {/* RIGHT SIDE */}
        <Button
          fullWidth={false}
          size="sm"
          onClick={() => navigate(`/recruiter/jobs/${job.id}`)}
        >
          View
        </Button>
      </div>
    </div>
  );
}

export default JobCard;
