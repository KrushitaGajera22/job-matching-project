import {
  Users,
  UserRound,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

import StatsCard from "../dashboard/StatsCard";
import type { DashboardSummary } from "../../types/admin";

type Props = {
  summary: DashboardSummary;
};

function SummaryCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <StatsCard
        title="Recruiters"
        value={summary.totalRecruiters}
        icon={Users}
        iconBg="bg-blue-100"
        iconColor="text-blue-600"
      />

      <StatsCard
        title="Candidates"
        value={summary.totalCandidates}
        icon={UserRound}
        iconBg="bg-green-100"
        iconColor="text-green-600"
      />

      <StatsCard
        title="Total Jobs"
        value={summary.totalJobs}
        icon={BriefcaseBusiness}
        iconBg="bg-violet-100"
        iconColor="text-violet-600"
      />

      <StatsCard
        title="Published Jobs"
        value={summary.publishedJobs}
        icon={CheckCircle2}
        iconBg="bg-emerald-100"
        iconColor="text-emerald-600"
      />

      <StatsCard
        title="Draft Jobs"
        value={summary.draftJobs}
        icon={FileText}
        iconBg="bg-amber-100"
        iconColor="text-amber-600"
      />

      <StatsCard
        title="AI Matches"
        value={summary.totalMatches}
        icon={Sparkles}
        iconBg="bg-pink-100"
        iconColor="text-pink-600"
      />
    </div>
  );
}

export default SummaryCards;
