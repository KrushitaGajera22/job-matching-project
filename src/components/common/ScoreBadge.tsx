type Props = {
  score: number;
};

function ScoreBadge({ score }: Props) {
  // Accept both 0-1 and 0-100 values
  const percentage = score <= 1 ? Math.round(score * 100) : Math.round(score);

  let bg = "bg-red-100";
  let text = "text-red-700";
  let label = "Poor";

  if (percentage >= 80) {
    bg = "bg-emerald-100";
    text = "text-emerald-700";
    label = "Excellent";
  } else if (percentage >= 60) {
    bg = "bg-blue-100";
    text = "text-blue-700";
    label = "Good";
  } else if (percentage >= 40) {
    bg = "bg-amber-100";
    text = "text-amber-700";
    label = "Average";
  }

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${bg} ${text}`}
    >
      <span>{percentage}%</span>

      <span className="text-xs font-medium opacity-80">{label}</span>
    </div>
  );
}

export default ScoreBadge;
