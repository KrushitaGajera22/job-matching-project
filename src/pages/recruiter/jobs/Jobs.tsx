import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Button from "../../../components/common/Button";
import JobCard from "../../../components/jobs/JobCard";
import SearchInput from "../../../components/common/SearchInput";
import Pagination from "../../../components/common/Pagination";
import PageHeader from "../../../components/common/PageHeader";
import { useJobs } from "../../../hooks/jobs/useJobs";
import { useDebouncedCallback } from "../../../hooks/useDebounceCallback";
import EmptyState from "../../../components/common/EmptyState";
import JobDetailsSkeleton from "../../../components/skeletons/JobListSkeleton";

function Jobs() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state (source of truth)
  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  // Local UI state (instant typing)
  const [input, setInput] = useState(search);

  // Debounced URL update
  const updateURL = useDebouncedCallback((value: string) => {
    setSearchParams({
      page: "1",
      search: value,
    });
  }, 400);

  // React Query
  const { data, isLoading } = useJobs({
    page,
    limit: 10,
    search,
  });

  const jobs = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div>
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <PageHeader title="Jobs" subtitle="Manage all your job postings." />

          <div className="mb-6 mt-4">
            <SearchInput
              value={input}
              onChange={(value) => {
                setInput(value); // instant UI update
                updateURL(value); // debounced URL update
              }}
              placeholder="Search jobs..."
            />
          </div>
        </div>

        <Button
          fullWidth={false}
          onClick={() => navigate("/recruiter/jobs/create")}
        >
          + Create Job
        </Button>
      </div>

      {/* CONTENT */}
      {isLoading ? (
        <JobDetailsSkeleton />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Create your first job to start receiving applications."
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* PAGINATION */}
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
    </div>
  );
}

export default Jobs;
