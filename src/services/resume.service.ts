import api from "../lib/api";
import type { Resume, UploadResumeResponse } from "../types/resume";

export async function getResume() {
  const { data } = await api.get<Resume>("/resumes");

  return data;
}

export async function uploadResume(file: File) {
  const formData = new FormData();

  formData.append("resume", file);

  const { data } = await api.post<UploadResumeResponse>("/resumes", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
}
