import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";
import PageHeader from "../../../components/common/PageHeader";
import Pagination from "../../../components/common/Pagination";
import SkillsSkeleton from "../../../components/skeletons/SkillsSkeleton";
import SkillsTable from "../../../components/skills/SkillsTable";
import AddSkillsModal from "../../../components/skills/AddSkillsModal";
import { useSkills } from "../../../hooks/admin/useSkills";
import type { Skill } from "../../../types/skill";
import EditSkillModal from "../../../components/skills/EditSkillsModal";

function Skills() {
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");

  const [addOpen, setAddOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);

  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      search,
    }),
    [page, search],
  );

  const { data, isLoading } = useSkills(params);

  function handleAdd() {
    setAddOpen(true);
  }

  function handleEdit(skill: Skill) {
    setSelectedSkill(skill);
    setEditOpen(true);
  }

  function handleCloseEdit() {
    setEditOpen(false);
    setSelectedSkill(null);
  }

  if (isLoading) {
    return <SkillsSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skills"
        subtitle="Manage platform skills"
        action={
          <Button
            fullWidth={false}
            onClick={handleAdd}
            className="flex items-center gap-2"
          >
            <Plus size={18} />
            Add Skills
          </Button>
        }
      />

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search skills..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
        </div>

        <SkillsTable skills={data?.data ?? []} onEdit={handleEdit} />

        {data && (
          <div className="mt-6">
            <Pagination
              page={data.meta.currentPage}
              totalPages={data.meta.totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </Card>

      <AddSkillsModal open={addOpen} onClose={() => setAddOpen(false)} />

      <EditSkillModal
        open={editOpen}
        skill={selectedSkill}
        onClose={handleCloseEdit}
      />
    </div>
  );
}

export default Skills;
