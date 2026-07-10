import { useEffect, useMemo, useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";
import Skeleton from "../common/Skeleton";
import SkillChip from "./SkillChip";
import { useAllSkills } from "../../hooks/candidate/useAllSkills";
import { useCandidateSkills } from "../../hooks/candidate/useCandidateSkills";
import { useUpdateCandidateSkills } from "../../hooks/candidate/useUpdateCandidateSkills";

function CandidateSkillSelector() {
  const [search, setSearch] = useState("");

  const { data: allSkills = [], isLoading: loadingAll } = useAllSkills();

  const { data: candidateSkills = [], isLoading: loadingCandidate } =
    useCandidateSkills();

  const { mutate, isPending } = useUpdateCandidateSkills();

  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);

  useEffect(() => {
    if (candidateSkills.length > 0) {
      setSelectedSkillIds(candidateSkills.map((skill) => skill.id));
    }
  }, [candidateSkills]);

  const filteredSkills = useMemo(() => {
    return allSkills.filter(
      (skill) =>
        (skill.isActive || selectedSkillIds.includes(skill.id)) &&
        !selectedSkillIds.includes(skill.id) &&
        skill.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [allSkills, selectedSkillIds, search]);
  console.log("filteredSkills: ", filteredSkills);

  const selectedSkills = useMemo(() => {
    return candidateSkills.filter((skill) =>
      selectedSkillIds.includes(skill.id),
    );
  }, [candidateSkills, selectedSkillIds]);

  function addSkill(id: string) {
    setSelectedSkillIds((prev) => [...prev, id]);
  }

  function removeSkill(id: string) {
    setSelectedSkillIds((prev) => prev.filter((item) => item !== id));
  }

  function handleSave() {
    mutate({
      skillIds: selectedSkillIds,
    });
  }

  if (loadingAll || loadingCandidate) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-full" />

        <Skeleton className="h-24 w-full" />

        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const hasChanges =
    JSON.stringify([...selectedSkillIds].sort()) !==
    JSON.stringify(candidateSkills.map((s) => s.id).sort());

  return (
    <div className="space-y-8">
      {/* Selected Skills */}

      <div>
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Selected Skills
        </h3>

        {selectedSkills.length === 0 ? (
          <p className="text-sm text-slate-500">No skills selected yet.</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {selectedSkills.map((skill) => (
              <SkillChip
                key={skill.id}
                label={skill.isActive ? skill.name : `${skill.name} (Inactive)`}
                selected
                removable
                onClick={() => removeSkill(skill.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Search */}

      <div>
        <Input
          placeholder="Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Available Skills */}

      <div>
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Available Skills
        </h3>

        {filteredSkills.length === 0 ? (
          <EmptyState
            title="No skills found"
            description="Try another search."
          />
        ) : (
          <div className="flex flex-wrap gap-3">
            {filteredSkills.map((skill) => (
              <SkillChip
                key={skill.id}
                label={skill.name}
                onClick={() => addSkill(skill.id)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          fullWidth={false}
          loading={isPending}
          disabled={!hasChanges}
          onClick={handleSave}
        >
          Save Skills
        </Button>
      </div>
    </div>
  );
}

export default CandidateSkillSelector;
