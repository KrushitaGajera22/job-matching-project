import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recruiterService } from "../../services/recruiter.service";
import { showSuccess } from "../../utils/notify";
import { adminKeys } from "../../utils/adminKeys";

export function useCreateRecruiter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: recruiterService.createRecruiter,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: adminKeys.recruiters(), // or recruiterList() depending on your keys
      });

      showSuccess("Recruiter created successfully.");
    },
  });
}
