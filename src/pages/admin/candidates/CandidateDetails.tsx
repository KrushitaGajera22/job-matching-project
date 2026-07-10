import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/common/Button";
import Card from "../../../components/common/Card";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import PageHeader from "../../../components/common/PageHeader";
import StatusBadge from "../../../components/common/StatusBadge";
import StatsCard from "../../../components/dashboard/StatsCard";
import PersonalInfoCard from "../../../components/admin/candidates/PearsonalInfoCard";
import SkillsCard from "../../../components/admin/candidates/SkillsCard";
import ResumeCard from "../../../components/admin/candidates/ResumeCard";
import RecentMatchesTable from "../../../components/admin/candidates/RecentMatchesTable";
import { useCandidate } from "../../../hooks/admin/useCandidate";
import { useToggleCandidateStatus } from "../../../hooks/admin/useToggleCandidateStatus";

function CandidateDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const { data: candidate, isLoading } = useCandidate(id!);

  const { mutate: toggleStatus, isPending } = useToggleCandidateStatus();

  const [open, setOpen] = useState(false);

  if (isLoading) {
    return <>Loading...</>;
  }

  if (!candidate) {
    return <>Candidate not found.</>;
  }

  const initials = `${candidate.firstName[0]}${candidate.lastName[0]}`;

  return (
    <div className="space-y-8">
      <Button
        variant="secondary"
        fullWidth={false}
        className="flex items-center gap-2"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} />
        Back
      </Button>

      <PageHeader
        title="Candidate Details"
        subtitle="View candidate profile and activity"
      />

      {/* Header */}

      <Card>
        <div className="flex flex-col justify-between gap-8 lg:flex-row">
          <div className="flex gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-2xl font-bold text-white">
              {initials}
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">
                {candidate.firstName} {candidate.lastName}
              </h2>

              <p className="text-slate-500">{candidate.user.email}</p>

              <p className="font-medium text-slate-700">
                {candidate.currentTitle ?? "-"}
              </p>

              <p className="text-slate-500">{candidate.location ?? "-"}</p>

              <StatusBadge
                status={candidate.user.isActive ? "active" : "inactive"}
              />
            </div>
          </div>

          <div>
            <Button
              fullWidth={false}
              loading={isPending}
              variant={candidate.user.isActive ? "danger" : "primary"}
              onClick={() => setOpen(true)}
            >
              {candidate.user.isActive ? "Deactivate" : "Activate"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Experience"
          value={`${candidate.yearsExperience ?? 0} Years`}
        />

        <StatsCard title="Skills" value={candidate.skills.length} />

        <StatsCard title="Total Matches" value={candidate.totalMatches} />

        <StatsCard
          title="Resume"
          value={candidate.resume ? "Uploaded" : "Not Uploaded"}
        />
      </div>

      {/* Personal */}

      <PersonalInfoCard candidate={candidate} />

      {/* Skills */}

      <SkillsCard skills={candidate.skills} />

      {/* Resume */}

      {candidate.resume && <ResumeCard resume={candidate.resume} />}

      {/* Recent Matches */}

      <RecentMatchesTable matches={candidate.recentMatches} />

      <ConfirmDialog
        open={open}
        danger={candidate.user.isActive}
        loading={isPending}
        title={
          candidate.user.isActive
            ? "Deactivate Candidate"
            : "Activate Candidate"
        }
        description={
          candidate.user.isActive
            ? `Are you sure you want to deactivate ${candidate.firstName} ${candidate.lastName}?`
            : `Are you sure you want to activate ${candidate.firstName} ${candidate.lastName}?`
        }
        confirmText={candidate.user.isActive ? "Deactivate" : "Activate"}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          toggleStatus(
            {
              id: candidate.user.id,
              isActive: !candidate.user.isActive,
            },
            {
              onSuccess: () => setOpen(false),
            },
          );
        }}
      />
    </div>
  );
}

export default CandidateDetails;
