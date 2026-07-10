export interface Resume {
  id: string;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  fileSize: number;
  uploadedAt: string;
}

export interface UploadResumeResponse {
  message: string;
  resume: Resume;
}
