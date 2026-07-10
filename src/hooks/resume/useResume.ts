import { useQuery } from "@tanstack/react-query";
import { getResume } from "../../services/resume.service";

export function useResume() {
  return useQuery({
    queryKey: ["resume"],
    queryFn: getResume,
    retry: false,
  });
}
