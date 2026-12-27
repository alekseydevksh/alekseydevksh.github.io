declare global {
  interface Window {
    goatcounter?: { count?: (hit: { path: string; event?: boolean }) => void };
  }
}

/** Counts something a visitor did. A blocked or missing counter changes nothing. */
export const track = (event: string) => window.goatcounter?.count?.({ path: event, event: true });
