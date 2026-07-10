type Props = {
  label: string;
  selected?: boolean;
  removable?: boolean;
  onClick?: () => void;
};

function SkillChip({
  label,
  selected = false,
  removable = false,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium
        transition-all duration-200
        ${
          selected
            ? "border-violet-600 bg-violet-600 text-white"
            : "border-slate-300 bg-white text-slate-700 hover:border-violet-500 hover:bg-violet-50"
        }
      `}
    >
      <span>{label}</span>

      {removable && (
        <span className="text-base leading-none transition hover:opacity-80">
          ×
        </span>
      )}
    </button>
  );
}

export default SkillChip;
