import PageHeader from "../../components/common/PageHeader";
import DashboardSkeleton from "../../components/skeletons/DashboardSkeleton";
import UploadDropzone from "../../components/resume/UploadDropzone";
import { useResume } from "../../hooks/resume/useResume";
import { useUploadResume } from "../../hooks/resume/useUploadResume";
import ResumeCard from "../../components/resume/ResumeCad";

function Resume() {
  const { data, isLoading, isError } = useResume();

  const uploadResume = useUploadResume();

  if (isLoading) {
    return <DashboardSkeleton statsCount={0} listItems={1} />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resume"
        subtitle="Upload your resume to receive AI-powered job recommendations."
      />

      {isError || !data ? (
        <UploadDropzone
          loading={uploadResume.isPending}
          onUpload={(file) => uploadResume.mutate(file)}
        />
      ) : (
        <ResumeCard resume={data} />
      )}
    </div>
  );
}

export default Resume;
