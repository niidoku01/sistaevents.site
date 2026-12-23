import { useEffect, useState } from "react";
import { getConvexAdminSecret } from "@/lib/api";

export type AdminSecretState =
  | { status: "loading"; secret: null }
  | { status: "ready"; secret: string }
  | { status: "error"; secret: null; error: Error };

export const useConvexAdminSecret = (): AdminSecretState => {
  const [state, setState] = useState<AdminSecretState>({ status: "loading", secret: null });

  useEffect(() => {
    let cancelled = false;
    getConvexAdminSecret()
      .then((secret) => {
        if (!cancelled) setState({ status: "ready", secret });
      })
      .catch((error) => {
        if (!cancelled) {
          const normalizedError = error instanceof Error ? error : new Error("Unknown error");
          console.error("Failed to obtain Convex admin secret", normalizedError);
          setState({ status: "error", secret: null, error: normalizedError });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};