import { useNavigate, useParams } from "react-router-dom";

import Card from "../../../components/common/Card";
import PageHeader from "../../../components/common/PageHeader";
import JobForm from "../../../components/jobs/JobForm";

import type { CreateJobForm } from "../../../validations/job.validation";

import { useJob } from "../../../hooks/jobs/useJob";
import { useUpdateJob } from "../../../hooks/jobs/useUpdateJob";
import JobDetailsSkeleton from "../../../components/skeletons/JobListSkeleton";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: job, isLoading, isError } = useJob(id!);

  const { mutateAsync: updateJob, isPending } = useUpdateJob();

  async function handleUpdate(data: CreateJobForm) {
    if (!id) return;

    await updateJob({
      id,
      ...data,
      expiresAt: data.expiresAt
        ? new Date(data.expiresAt).toISOString()
        : undefined,
    });

    navigate(`/recruiter/jobs/${id}`);
  }

  if (isLoading) {
    return <JobDetailsSkeleton />;
  }

  if (isError || !job) {
    return (
      <Card>
        <div className="py-20 text-center text-red-500">
          Unable to load job.
        </div>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Edit Job" subtitle="Update your job posting." />

      <div className="mt-8">
        <Card>
          <JobForm
            defaultValues={{
              title: job.title,
              location: job.location,
              description: job.description,
              minExperience: job.minExperience,
              maxExperience: job.maxExperience,
              expiresAt: job.expiresAt?.split("T")[0],
            }}
            loading={isPending}
            submitLabel={isPending ? "Updating..." : "Update Job"}
            onSubmit={handleUpdate}
            onCancel={() => navigate(-1)}
          />
        </Card>
      </div>
    </div>
  );
}

export default EditJob;
