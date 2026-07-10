import { useMemo, useState } from "react";

import Modal from "../common/Modal";
import Button from "../common/Button";

import { useCreateSkill } from "../../hooks/admin/useCreateSkill";

type Props = {
  open: boolean;
  onClose: () => void;
};

function AddSkillsModal({ open, onClose }: Props) {
  const [input, setInput] = useState("");

  const { mutate, isPending } = useCreateSkill();

  const skills = useMemo(() => {
    return Array.from(
      new Set(
        input
          .split(/[\n,]/)
          .map((skill) => skill.trim())
          .filter(Boolean),
      ),
    );
  }, [input]);

  function handleClose() {
    if (isPending) return;

    setInput("");
    onClose();
  }

  function handleSubmit() {
    if (!skills.length) return;

    mutate(
      {
        skills,
      },
      {
        onSuccess: () => {
          setInput("");
          onClose();
        },
      },
    );
  }

  return (
    <Modal open={open} title="Add Skills" onClose={handleClose}>
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Skills
          </label>

          <textarea
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`React
Angular
Vue.js
Node.js
NestJS
MongoDB

or

React, Angular, Vue.js`}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none"
          />

          <p className="mt-2 text-sm text-slate-500">
            Enter one skill per line or separate multiple skills using commas.
          </p>
        </div>

        <div className="rounded-xl border bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-medium text-slate-700">Skills Preview</h3>

            <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700">
              {skills.length} Skill{skills.length !== 1 ? "s" : ""}
            </span>
          </div>

          {skills.length ? (
            <div className="flex max-h-52 flex-wrap gap-2 overflow-y-auto">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No skills added.</p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            fullWidth={false}
            disabled={isPending}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            fullWidth={false}
            loading={isPending}
            disabled={!skills.length}
            onClick={handleSubmit}
          >
            Add {skills.length || ""} Skill
            {skills.length !== 1 ? "s" : ""}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default AddSkillsModal;
