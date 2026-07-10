import { useMatchedCandidates } from "../../hooks/useMatchedCandidates";
import EmptyState from "../common/EmptyState";
import ProgressBar from "../common/ProgressBar";
import ScoreBadge from "../common/ScoreBadge";
import MatchCardSkeleton from "../skeletons/MatchcardSkeleton";

type Props = {
  jobId: string;
};

function JobMatchedCandidates({ jobId }: Props) {
  const { data, isLoading } = useMatchedCandidates(jobId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <MatchCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!data || data.topCandidates.length === 0) {
    return (
      <EmptyState
        title="No matched candidates"
        description="AI recommendations will appear here after candidates are matched."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">
          Top 5 Matched Candidates
        </h3>

        <span className="text-sm text-slate-500">
          {data.totalMatches} matches
        </span>
      </div>

      {/* Candidates */}
      <div className="space-y-4">
        {data.topCandidates.map((candidate) => (
          <div
            key={candidate.candidateId}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-base font-semibold text-slate-900">
                  {candidate.firstName} {candidate.lastName}
                </h4>

                {candidate.yearsExperience > 0 && (
                  <p className="mt-1 text-sm text-slate-500">
                    {candidate.yearsExperience} years experience
                  </p>
                )}
              </div>

              <ScoreBadge score={candidate.matchPercentage / 100} />
            </div>

            {/* Progress */}
            <div className="mt-4">
              <ProgressBar
                value={candidate.matchPercentage}
                showLabel={false}
              />
            </div>

            {/* AI Pitch */}
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {candidate.pitch}
            </p>

            {/* Strengths */}
            {candidate.strengths.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {candidate.strengths.slice(0, 5).map((strength) => (
                  <span
                    key={strength}
                    className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            )}

            {/* Skill Gaps */}
            {candidate.gaps.length > 0 && (
              <div className="mt-4 rounded-lg border border-red-100 bg-red-50 p-3">
                <p className="text-xs font-medium text-red-600">
                  Missing Skills
                </p>

                <p className="mt-1 text-sm text-red-500">
                  {candidate.gaps.join(", ")}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default JobMatchedCandidates;
