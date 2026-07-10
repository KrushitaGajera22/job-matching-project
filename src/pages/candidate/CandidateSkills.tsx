import CandidateSkillSelector from "../../components/candidate/CanddiateSkillSelector";
import Card from "../../components/common/Card";
import PageHeader from "../../components/common/PageHeader";

function CandidateSkills() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Skills"
        subtitle="Manage your technical skills to improve AI job matching."
      />

      <Card>
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-900">Skills</h2>

          <p className="mt-2 text-sm text-slate-500">
            Add or remove skills to keep your profile up to date. Your selected
            skills are used to calculate AI-powered job match scores.
          </p>
        </div>

        <CandidateSkillSelector />
      </Card>
    </div>
  );
}

export default CandidateSkills;
