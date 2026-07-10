import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import Input from "../../components/common/Input";
import { useRegister } from "../../hooks/auth/useRegister";
import {
  registerSchema,
  type RegisterFormData,
} from "../../validations/register.valdiation";

function Register() {
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: RegisterFormData) {
    mutate({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-lg">
        <Card>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Register to start exploring AI-powered job matching.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField label="First Name" error={errors.firstName?.message}>
                <Input
                  placeholder="Enter first name"
                  {...register("firstName")}
                />
              </FormField>

              <FormField label="Last Name" error={errors.lastName?.message}>
                <Input
                  placeholder="Enter last name"
                  {...register("lastName")}
                />
              </FormField>
            </div>

            <FormField label="Email" error={errors.email?.message}>
              <Input
                type="email"
                placeholder="Enter email"
                {...register("email")}
              />
            </FormField>

            <FormField label="Password" error={errors.password?.message}>
              <Input
                type="password"
                placeholder="Enter password"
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

            <Button type="submit" loading={isPending}>
              Create Account
            </Button>
          </form>

          <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-violet-600 hover:text-violet-700"
            >
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Register;
