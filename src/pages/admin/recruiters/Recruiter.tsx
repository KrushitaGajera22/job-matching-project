import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Eye } from "lucide-react";
import Card from "../../../components/common/Card";
import PageHeader from "../../../components/common/PageHeader";
import EmptyState from "../../../components/common/EmptyState";
import Pagination from "../../../components/common/Pagination";
import StatusBadge from "../../../components/common/StatusBadge";
import Button from "../../../components/common/Button";
import { useRecruiters } from "../../../hooks/admin/useRecruiters";
import { useDebouncedCallback } from "../../../hooks/useDebounceCallback";
import RecruitersSkeleton from "../../../components/skeletons/RecruitersSkeleton";
import RecruiterFormModal from "../../../components/admin/RecruiterFormModal";

function Recruiters() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  const [input, setInput] = useState(search);
  const [open, setOpen] = useState(false);

  const updateSearch = useDebouncedCallback((value: string) => {
    setSearchParams({
      page: "1",
      search: value,
    });
  }, 400);

  const { data, isLoading } = useRecruiters({
    page,
    limit: 10,
    search,
  });

  if (isLoading) {
    return <RecruitersSkeleton />;
  }

  const recruiters = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recruiters"
        subtitle="Manage recruiters"
        action={
          <Button fullWidth={false} onClick={() => setOpen(true)}>
            Add Recruiter
          </Button>
        }
      />

      <RecruiterFormModal open={open} onClose={() => setOpen(false)} />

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
            placeholder="Search recruiters..."
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </Card>

      {recruiters.length === 0 ? (
        <EmptyState
          title="No recruiters found"
          description="Try another search keyword."
        />
      ) : (
        <Card className="overflow-hidden p-0">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr className="text-left text-sm font-semibold text-slate-600">
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {recruiters.map((recruiter) => (
                <tr key={recruiter.id} className="border-t border-slate-200">
                  <td className="px-6 py-5 font-medium text-slate-800">
                    {recruiter.email}
                  </td>

                  <td className="px-6 py-5 font-medium text-slate-800">
                    {recruiter.firstName} {recruiter.lastName}
                  </td>

                  <td className="px-6 py-5">
                    <StatusBadge
                      status={recruiter.isActive ? "active" : "inactive"}
                    />
                  </td>

                  <td className="px-6 py-5 text-slate-600">
                    {new Date(recruiter.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-5 text-right">
                    <Button
                      size="sm"
                      variant="secondary"
                      fullWidth={false}
                      className="inline-flex items-center gap-2"
                      onClick={() =>
                        navigate(`/admin/recruiters/${recruiter.id}`)
                      }
                    >
                      <Eye size={16} />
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

export default Recruiters;
