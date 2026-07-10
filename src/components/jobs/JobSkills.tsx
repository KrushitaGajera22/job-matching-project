import type { Skill } from "../../types/job-skill";

type Props = {
  skills: Skill[];
};

function JobSkills({ skills }: Props) {
  return (
    <div>
      {skills.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          No skills assigned.
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700"
            >
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobSkills;
