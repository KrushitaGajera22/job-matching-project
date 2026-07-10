import PageHeader from "../../components/common/PageHeader";
import EmptyState from "../../components/common/EmptyState";
import DashboardStats from "../../components/candidate/DashboardStats";
import RecommendedJobs from "../../components/candidate/RecommendedJobs";
import CandidateQuickActions from "../../components/candidate/CandidateQuickActions";
import DashboardSkeleton from "../../components/skeletons/DashboardSkeleton";
import { useCandidateDashboard } from "../../hooks/candidate/useCandidateDashboard";
import SkillsCard from "../../components/candidate/SkillCard";

function CandidateDashboard() {
  const { data, isLoading, isError } = useCandidateDashboard();

  if (isLoading) {
    return <DashboardSkeleton statsCount={3} listItems={5} showSidebar />;
  }

  if (isError || !data) {
    return (
      <EmptyState
        title="Unable to load dashboard"
        description="Please try again later."
      />
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Candidate Dashboard"
        subtitle="Track your profile and discover AI recommended jobs."
      />

      <DashboardStats
        recommendedJobs={data.summary.recommendedJobsCount}
        resumeUploaded={data.summary.resumeUploaded}
        profileScore={data.summary.profileScore}
      />

      <div className="grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecommendedJobs matches={data.recommendedMatches} />
        </div>

        <div>
          <SkillsCard skills={data.skills} />
        </div>
      </div>

      <CandidateQuickActions />
    </div>
  );
}

export default CandidateDashboard;
