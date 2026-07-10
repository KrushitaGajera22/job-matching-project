import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../common/Card";
import Button from "../common/Button";
import FormField from "../common/FormField";
import Input from "../common/Input";

import {
  changePasswordSchema,
  type ChangePasswordFormData,
} from "../../validations/changePassword.validation";

import { useChangePassword } from "../../hooks/profile/useChangePassword";

function ChangePasswordCard() {
  const { mutate, isPending } = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  });

  function onSubmit(data: ChangePasswordFormData) {
    mutate(
      {
        oldPassword: data.currentPassword,
        password: data.newPassword,
      },
      {
        onSuccess: () => reset(),
      },
    );
  }

  return (
    <Card className="mt-8">
      <h2 className="mb-6 text-xl font-semibold">Change Password</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          label="Current Password"
          error={errors.currentPassword?.message}
        >
          <Input type="password" {...register("currentPassword")} />
        </FormField>

        <FormField label="New Password" error={errors.newPassword?.message}>
          <Input type="password" {...register("newPassword")} />
        </FormField>

        <FormField
          label="Confirm Password"
          error={errors.confirmPassword?.message}
        >
          <Input type="password" {...register("confirmPassword")} />
        </FormField>

        <div className="flex justify-end">
          <Button
            type="submit"
            loading={isPending}
            disabled={!isDirty}
            fullWidth={false}
          >
            Change Password
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default ChangePasswordCard;
