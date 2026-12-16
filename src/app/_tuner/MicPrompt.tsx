import { Button } from "@/components/Button/Button";
import type { MicStatus } from "@/hooks/usePitch";

const MESSAGES: Partial<Record<MicStatus, string>> = {
  denied: "Microphone access is blocked. Allow it in your browser settings, then try again.",
  unsupported: "This browser can't use the microphone.",
  error: "Couldn't start the microphone. Try again.",
};

type MicPromptProps = {
  status: MicStatus;
  onStart: () => void;
};

/** Start button and mic error messages; hidden while listening. */
export function MicPrompt({ status, onStart }: MicPromptProps) {
  if (status === "listening") return null;

  const message = MESSAGES[status];

  return (
    <div className="mb-6 flex flex-col items-center gap-3 px-6 text-center">
      {message && <p role="status">{message}</p>}
      {status !== "unsupported" && (
        <Button
          variant="filled"
          size="lg"
          onClick={onStart}
          disabled={status === "starting"}
        >
          {status === "starting" ? "Starting…" : "Start tuning"}
        </Button>
      )}
    </div>
  );
}
