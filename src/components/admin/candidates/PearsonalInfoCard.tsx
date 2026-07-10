import Card from "../../common/Card";

type Props = {
  candidate: {
    firstName: string;
    lastName: string;
    phone: string | null;
    location: string | null;
    currentTitle: string | null;
    yearsExperience: number | null;
    user: {
      email: string;
    };
    createdAt: string;
  };
};

function PersonalInfoCard({ candidate }: Props) {
  return (
    <Card>
      <h2 className="mb-6 text-xl font-semibold">Personal Information</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <InfoItem label="First Name" value={candidate.firstName} />

        <InfoItem label="Last Name" value={candidate.lastName} />

        <InfoItem label="Email" value={candidate.user.email} />

        <InfoItem label="Phone" value={candidate.phone ?? "-"} />

        <InfoItem label="Location" value={candidate.location ?? "-"} />

        <InfoItem label="Current Title" value={candidate.currentTitle ?? "-"} />

        <InfoItem
          label="Experience"
          value={
            candidate.yearsExperience
              ? `${candidate.yearsExperience} Years`
              : "-"
          }
        />

        <InfoItem
          label="Joined"
          value={new Date(candidate.createdAt).toLocaleDateString()}
        />
      </div>
    </Card>
  );
}

type ItemProps = {
  label: string;
  value: string;
};

function InfoItem({ label, value }: ItemProps) {
  return (
    <div>
      <p className="text-sm text-slate-500">{label}</p>

      <p className="mt-1 font-medium text-slate-800">{value}</p>
    </div>
  );
}

export default PersonalInfoCard;
