import Button from "./Button";

type FormActionsProps = {
  submitLabel: string;
  loading?: boolean;
  onCancel: () => void;
};

function FormActions({
  submitLabel,
  loading = false,
  onCancel,
}: FormActionsProps) {
  return (
    <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">
      <Button
        type="button"
        variant="secondary"
        fullWidth={false}
        onClick={onCancel}
      >
        Cancel
      </Button>

      <Button type="submit" loading={loading} fullWidth={false}>
        {submitLabel}
      </Button>
    </div>
  );
}

export default FormActions;
