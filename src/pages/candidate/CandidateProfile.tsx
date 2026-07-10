import PageHeader from "../../components/common/PageHeader";
import CandidateProfileForm from "../../components/candidate/CandidateProfileForm";
import DashboardSkeleton from "../../components/skeletons/DashboardSkeleton";
import EmptyState from "../../components/common/EmptyState";
import Card from "../../components/common/Card";
import { useCandidateProfile } from "../../hooks/candidate/useCandidateProfile";

function CandidateProfile() {
  const { data, isLoading, isError } = useCandidateProfile();

  if (isLoading) {
    return <DashboardSkeleton statsCount={0} listItems={1} />;
  }

  if (isError || !data) {
    return (
      <Card>
        <EmptyState
          title="Profile not found"
          description="Unable to load your profile."
        />
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal information."
      />

      <CandidateProfileForm profile={data} />
    </div>
  );
}

export default CandidateProfile;
