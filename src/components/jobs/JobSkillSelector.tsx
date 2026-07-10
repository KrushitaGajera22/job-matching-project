import { useEffect, useState } from "react";

import { useAllSkills } from "../../hooks/jobs/skills/useAllSkills";
import { useJobSkills } from "../../hooks/jobs/skills/useJobSkills";
import { useUpsertJobSkills } from "../../hooks/jobs/skills/useUpsertJobSkills";

import Button from "../common/Button";
import Card from "../common/Card";

type Props = {
  jobId: string;
  onClose: () => void;
};

function JobSkillSelector({ jobId, onClose }: Props) {
  const { data: allSkills = [], isLoading: loadingAll } = useAllSkills();

  const { data: jobSkills = [], isLoading: loadingJob } = useJobSkills(jobId);

  const { mutateAsync: saveSkills, isPending } = useUpsertJobSkills();

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  useEffect(() => {
    setSelectedSkills(jobSkills.map((skill) => skill.id));
  }, [jobSkills]);

  function toggleSkill(skillId: string) {
    setSelectedSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId],
    );
  }

  async function handleSave() {
    await saveSkills({
      id: jobId,
      skillIds: selectedSkills,
    });

    onClose();
  }

  if (loadingAll || loadingJob) {
    return (
      <Card>
        <div className="py-10 text-center text-slate-500">
          Loading skills...
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Select the required skills for this job.
        </p>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700">
          {selectedSkills.length} selected
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {allSkills
          .filter(
            (skill) => skill.isActive || selectedSkills.includes(skill.id),
          )
          .map((skill) => {
            const checked = selectedSkills.includes(skill.id);
            const disabled = !skill.isActive && !checked;

            return (
              <label
                key={skill.id}
                className={`flex items-center justify-between rounded-xl border p-4 transition ${
                  checked
                    ? "border-violet-500 bg-violet-50"
                    : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50"
                } ${!skill.isActive ? "border-amber-300 bg-amber-50" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-violet-600"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => toggleSkill(skill.id)}
                  />

                  <span className="font-medium text-slate-700">
                    {skill.name}
                  </span>
                </div>

                {!skill.isActive && (
                  <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">
                    Inactive
                  </span>
                )}
              </label>
            );
          })}
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
        <Button variant="secondary" fullWidth={false} onClick={onClose}>
          Cancel
        </Button>

        <Button fullWidth={false} loading={isPending} onClick={handleSave}>
          Save Skills
        </Button>
      </div>
    </div>
  );
}

export default JobSkillSelector;
