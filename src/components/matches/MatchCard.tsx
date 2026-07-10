import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import ScoreBadge from "../common/ScoreBadge";
import type { Match } from "../../types/match";
import ProgressBar from "../common/ProgressBar";

type Props = {
  match: Match;
};

function MatchCard({ match }: Props) {
  const navigate = useNavigate();

  const initials = `${match.candidate.firstName.charAt(0)}${match.candidate.lastName.charAt(0)}`;

  return (
    <Card className="transition-all hover:shadow-lg">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-violet-600 text-lg font-semibold text-white">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-semibold text-slate-900">
              {match.candidate.firstName} {match.candidate.lastName}
            </h2>

            <p className="truncate text-sm text-slate-500">{match.job.title}</p>
          </div>

          <ScoreBadge score={match.finalScore} />
        </div>

        {/* Overall Match */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Overall Match
            </span>

            <span className="text-sm text-slate-500">
              {Math.round(match.finalScore * 100)}%
            </span>
          </div>

          <ProgressBar value={match.finalScore} showLabel={false} />
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Vector
            </p>

            <div className="mt-3">
              <ProgressBar value={match.vectorScore} showLabel={true} />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Skills
            </p>

            <div className="mt-3">
              <ProgressBar value={match.skillScore} showLabel={true} />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Experience
            </p>

            <div className="mt-3">
              <ProgressBar value={match.experienceScore} showLabel={true} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end">
          <Button
            fullWidth={false}
            className="flex items-center gap-2"
            onClick={() => navigate(`/recruiter/jobs/${match.job.id}`)}
          >
            View Job
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default MatchCard;
