import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Input from "../common/Input";
import FormField from "../common/FormField";
import { useCreateRecruiter } from "../../hooks/admin/useCreateRecruiter";
import {
  recruiterSchema,
  type RecruiterFormData,
} from "../../validations/recruiter.validation";

type Props = {
  open: boolean;
  onClose: () => void;
};

function RecruiterFormModal({ open, onClose }: Props) {
  const { mutate, isPending } = useCreateRecruiter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RecruiterFormData>({
    resolver: zodResolver(recruiterSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: RecruiterFormData) {
    mutate(
      {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
      },
    );
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Recruiter">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="First Name" error={errors.firstName?.message}>
            <Input {...register("firstName")} />
          </FormField>

          <FormField label="Last Name" error={errors.lastName?.message}>
            <Input {...register("lastName")} />
          </FormField>
        </div>

        <FormField label="Email" error={errors.email?.message}>
          <Input type="email" {...register("email")} />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <Input type="password" {...register("password")} />
        </FormField>

        <FormField
          label="Confirm Password"
          error={errors.confirmPassword?.message}
        >
          <Input type="password" {...register("confirmPassword")} />
        </FormField>

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            fullWidth={false}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button type="submit" fullWidth={false} loading={isPending}>
            Create Recruiter
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default RecruiterFormModal;
