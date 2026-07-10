import { Upload, Loader2 } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { showError } from "../../utils/notify";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

type Props = {
  onUpload: (file: File) => void;
  loading?: boolean;
};

function UploadDropzone({ onUpload, loading = false }: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,

    accept: {
      "application/pdf": [".pdf"],
    },

    maxSize: MAX_FILE_SIZE,

    disabled: loading,

    onDropAccepted(files) {
      onUpload(files[0]);
    },

    onDropRejected(errors) {
      const error = errors[0];

      if (!error) return;

      const code = error.errors[0]?.code;

      switch (code) {
        case "file-invalid-type":
          showError("Only PDF files are allowed.");
          break;

        case "file-too-large":
          showError("Maximum file size is 5 MB.");
          break;

        default:
          showError("Unable to upload the selected file.");
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`
        cursor-pointer
        rounded-2xl
        border-2
        border-dashed
        p-10
        text-center
        transition-all
        ${
          isDragActive
            ? "border-violet-500 bg-violet-50"
            : "border-slate-300 hover:border-violet-400 hover:bg-slate-50"
        }
        ${loading ? "cursor-not-allowed opacity-60" : ""}
      `}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center">
        {loading ? (
          <Loader2 size={44} className="mb-4 animate-spin text-violet-600" />
        ) : (
          <Upload size={44} className="mb-4 text-violet-600" />
        )}

        <h3 className="text-lg font-semibold text-slate-900">
          {loading
            ? "Uploading Resume..."
            : isDragActive
              ? "Drop your resume here"
              : "Upload your Resume"}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Drag & drop your PDF here or click to browse.
        </p>

        <div className="mt-6 rounded-full bg-slate-100 px-4 py-2 text-xs text-slate-600">
          PDF only • Maximum 5 MB
        </div>
      </div>
    </div>
  );
}

export default UploadDropzone;
