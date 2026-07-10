import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "../common/Modal";
import Button from "../common/Button";
import FormField from "../common/FormField";
import Input from "../common/Input";

import { useUpdateSkill } from "../../hooks/admin/useUpdateSkill";

import type { Skill } from "../../types/skill";

import {
  skillSchema,
  type SkillFormData,
} from "../../validations/skill.valdidation";

type EditSkillModalProps = {
  open: boolean;
  onClose: () => void;
  skill: Skill | null;
};

function EditSkillModal({ open, onClose, skill }: EditSkillModalProps) {
  const { mutate, isPending } = useUpdateSkill();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
    defaultValues: {
      name: "",
    },
  });

  useEffect(() => {
    if (!open) return;

    reset({
      name: skill?.name ?? "",
    });
  }, [open, skill, reset]);

  function onSubmit(data: SkillFormData) {
    if (!skill) return;

    mutate(
      {
        id: skill.id,
        name: data.name,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  }

  return (
    <Modal open={open} title="Edit Skill" onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FormField label="Skill Name" error={errors.name?.message}>
          <Input placeholder="Enter skill name" {...register("name")} />
        </FormField>

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            fullWidth={false}
            disabled={isPending}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            fullWidth={false}
            loading={isPending}
            disabled={!isDirty}
          >
            Update Skill
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default EditSkillModal;
