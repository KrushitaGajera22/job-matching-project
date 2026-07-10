import { useState } from "react";
import { FileText, Eye, RefreshCw } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import UploadDropzone from "./UploadDropzone";
import { useUploadResume } from "../../hooks/resume/useUploadResume";
import type { Resume } from "../../types/resume";

type Props = {
  resume: Resume;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function ResumeCard({ resume }: Props) {
  const [replacing, setReplacing] = useState(false);

  const uploadResume = useUploadResume();

  function handleUpload(file: File) {
    uploadResume.mutate(file, {
      onSuccess() {
        setReplacing(false);
      },
    });
  }
  return (
    <Card>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-red-100 p-4">
            <FileText size={28} className="text-red-600" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-semibold text-slate-900">
              {resume.fileName}
            </h2>

            <p className="text-sm text-slate-500">
              {formatFileSize(resume.fileSize)}
            </p>
          </div>
        </div>

        {/* Details */}

        <div className="grid gap-4 rounded-xl bg-slate-50 p-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              File Type
            </p>

            <p className="mt-1 font-medium">PDF Document</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Uploaded
            </p>

            <p className="mt-1 font-medium">
              {new Date(resume.uploadedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Replace */}

        {replacing ? (
          <UploadDropzone
            loading={uploadResume.isPending}
            onUpload={handleUpload}
          />
        ) : (
          <div className="flex flex-wrap justify-end gap-3">
            <Button
              variant="secondary"
              fullWidth={false}
              className="flex items-center gap-2"
              onClick={() =>
                window.open(
                  `${import.meta.env.VITE_API_BASE_URL}/${resume.fileUrl}`,
                  "_blank",
                )
              }
            >
              <Eye size={18} />
              View Resume
            </Button>

            <Button
              fullWidth={false}
              className="flex items-center gap-2"
              onClick={() => setReplacing(true)}
            >
              <RefreshCw size={18} />
              Replace Resume
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export default ResumeCard;
