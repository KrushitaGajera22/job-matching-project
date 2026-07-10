import { useState } from "react";
import PageHeader from "../../../components/common/PageHeader";
import Card from "../../../components/common/Card";
import Pagination from "../../../components/common/Pagination";
import MatchList from "../../../components/matches/MatchList";
import { useMatches } from "../../../hooks/matches/useMatches";
import MatchCardSkeleton from "../../../components/skeletons/MatchcardSkeleton";

function MatchedCandidates() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useMatches({
    page,
    limit: 10,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <MatchCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <>
        <PageHeader
          title="Matched Candidates"
          subtitle="AI-powered candidate recommendations"
        />

        <Card>
          <div className="flex h-72 items-center justify-center">
            <p className="text-red-500">Failed to load matched candidates.</p>
          </div>
        </Card>
      </>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Matched Candidates"
        subtitle="AI-powered candidate recommendations"
      />

      <Card>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              All Matches
            </h2>

            <p className="text-sm text-slate-500">
              {data.meta.total} matched candidates found
            </p>
          </div>
        </div>

        <MatchList matches={data.data} />

        <Pagination
          page={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      </Card>
    </div>
  );
}

export default MatchedCandidates;
