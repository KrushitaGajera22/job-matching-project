import MatchCard from "./MatchCard";
import type { Match } from "../../types/match";
import EmptyState from "../common/EmptyState";

type Props = {
  matches: Match[];
};

function MatchList({ matches }: Props) {
  if (matches.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <EmptyState
          title="No matched candidates"
          description="AI recommendations will appear here after candidates are matched."
        />

        <p className="mt-2 text-sm text-slate-500">
          AI matching results will appear here once candidates are matched with
          your jobs.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}

export default MatchList;
