import { Modal } from "@/components/Modal/Modal";
import { shownName } from "@/lib/tuningNames";

type DeleteTuningModalProps = {
  open: boolean;
  name: string;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Asks before deleting a custom tuning. Yes is on the right. */
export function DeleteTuningModal({
  open,
  name,
  onConfirm,
  onCancel,
}: DeleteTuningModalProps) {
  return (
    <Modal
      open={open}
      title={`Delete “${shownName(name)}”?`}
      saveLabel="Yes"
      cancelLabel="No"
      onSave={onConfirm}
      onCancel={onCancel}
    >
      <p className="m-0">This can&apos;t be undone.</p>
    </Modal>
  );
}
