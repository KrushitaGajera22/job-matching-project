import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";
import Modal from "../../../components/common/Modal";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import EmptyState from "../../../components/common/EmptyState";
import PageHeader from "../../../components/common/PageHeader";
import JobInfoCard from "../../../components/jobs/JobInfoCard";
import JobMatchedCandidates from "../../../components/jobs/JobMatchedCandidates";
import JobSkillSelector from "../../../components/jobs/JobSkillSelector";
import JobSkills from "../../../components/jobs/JobSkills";
import { useJob } from "../../../hooks/jobs/useJob";
import { useDeleteJob } from "../../../hooks/jobs/useDeleteJob";
import { useJobSkills } from "../../../hooks/jobs/skills/useJobSkills";
import JobDetailsSkeleton from "../../../components/skeletons/JobListSkeleton";
import StatusBadge from "../../../components/common/StatusBadge";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editingSkills, setEditingSkills] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: job, isLoading, isError } = useJob(id!);

  const { data: skills = [], isLoading: skillsLoading } = useJobSkills(id!);

  const { mutate, isPending: isDeleting } = useDeleteJob();

  function handleDelete() {
    if (!job) return;

    mutate(job.id, {
      onSuccess: () => {
        setDeleteOpen(false);

        navigate("/recruiter/jobs", {
          replace: true,
        });
      },

      onError: (error) => {
        console.error(error);
      },
    });
  }

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-5xl px-6 py-8">
        <JobDetailsSkeleton />
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="mx-auto w-full max-w-5xl px-6 py-8">
        <Card>
          <EmptyState
            title="Job not found"
            description="The requested job doesn't exist or may have been deleted."
          />
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={job.title} subtitle="View job details" />

      <div className="mx-auto max-w-8xl">
        <Card>
          <div className="space-y-8">
            {/* Job Information */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <JobInfoCard label="Location" value={job.location} />
              <JobInfoCard
                label="Experience"
                value={`${job.minExperience} - ${job.maxExperience} Years`}
              />
              <JobInfoCard
                label="Expiry Date"
                value={
                  job.expiresAt
                    ? new Date(job.expiresAt).toLocaleDateString()
                    : "N/A"
                }
              />
              <JobInfoCard
                label="Status"
                value={
                  <StatusBadge
                    status={job.isPublished ? "published" : "draft"}
                  />
                }
              />
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-3 text-lg font-semibold text-slate-800">
                Job Description
              </h3>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="whitespace-pre-wrap leading-8 text-slate-600">
                  {job.description}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-800">Skills</h3>

                <Button
                  size="sm"
                  variant="secondary"
                  fullWidth={false}
                  onClick={() => setEditingSkills(true)}
                >
                  Edit Skills
                </Button>
              </div>

              {skillsLoading ? (
                <p className="text-sm text-slate-500">Loading skills...</p>
              ) : (
                <JobSkills skills={skills} />
              )}
            </div>

            {/* AI Matched Candidates */}
            {job.isPublished ? (
              <JobMatchedCandidates jobId={job.id} />
            ) : (
              <Card>
                <div className="py-12 text-center">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Publish this job to view AI matched candidates
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    AI recommendations become available once this job is
                    published.
                  </p>
                </div>
              </Card>
            )}

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-slate-200 pt-6">
              <Button
                variant="secondary"
                fullWidth={false}
                onClick={() => navigate(-1)}
              >
                Back
              </Button>

              <Button
                fullWidth={false}
                className="bg-red-600 hover:bg-red-700"
                disabled={isDeleting}
                onClick={() => setDeleteOpen(true)}
              >
                Delete
              </Button>

              <Button
                fullWidth={false}
                onClick={() => navigate(`/recruiter/jobs/${job.id}/edit`)}
              >
                Edit Job
              </Button>
            </div>
          </div>
        </Card>

        {/* Edit Skills */}
        <Modal
          open={editingSkills}
          title="Assign Skills"
          onClose={() => setEditingSkills(false)}
        >
          <JobSkillSelector
            jobId={job.id}
            onClose={() => setEditingSkills(false)}
          />
        </Modal>

        {/* Delete Confirmation */}
        <ConfirmDialog
          open={deleteOpen}
          title="Delete Job"
          description={`Are you sure you want to delete "${job.title}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          danger
          loading={isDeleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteOpen(false)}
        />
      </div>
    </div>
  );
}

export default JobDetails;
