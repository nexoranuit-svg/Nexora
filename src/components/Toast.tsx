import { useStore } from "../lib/store";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-zone" role="status" aria-live="polite">
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
