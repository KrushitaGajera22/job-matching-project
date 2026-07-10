type Props = {
  value: number;
  showLabel?: boolean;
};

function ProgressBar({ value, showLabel = true }: Props) {
  const percentage = value <= 1 ? value * 100 : value;

  let color = "bg-red-500";

  if (percentage >= 80) {
    color = "bg-emerald-500";
  } else if (percentage >= 60) {
    color = "bg-blue-500";
  } else if (percentage >= 40) {
    color = "bg-amber-500";
  }

  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {showLabel && (
        <span className="w-12 text-right text-sm font-medium text-slate-600">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}

export default ProgressBar;
