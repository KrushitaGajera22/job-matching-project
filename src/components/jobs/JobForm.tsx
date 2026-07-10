import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "../common/FormField";
import Input from "../common/Input";
import TextArea from "../common/TextArea";

import {
  createJobSchema,
  type CreateJobForm,
} from "../../validations/job.validation";
import FormActions from "../common/FormActions";

type JobFormProps = {
  defaultValues?: Partial<CreateJobForm>;
  loading?: boolean;
  submitLabel: string;
  onSubmit: (data: CreateJobForm) => void | Promise<void>;
  onCancel: () => void;
};

function JobForm({
  defaultValues,
  loading,
  submitLabel,
  onSubmit,
  onCancel,
}: JobFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateJobForm>({
    resolver: zodResolver(createJobSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormField label="Job Title" required error={errors.title?.message}>
        <Input placeholder="Job Title" {...register("title")} />
      </FormField>

      <FormField label="Location" required error={errors.location?.message}>
        <Input placeholder="Location" {...register("location")} />
      </FormField>

      <div className="grid grid-cols-2 gap-6">
        <FormField
          label="Minimum Experience"
          required
          error={errors.minExperience?.message}
        >
          <Input
            type="number"
            {...register("minExperience", {
              valueAsNumber: true,
            })}
          />
        </FormField>

        <FormField
          label="Maximum Experience"
          required
          error={errors.maxExperience?.message}
        >
          <Input
            type="number"
            {...register("maxExperience", {
              valueAsNumber: true,
            })}
          />
        </FormField>
      </div>
      <FormField label="Expiry Date" error={errors.expiresAt?.message}>
        <Input type="date" {...register("expiresAt")} />
      </FormField>
      <FormField
        label="Description"
        required
        error={errors.description?.message}
      >
        <TextArea
          className="min-h-45"
          rows={6}
          placeholder="Describe the role, responsibilities and required skills..."
          {...register("description")}
        />
      </FormField>
      <FormActions
        submitLabel={submitLabel}
        loading={loading || isSubmitting}
        onCancel={onCancel}
      />
    </form>
  );
}
export default JobForm;
