import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Card from "../common/Card";
import EmptyState from "../common/EmptyState";
import Button from "../common/Button";

import type { RecentRecruiter } from "../../types/admin";

type Props = {
  recruiters: RecentRecruiter[];
};

function RecentRecruiters({ recruiters }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Recruiters
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Newly registered recruiters.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          fullWidth={false}
          onClick={() => navigate("/admin/recruiters")}
        >
          View All
          <ArrowRight size={16} />
        </Button>
      </div>

      {recruiters.length === 0 ? (
        <EmptyState
          title="No recruiters found"
          description="Recruiters will appear here once they register."
        />
      ) : (
        <div className="space-y-4">
          {recruiters.map((recruiter) => {
            const initials = `${recruiter.firstName[0] ?? ""}${
              recruiter.lastName[0] ?? ""
            }`.toUpperCase();

            return (
              <div
                key={recruiter.id}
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
                    {recruiter.firstName} {recruiter.lastName}
                  </p>

                  <p className="truncate text-sm text-slate-500">
                    {recruiter.email}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Joined {new Date(recruiter.createdAt).toLocaleDateString()}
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

export default RecentRecruiters;
