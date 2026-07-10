import { useNavigate } from "react-router-dom";
import Card from "../../../components/common/Card";
import JobForm from "../../../components/jobs/JobForm";
import PageHeader from "../../../components/common/PageHeader";
import type { CreateJobForm } from "../../../validations/job.validation";
import { useCreateJob } from "../../../hooks/jobs/useCreateJob";

function CreateJob() {
  const navigate = useNavigate();

  const { mutateAsync: createJob, isPending } = useCreateJob();

  async function handleCreateJob(data: CreateJobForm) {
    await createJob({
      ...data,
      expiresAt: data.expiresAt
        ? new Date(data.expiresAt).toISOString()
        : undefined,
    });

    navigate("/recruiter/jobs");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="Create a New Job"
        subtitle="Fill in the details below to publish a new job opening."
      />

      <div className="mt-8">
        <Card>
          <JobForm
            loading={isPending}
            submitLabel="Create Job"
            onSubmit={handleCreateJob}
            onCancel={() => navigate(-1)}
          />
          ;
        </Card>
      </div>
    </div>
  );
}

export default CreateJob;
