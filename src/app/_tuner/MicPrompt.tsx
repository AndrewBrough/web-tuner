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
  onStop: () => void;
};

/** Start/stop tuning button and mic error messages. */
export function MicPrompt({ status, onStart, onStop }: MicPromptProps) {
  const message = MESSAGES[status];
  const listening = status === "listening";

  return (
    <div className="mb-6 short:mb-3 flex flex-col items-center gap-3 px-6 text-center">
      {message && <p role="status">{message}</p>}
      {status !== "unsupported" && (
        <Button
          variant={listening ? "stop" : "go"}
          size="lg"
          onClick={listening ? onStop : onStart}
          disabled={status === "starting"}
        >
          {listening
            ? "Stop listening"
            : status === "starting"
              ? "Starting…"
              : "Start listening"}
        </Button>
      )}
    </div>
  );
}
