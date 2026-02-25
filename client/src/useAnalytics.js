import { useCallback } from "react";
import { trackEvent } from "./api";

export default function useAnalytics() {
  return useCallback((eventName, metadata = {}) => {
    return trackEvent({ eventName, metadata }).catch(() => {});
  }, []);
}
