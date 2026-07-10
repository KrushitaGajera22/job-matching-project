import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, ArrowLeft } from "lucide-react";

import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";

import { useForgotPassword } from "../../hooks/auth/useForgotPassword";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "../../validations/auth.validation";

function ForgotPassword() {
  const [emailSent, setEmailSent] = useState(false);

  const { mutateAsync, isPending } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordFormData) {
    try {
      await mutateAsync(data);
      setEmailSent(true);
    } catch (error) {
      console.error(error);
    }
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

          <p className="mt-3 text-slate-500">
            AI-powered recruitment and talent matching platform
          </p>
        </div>

        {!emailSent ? (
          <>
            <div className="mb-8 border-t border-slate-200 pt-8 text-center">
              <h2 className="text-2xl font-semibold text-slate-800">
                Forgot Password
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Enter your email address and we'll send you a password reset
                link.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <FormField label="Email" error={errors.email?.message}>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                />
              </FormField>

              <div className="mt-8">
                <Button type="submit" loading={isPending}>
                  Send Reset Link
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="border-t border-slate-200 pt-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <span className="text-3xl text-green-600">✓</span>
            </div>

            <h2 className="mt-5 text-2xl font-semibold text-slate-800">
              Check Your Email
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              If an account exists with this email address, you'll receive a
              password reset link shortly.
            </p>
          </div>
        )}

        <div className="mt-8 border-t border-slate-200 pt-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-700"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default ForgotPassword;
