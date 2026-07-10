import { useNavigate, useParams } from "react-router-dom";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import PageHeader from "../../components/common/PageHeader";
import ProgressBar from "../../components/common/ProgressBar";
import { useCandidateJob } from "../../hooks/candidate/useCandidateJob";
import JobDetailsSkeleton from "../../components/skeletons/JobListSkeleton";
import ScoreBadge from "../../components/common/ScoreBadge";

function CandidateJobDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { data: job, isLoading, isError } = useCandidateJob(id!);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl">
        <JobDetailsSkeleton />
      </div>
    );
  }

  if (isError || !job) {
    return (
      <Card>
        <EmptyState
          title="Job not found"
          description="This job no longer exists."
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={job.title}
        subtitle="Recommended job based on your profile"
      />

      <Card>
        <div className="space-y-8">
          {/* Match */}

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-semibold">AI Match Score</h3>

              <ScoreBadge score={job.matchPercentage} />
            </div>

            <ProgressBar value={job.matchPercentage} showLabel={false} />

            <p className="mt-2 text-sm text-slate-500">
              Overall compatibility with your profile.
            </p>
          </div>

          {/* Overview */}

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Location</p>

              <p className="mt-1 font-semibold">{job.location}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Experience</p>

              <p className="mt-1 font-semibold">
                {job.minExperience} - {job.maxExperience} Years
              </p>
            </div>
          </div>

          {/* Skills */}

          <div>
            <h3 className="mb-4 text-lg font-semibold">Required Skills</h3>

            <div className="flex flex-wrap gap-3">
              {job.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}

          <div>
            <h3 className="mb-4 text-lg font-semibold">Job Description</h3>

            <div className="rounded-xl bg-slate-50 p-6 leading-8 text-slate-600 whitespace-pre-wrap">
              {job.description}
            </div>
          </div>

          {/* Footer */}

          <div className="flex justify-end border-t pt-6">
            <Button
              variant="secondary"
              fullWidth={false}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CandidateJobDetails;
