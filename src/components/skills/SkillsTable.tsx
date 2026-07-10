import { useState } from "react";
import { Pencil } from "lucide-react";
import { Trash2 } from "lucide-react";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import ConfirmDialog from "../common/ConfirmDialog";
import { useToggleSkill } from "../../hooks/admin/useToggleSkill";
import { useDeleteSkill } from "../../hooks/admin/useDeleteSkill";
import type { Skill } from "../../types/skill";

type SkillsTableProps = {
  skills: Skill[];
  onEdit: (skill: Skill) => void;
};

function SkillsTable({ skills, onEdit }: SkillsTableProps) {
  const { mutate: toggleSkill, isPending } = useToggleSkill();
  const { mutate: deleteSkill, isPending: deleting } = useDeleteSkill();

  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [deleteSkillItem, setDeleteSkillItem] = useState<Skill | null>(null);

  function handleToggle() {
    if (!selectedSkill) return;

    toggleSkill(
      {
        id: selectedSkill.id,
        isActive: !selectedSkill.isActive,
      },
      {
        onSuccess: () => setSelectedSkill(null),
      },
    );
  }

  if (!skills.length) {
    return (
      <div className="py-16 text-center text-slate-500">No skills found.</div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Skill
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold">
                Status
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold">
                Created
              </th>

              <th className="px-4 py-3 text-right text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {skills.map((skill) => (
              <tr
                key={skill.id}
                className="border-b last:border-none hover:bg-slate-50"
              >
                <td className="px-4 py-4 font-medium">{skill.name}</td>

                <td className="px-4 py-4">
                  <StatusBadge
                    status={skill.isActive ? "active" : "inactive"}
                  />
                </td>

                <td className="px-4 py-4">
                  {new Date(skill.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      fullWidth={false}
                      onClick={() => onEdit(skill)}
                    >
                      <Pencil size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      fullWidth={false}
                      onClick={() => setDeleteSkillItem(skill)}
                    >
                      <Trash2 size={16} />
                    </Button>{" "}
                    <Button
                      size="sm"
                      fullWidth={false}
                      variant={skill.isActive ? "danger" : "primary"}
                      onClick={() => setSelectedSkill(skill)}
                    >
                      {skill.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onConfirm={handleToggle}
        loading={isPending}
        danger={selectedSkill?.isActive}
        title={selectedSkill?.isActive ? "Deactivate Skill" : "Activate Skill"}
        description={
          selectedSkill?.isActive
            ? `Are you sure you want to deactivate "${selectedSkill?.name}"?`
            : `Are you sure you want to activate "${selectedSkill?.name}"?`
        }
        confirmText={selectedSkill?.isActive ? "Deactivate" : "Activate"}
      />
      <ConfirmDialog
        open={!!deleteSkillItem}
        onClose={() => setDeleteSkillItem(null)}
        loading={deleting}
        danger
        title="Delete Skill"
        description={`Are you sure you want to permanently delete "${deleteSkillItem?.name}"?`}
        confirmText="Delete"
        onConfirm={() => {
          if (!deleteSkillItem) return;

          deleteSkill(deleteSkillItem.id, {
            onSuccess: () => setDeleteSkillItem(null),
          });
        }}
      />
    </>
  );
}

export default SkillsTable;
