import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";
import ProgressBar from "../common/ProgressBar";
import ScoreBadge from "../common/ScoreBadge";
import type { RecommendedMatch } from "../../types/candidate";

type Props = {
  matches: RecommendedMatch[];
};

function RecommendedJobs({ matches }: Props) {
  const navigate = useNavigate();

  if (matches.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No recommendations yet"
          description="Complete your profile and upload your resume to receive AI-powered job recommendations."
        />
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Recommended Jobs
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Jobs matched using AI based on your resume and skills.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            fullWidth={false}
            onClick={() => navigate("/candidate/jobs")}
          >
            View All
          </Button>
        </div>
      </div>

      <div className="space-y-5">
        {matches.map((match) => (
          <div
            key={match.id}
            className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-300 hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold text-slate-900">
                  {match.job.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} />
                  {match.job.location}
                </div>
              </div>

              <ScoreBadge score={match.finalScore} />
            </div>

            <div className="mt-5">
              <ProgressBar value={match.finalScore} showLabel={false} />
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                fullWidth={false}
                className="flex items-center gap-2"
                onClick={() => navigate(`/candidate/jobs/${match.job.id}`)}
              >
                View Job
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default RecommendedJobs;
