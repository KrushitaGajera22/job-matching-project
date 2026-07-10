import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";
import type { CandidateProfile } from "../../types/candidate";
import { useUpdateCandidateProfile } from "../../hooks/candidate/useUpdateCandidateProfile";
import {
  candidateProfileSchema,
  type CandidateProfileFormData,
} from "../../validations/candidate.validation";
import ChangePasswordCard from "../profile/ChangePassword";

type Props = {
  profile: CandidateProfile;
  error?: string;
};

function CandidateProfileForm({ profile }: Props) {
  const { mutate, isPending } = useUpdateCandidateProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<CandidateProfileFormData>({
    resolver: zodResolver(candidateProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      location: "",
      currentTitle: "",
      yearsExperience: 0,
    },
  });

  useEffect(() => {
    reset({
      firstName: profile.firstName,
      lastName: profile.lastName,
      phone: profile.phone,
      location: profile.location,
      currentTitle: profile.currentTitle,
      yearsExperience: profile.yearsExperience,
    });
  }, [profile, reset]);

  function onSubmit(data: CandidateProfileFormData) {
    mutate(data);
  }

  return (
    <div>
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Keep your profile up to date to improve AI job recommendations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="First Name"
              {...register("firstName")}
              error={errors.firstName?.message}
            />

            <Input
              label="Last Name"
              {...register("lastName")}
              error={errors.lastName?.message}
            />

            <Input
              label="Phone"
              {...register("phone")}
              error={errors.phone?.message}
            />

            <Input
              label="Location"
              {...register("location")}
              error={errors.location?.message}
            />

            <Input
              label="Current Title"
              {...register("currentTitle")}
              error={errors.currentTitle?.message}
            />

            <Input
              type="number"
              label="Years of Experience"
              {...register("yearsExperience", {
                valueAsNumber: true,
              })}
              error={errors.yearsExperience?.message}
            />
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-6">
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
  );
}

export default CandidateProfileForm;
