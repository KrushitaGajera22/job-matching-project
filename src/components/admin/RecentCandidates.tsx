import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Card from "../common/Card";
import EmptyState from "../common/EmptyState";
import Button from "../common/Button";

import type { RecentCandidate } from "../../types/admin";

type Props = {
  candidates: RecentCandidate[];
};

function RecentCandidates({ candidates }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Candidates
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Newest candidates registered on the platform.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          fullWidth={false}
          onClick={() => navigate("/admin/candidates")}
          className="flex items-center gap-2"
        >
          View All
          <ArrowRight size={16} />
        </Button>
      </div>

      {candidates.length === 0 ? (
        <EmptyState
          title="No candidates found"
          description="Candidates will appear here once they register."
        />
      ) : (
        <div className="space-y-4">
          {candidates.map((candidate) => {
            const initials = `${candidate.firstName[0] ?? ""}${
              candidate.lastName[0] ?? ""
            }`.toUpperCase();

            return (
              <div
                key={candidate.id}
                className="
                  flex
                  items-center
                  gap-4
                  rounded-xl
                  border
                  border-slate-200
                  p-4
                  transition
                  hover:border-violet-300
                  hover:bg-slate-50
                "
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                  {initials}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900">
                    {candidate.firstName} {candidate.lastName}
                  </p>

                  <p className="truncate text-sm text-slate-500">
                    {candidate.email}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Joined {new Date(candidate.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export default RecentCandidates;
