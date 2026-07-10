import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../../../components/common/Card";
import PageHeader from "../../../components/common/PageHeader";
import StatusBadge from "../../../components/common/StatusBadge";
import Button from "../../../components/common/Button";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import StatsCard from "../../../components/dashboard/StatsCard";
import { useRecruiter } from "../../../hooks/admin/useRecruiter";
import { useToggleRecruiterStatus } from "../../../hooks/admin/useToggleRecruiterStatus";

function RecruiterDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [confirmOpen, setConfirmOpen] = useState(false);

  const { data, isLoading } = useRecruiter(id!);

  const { mutate: toggleRecruiterStatus, isPending } =
    useToggleRecruiterStatus();

  if (isLoading) return <>Loading...</>;

  if (!data) return <>Recruiter not found.</>;

  const initials = `${data.firstName[0]}${data.lastName[0]}`;

  return (
    <>
      <div className="space-y-8">
        <Button
          variant="secondary"
          fullWidth={false}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back
        </Button>

        <PageHeader
          title="Recruiter Details"
          subtitle="Manage recruiter information"
        />

        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-2xl font-bold text-white">
                {initials}
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-semibold">
                  {data.firstName} {data.lastName}
                </h2>

                <p className="text-slate-500">{data.email}</p>

                <StatusBadge status={data.isActive ? "active" : "inactive"} />

                <p className="text-sm text-slate-500">
                  Joined {new Date(data.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <Button
              fullWidth={false}
              variant={data.isActive ? "danger" : "primary"}
              onClick={() => setConfirmOpen(true)}
            >
              {data.isActive ? "Deactivate" : "Activate"}
            </Button>
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-4">
          <StatsCard title="Total Jobs" value={data.stats.totalJobs} />

          <StatsCard title="Published Jobs" value={data.stats.publishedJobs} />

          <StatsCard title="Draft Jobs" value={data.stats.draftJobs} />

          <StatsCard title="Total Matches" value={data.stats.totalMatches} />
        </div>

        <Card>
          <h2 className="mb-5 text-xl font-semibold">Recent Jobs</h2>

          <table className="min-w-full">
            <thead className="border-b">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>

                <th className="px-4 py-3 text-left">Status</th>

                <th className="px-4 py-3 text-left">Location</th>

                <th className="px-4 py-3 text-left">Experience</th>

                <th className="px-4 py-3 text-left">Created</th>

                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {data.recentJobs.map((job) => (
                <tr key={job.id} className="border-b last:border-none">
                  <td className="px-4 py-4 font-medium">{job.title}</td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      status={job.isPublished ? "published" : "draft"}
                    />
                  </td>

                  <td className="px-4 py-4">{job.location}</td>

                  <td className="px-4 py-4">
                    {job.minExperience}-{job.maxExperience}
                  </td>

                  <td className="px-4 py-4">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <Button
                      size="sm"
                      variant="secondary"
                      fullWidth={false}
                      onClick={() => navigate(`/admin/jobs/${job.id}`)}
                    >
                      View Job
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={data.isActive ? "Deactivate Recruiter" : "Activate Recruiter"}
        description={
          data.isActive
            ? `Are you sure you want to deactivate ${data.firstName} ${data.lastName}? They will no longer be able to log in or manage jobs until reactivated.`
            : `Are you sure you want to activate ${data.firstName} ${data.lastName}? They will regain access to the platform.`
        }
        confirmText={data.isActive ? "Deactivate" : "Activate"}
        danger={data.isActive}
        loading={isPending}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          toggleRecruiterStatus(
            {
              id: data.id,
              isActive: !data.isActive,
            },
            {
              onSuccess: () => setConfirmOpen(false),
            },
          );
        }}
      />
    </>
  );
}

export default RecruiterDetails;
