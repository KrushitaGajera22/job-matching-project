import PageHeader from "../../components/common/PageHeader";
import SummaryCards from "../../components/admin/SummaryCards";
import RecentRecruiters from "../../components/admin/RecentRecruiters";
import RecentCandidates from "../../components/admin/RecentCandidates";
import { useAdminDashboard } from "../../hooks/admin/useAdminDashboard";
import RecentJobs from "../../components/admin/RrecentJobs";
import AdminDashboardSkeleton from "../../components/skeletons/AdminDashboardSkeleton";

function Dashboard() {
  const { data, isLoading } = useAdminDashboard();

  if (isLoading) {
    return <AdminDashboardSkeleton />;
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Monitor recruiters, candidates and platform activity."
      />

      <SummaryCards summary={data.summary} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentRecruiters recruiters={data.recentRecruiters} />

        <RecentCandidates candidates={data.recentCandidates} />
      </div>

      <RecentJobs jobs={data.recentJobs} />
    </div>
  );
}

export default Dashboard;
