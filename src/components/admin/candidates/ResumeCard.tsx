import { Download, FileText } from "lucide-react";

import Card from "../../common/Card";
import Button from "../../common/Button";

type Props = {
  resume: {
    fileName: string;
    fileUrl: string;
    uploadedAt: string;
    fileSize: number;
  };
};

function ResumeCard({ resume }: Props) {
  const size = (resume.fileSize / 1024 / 1024).toFixed(2);

  return (
    <Card>
      <h2 className="mb-6 text-xl font-semibold">Resume</h2>

      <div className="flex items-center justify-between rounded-xl border p-5">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <FileText size={28} />
          </div>

          <div>
            <h3 className="font-medium">{resume.fileName}</h3>

            <p className="text-sm text-slate-500">{size} MB</p>

            <p className="text-sm text-slate-500">
              Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <Button
          fullWidth={false}
          className="flex items-center gap-2"
          onClick={() =>
            window.open(`http://localhost:3000/${resume.fileUrl}`, "_blank")
          }
        >
          <Download size={18} />
          View Resume
        </Button>
      </div>
    </Card>
  );
}

export default ResumeCard;
