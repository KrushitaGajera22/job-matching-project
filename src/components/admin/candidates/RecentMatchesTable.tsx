import { useNavigate } from "react-router-dom";

import Card from "../../common/Card";
import Button from "../../common/Button";
import EmptyState from "../../common/EmptyState";
import ProgressBar from "../../common/ProgressBar";
import ScoreBadge from "../../common/ScoreBadge";

type Match = {
  id: string;
  finalScore: number;

  job: {
    id: string;
    title: string;
  };
};

type Props = {
  matches: Match[];
};

function RecentMatchesTable({ matches }: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <h2 className="mb-6 text-xl font-semibold">Recent AI Matches</h2>

      {matches.length === 0 ? (
        <EmptyState
          title="No Matches"
          description="This candidate hasn't matched with any jobs yet."
        />
      ) : (
        <table className="min-w-full">
          <thead className="border-b">
            <tr>
              <th className="px-4 py-3 text-left">Job</th>

              <th className="px-4 py-3 text-left">Score</th>

              <th className="px-4 py-3 text-left">Progress</th>

              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {matches.map((match) => (
              <tr key={match.id} className="border-b last:border-none">
                <td className="px-4 py-5 font-medium">{match.job.title}</td>

                <td className="px-4 py-5">
                  <ScoreBadge score={match.finalScore} />
                </td>

                <td className="w-72 px-4 py-5">
                  <ProgressBar value={match.finalScore} showLabel={false} />
                </td>

                <td className="px-4 py-5 text-right">
                  <Button
                    size="sm"
                    variant="secondary"
                    fullWidth={false}
                    onClick={() => navigate(`/admin/jobs/${match.job.id}`)}
                  >
                    View Job
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}

export default RecentMatchesTable;
