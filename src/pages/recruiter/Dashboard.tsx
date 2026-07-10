import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Sparkles,
  Plus,
  User,
  ArrowRight,
} from "lucide-react";

import PageHeader from "../../components/common/PageHeader";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import DashboardStatCard from "../../components/dashboard/DashboardStatCard";
import RecentJobsCard from "../../components/dashboard/RecentJobsCard";
import TopMatchesCard from "../../components/dashboard/TopMatchesCard";

import { useDashboard } from "../../hooks/dashboard/useDashboard";
import DashboardSkeleton from "../../components/skeletons/DashboardSkeleton";

function Dashboard() {
  const navigate = useNavigate();

  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Recruiter Dashboard"
          subtitle="Loading dashboard..."
        />

        <Card>
          <DashboardSkeleton />;
        </Card>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Recruiter Dashboard"
          subtitle="Unable to load dashboard"
        />

        <Card>
          <div className="flex h-80 items-center justify-center">
            <p className="text-red-500">Failed to load dashboard data.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recruiter Dashboard"
        subtitle="Manage jobs, candidates and AI matches"
      />

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Total Jobs"
          value={data.totalJobsCount}
          icon={<BriefcaseBusiness size={26} />}
          iconBgClass="bg-violet-100 text-violet-600"
        />

        <DashboardStatCard
          title="Published Jobs"
          value={data.activeJobsCount}
          icon={<CheckCircle2 size={26} />}
          iconBgClass="bg-green-100 text-green-600"
        />

        <DashboardStatCard
          title="Draft Jobs"
          value={data.draftJobsCount}
          icon={<FileText size={26} />}
          iconBgClass="bg-orange-100 text-orange-600"
        />

        <DashboardStatCard
          title="Top Matches"
          value={data.topMatches.length}
          icon={<Sparkles size={26} />}
          iconBgClass="bg-blue-100 text-blue-600"
        />
      </div>

      {/* Recent Jobs & Top Matches */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentJobsCard jobs={data.recentJobs} />

        <TopMatchesCard matches={data.topMatches} />
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Quick Actions
          </h2>

          <ArrowRight className="text-slate-400" size={20} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Button
            onClick={() => navigate("/recruiter/jobs/create")}
            className="flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Create Job
          </Button>

          <Button
            variant="secondary"
            fullWidth
            onClick={() => navigate("/recruiter/jobs")}
            className="flex items-center justify-center gap-2"
          >
            <BriefcaseBusiness size={18} />
            Manage Jobs
          </Button>

          <Button
            variant="secondary"
            fullWidth
            onClick={() => navigate("/recruiter/profile")}
            className="flex items-center justify-center gap-2"
          >
            <User size={18} />
            My Profile
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default Dashboard;
