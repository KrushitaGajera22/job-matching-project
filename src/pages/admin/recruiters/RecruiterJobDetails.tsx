import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdminJob } from "../../../hooks/admin/useAdminJob";
import Button from "../../../components/common/Button";
import PageHeader from "../../../components/common/PageHeader";
import Card from "../../../components/common/Card";
import StatusBadge from "../../../components/common/StatusBadge";
import SkillsCard from "../../../components/admin/candidates/SkillsCard";

function RecruiterJobDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const { data: job, isLoading } = useAdminJob(id!);

  if (isLoading) {
    return <>Loading...</>;
  }

  if (!job) {
    return <>Job not found.</>;
  }

  return (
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

      <PageHeader title="Job Details" subtitle="View job information" />

      <Card>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">
              {job.title}
            </h2>

            <div className="mt-4">
              <StatusBadge status={job.isPublished ? "published" : "draft"} />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-lg font-semibold">Description</h3>

        <p className="leading-7 whitespace-pre-wrap text-slate-600">
          {job.description}
        </p>
      </Card>

      <SkillsCard skills={job.skills} />

      <Card>
        <h3 className="mb-6 text-lg font-semibold">Job Information</h3>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Location</p>

            <p className="mt-1 font-medium">{job.location}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Experience</p>

            <p className="mt-1 font-medium">
              {job.minExperience} - {job.maxExperience} Years
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Expires On</p>

            <p className="mt-1 font-medium">
              {new Date(job.expiresAt).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Created On</p>

            <p className="mt-1 font-medium">
              {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Last Updated</p>

            <p className="mt-1 font-medium">
              {new Date(job.updatedAt).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Recruiter ID</p>

            <p className="mt-1 break-all font-medium">{job.recruiterId}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default RecruiterJobDetails;
