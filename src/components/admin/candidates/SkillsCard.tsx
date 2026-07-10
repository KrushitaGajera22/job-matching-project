import Card from "../../common/Card";
import EmptyState from "../../common/EmptyState";

type Props = {
  skills: string[];
};

function SkillsCard({ skills }: Props) {
  return (
    <Card>
      <h2 className="mb-6 text-xl font-semibold">Skills</h2>

      {skills.length === 0 ? (
        <EmptyState
          title="No Skills Available"
          description="No skills have been added yet."
        />
      ) : (
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}

export default SkillsCard;
