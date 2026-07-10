import { useNavigate } from "react-router-dom";

import Card from "../common/Card";
import ScoreBadge from "../common/ScoreBadge";
import ProgressBar from "../common/ProgressBar";

import type { DashboardMatch } from "../../types/dashboard";

type Props = {
  matches: DashboardMatch[];
};

function TopMatchesCard({ matches }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Top AI Matches</h2>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          {matches.length} Matches
        </span>
      </div>

      {matches.length === 0 ? (
        <div className="py-12 text-center text-slate-500">
          No AI matches available.
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => {
            const initials = `${match.candidate.firstName.charAt(0)}${match.candidate.lastName.charAt(0)}`;

            return (
              <button
                key={match.id}
                onClick={() => navigate(`/recruiter/jobs/${match.job.id}`)}
                className="
                  w-full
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
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
                    {initials}
                  </div>

                  {/* Candidate Details */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-slate-900">
                          {match.candidate.firstName} {match.candidate.lastName}
                        </h3>

                        <p className="truncate text-sm text-slate-500">
                          {match.job.title}
                        </p>
                      </div>

                      <ScoreBadge score={match.finalScore} />
                    </div>

                    <ProgressBar value={match.finalScore} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export default TopMatchesCard;
