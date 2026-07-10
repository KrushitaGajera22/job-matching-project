import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import { login } from "../../services/auth.service";
import { saveAuth } from "../../utils/storage";
import { getDashboardRoute } from "../../utils/navigation";
import { Role } from "../../types/auth";
import {
  loginSchema,
  type LoginFormData,
} from "../../validations/auth.validation";
import { BriefcaseBusiness } from "lucide-react";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const { login: loginContext } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    try {
      const response = await login(data);

      saveAuth(response.accessToken, response.user);

      loginContext(response.accessToken, response.user);

      showSuccess("Welcome back!");
      setTimeout(() => {
        navigate(getDashboardRoute(response.user.role as Role));
      }, 800);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ?? "Login failed. Please try again.";

        showError(message);
      } else {
        showError("Something went wrong.");
      }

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

        <div className="mb-8 border-t border-slate-200 pt-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-800">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Sign in to continue to your dashboard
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

          <FormField label="Password" error={errors.password?.message}>
            <Input
              type="password"
              placeholder="Enter your password"
              required
              {...register("password")}
            />
          </FormField>
          <div className="mt-2 flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-violet-600 transition hover:text-violet-700"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="mt-8">
            <Button type="submit" loading={isSubmitting}>
              Login
            </Button>
            <div className="mt-6 text-center text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-violet-600 hover:text-violet-700"
              >
                Create Account
              </Link>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default Login;
