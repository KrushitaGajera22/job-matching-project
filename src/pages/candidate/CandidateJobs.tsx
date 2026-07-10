import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, MapPin, Search } from "lucide-react";

import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import ProgressBar from "../../components/common/ProgressBar";
import ScoreBadge from "../../components/common/ScoreBadge";

import { useRecommendedJobs } from "../../hooks/candidate/useRecommendedJobs";
import { useDebouncedCallback } from "../../hooks/useDebounceCallback";
import CandidateJobsSkeleton from "../../components/skeletons/CandidateJobSkeleton";

function CandidateJobs() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  // URL state
  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  // Local input state
  const [input, setInput] = useState(search);

  // Keep input synced with URL
  useEffect(() => {
    setInput(search);
  }, [search]);

  // Update URL after debounce
  const updateSearch = useDebouncedCallback((value: string) => {
    setSearchParams({
      page: "1",
      search: value,
    });
  }, 400);

  const { data, isLoading } = useRecommendedJobs({
    page,
    limit: 10,
    search,
  });

  const jobs = data?.data ?? [];
  const meta = data?.meta;

  if (isLoading) {
    return <CandidateJobsSkeleton />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recommended Jobs"
        subtitle="AI-selected opportunities based on your profile."
      />

      {/* Search */}
      <Card>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={input}
            onChange={(e) => {
              const value = e.target.value;

              setInput(value);
              updateSearch(value);
            }}
            placeholder="Search jobs..."
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              py-3
              pl-11
              pr-4
              focus:border-violet-500
              focus:outline-none
            "
          />
        </div>
      </Card>

      {jobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Try changing your search."
        />
      ) : (
        <>
          <div className="space-y-5">
            {jobs.map((match) => (
              <Card
                key={match.id}
                className="transition hover:border-violet-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {match.job.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1 text-sm text-slate-500">
                        <MapPin size={16} />
                        <span>{match.job.location}</span>
                      </div>

                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                        {match.job.minExperience}-{match.job.maxExperience}{" "}
                        Years
                      </span>
                    </div>
                  </div>

                  <ScoreBadge score={match.finalScore} />
                </div>

                <div className="mt-6">
                  <ProgressBar value={match.finalScore} />
                </div>

                <p className="mt-4 text-sm text-slate-500">
                  {match.job.description}
                </p>

                <div className="mt-6 flex justify-end">
                  <Button
                    fullWidth={false}
                    className="flex items-center gap-2"
                    onClick={() => navigate(`/candidate/jobs/${match.job.id}`)}
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(newPage) =>
              setSearchParams({
                page: String(newPage),
                search,
              })
            }
          />
        </>
      )}
    </div>
  );
}

export default CandidateJobs;
