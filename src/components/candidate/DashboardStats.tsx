import { Briefcase, FileCheck, Award } from "lucide-react";
import Card from "../common/Card";

type Props = {
  recommendedJobs: number;
  resumeUploaded: boolean;
  profileScore: number;
};

function DashboardStats({
  recommendedJobs,
  resumeUploaded,
  profileScore,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card>
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-violet-100 p-3">
            <Briefcase className="text-violet-600" />
          </div>

          <div>
            <p className="text-sm text-slate-500">Recommended Jobs</p>

            <h2 className="mt-1 text-3xl font-bold">{recommendedJobs}</h2>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-emerald-100 p-3">
            <FileCheck className="text-emerald-600" />
          </div>

          <div>
            <p className="text-sm text-slate-500">Resume</p>

            <h2 className="mt-1 text-xl font-semibold">
              {resumeUploaded ? "Uploaded" : "Not Uploaded"}
            </h2>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-amber-100 p-3">
            <Award className="text-amber-600" />
          </div>

          <div>
            <p className="text-sm text-slate-500">Profile Score</p>

            <h2 className="mt-1 text-3xl font-bold">{profileScore}%</h2>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default DashboardStats;
