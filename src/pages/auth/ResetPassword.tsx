import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, ArrowLeft } from "lucide-react";

import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";

import { useResetPassword } from "../../hooks/auth/useResetPassword";

import {
  resetPasswordSchema,
  type ResetPasswordFormData,
} from "../../validations/auth.validation";

function ResetPassword() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const { mutateAsync, isPending } = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  async function onSubmit(data: ResetPasswordFormData) {
    if (!token) return;

    try {
      await mutateAsync({
        token,
        password: data.password,
      });

      navigate("/login", { replace: true });
    } catch (error) {
      console.error(error);
    }
  }

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-100 via-slate-50 to-blue-50 px-6">
        <Card className="w-full max-w-md p-10 text-center">
          <h2 className="text-2xl font-semibold text-red-600">
            Invalid Reset Link
          </h2>

          <p className="mt-4 text-slate-500">
            This password reset link is invalid or has expired.
          </p>

          <Link
            to="/forgot-password"
            className="mt-8 inline-flex items-center gap-2 text-violet-600 hover:text-violet-700"
          >
            <ArrowLeft size={16} />
            Request another link
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-100 via-slate-50 to-blue-50 px-6">
      <Card className="w-full max-w-md p-10">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 shadow-lg">
            <BriefcaseBusiness size={30} className="text-white" />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Talent Flow
          </h1>

          <p className="mt-3 text-slate-500">Create your new password</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField label="New Password" error={errors.password?.message}>
            <Input
              type="password"
              placeholder="Enter new password"
              {...register("password")}
            />
          </FormField>

          <FormField
            label="Confirm Password"
            error={errors.confirmPassword?.message}
          >
            <Input
              type="password"
              placeholder="Confirm password"
              {...register("confirmPassword")}
            />
          </FormField>

          <div className="mt-8">
            <Button type="submit" loading={isPending}>
              Reset Password
            </Button>
          </div>
        </form>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default ResetPassword;
