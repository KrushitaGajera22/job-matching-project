import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Card from "../../../components/common/Card";
import PageHeader from "../../../components/common/PageHeader";
import Button from "../../../components/common/Button";
import ProfileSkeleton from "../../../components/skeletons/ProfileSkeleton";

import { useProfile } from "../../../hooks/profile/useProfile";
import { useUpdateProfile } from "../../../hooks/profile/userUpdateProfile";

import type { UpdateProfileRequest } from "../../../types/user";
import ChangePasswordCard from "../../../components/profile/ChangePassword";

function AdminProfile() {
  const { data: profile, isLoading, isError } = useProfile();

  const { mutate, isPending } = useUpdateProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileRequest>({
    defaultValues: {
      firstName: "",
      lastName: "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName ?? "",
        lastName: profile.lastName ?? "",
      });
    }
  }, [profile, reset]);

  function onSubmit(data: UpdateProfileRequest) {
    mutate(data);
  }

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (isError || !profile) {
    return (
      <Card>
        <div className="py-20 text-center text-red-500">
          Failed to load profile.
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Profile"
        subtitle="Manage your account information"
      />

      <div className="mx-auto max-w-4xl">
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  First Name
                </label>

                <input
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none"
                />

                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Last Name
                </label>

                <input
                  {...register("lastName", {
                    required: "Last name is required",
                  })}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none"
                />

                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-6 rounded-xl bg-slate-50 p-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="font-medium">{profile.email}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Role</p>
                <p className="font-medium">{profile.role}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Status</p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                    profile.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {profile.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div>
                <p className="text-sm text-slate-500">Member Since</p>

                <p className="font-medium">
                  {new Date(profile.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t pt-6">
              <Button
                type="submit"
                fullWidth={false}
                loading={isPending}
                disabled={!isDirty}
              >
                Save Changes
              </Button>
            </div>
          </form>
        </Card>

        <ChangePasswordCard />
      </div>
    </div>
  );
}

export default AdminProfile;
