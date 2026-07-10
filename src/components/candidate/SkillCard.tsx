import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

type Props = {
  skills: string[];
};

function SkillsCard({ skills }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Your Skills</h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {skills.length}
        </span>
      </div>

      {skills.length === 0 ? (
        <EmptyState
          title="No skills added"
          description="Add your skills to improve AI job recommendations."
        />
      ) : (
        <>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              variant="secondary"
              fullWidth={false}
              className="flex items-center gap-2"
              onClick={() => navigate("/candidate/skills")}
            >
              Manage Skills
              <ArrowRight size={16} />
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}

export default SkillsCard;
