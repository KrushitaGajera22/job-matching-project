import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";
import EmptyState from "../../../components/common/EmptyState";
import PageHeader from "../../../components/common/PageHeader";
import Pagination from "../../../components/common/Pagination";

import { useDebouncedCallback } from "../../../hooks/useDebounceCallback";
import { useCandidates } from "../../../hooks/admin/useCandidates";
import StatusBadge from "../../../components/common/StatusBadge";

function Candidates() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  const [input, setInput] = useState(search);

  const updateSearch = useDebouncedCallback((value: string) => {
    setSearchParams({
      page: "1",
      search: value,
    });
  }, 500);

  const { data, isLoading } = useCandidates({
    page,
    limit: 10,
    search,
  });

  if (isLoading) {
    return <>Loading...</>;
  }

  const candidates = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Candidates"
        subtitle="View and manage registered candidates."
      />

      <Card>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              updateSearch(e.target.value);
            }}
            placeholder="Search candidates..."
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </Card>

      {candidates.length === 0 ? (
        <EmptyState
          title="No candidates found"
          description="Try changing your search."
        />
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Email</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.id} className="border-t hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium">
                    {candidate.firstName} {candidate.lastName}
                  </td>

                  <td className="px-6 py-4">{candidate.user.email}</td>

                  <td className="px-6 py-5">
                    <StatusBadge
                      status={candidate.user.isActive ? "active" : "inactive"}
                    />
                  </td>

                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      variant="secondary"
                      fullWidth={false}
                      onClick={() =>
                        navigate(`/admin/candidates/${candidate.id}`)
                      }
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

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

export default Candidates;
