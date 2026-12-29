// Sends Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so callers pass only event-specific properties.
type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track: (name: string, properties?: TrackProperties) => void;
    };
  }
}

/** Sends a Pendo Track Event. Does nothing if the Pendo agent isn't loaded, and never throws. */
export function trackEvent(name: string, properties?: TrackProperties): void {
  try {
    window.pendo?.track(name, properties);
  } catch (e) {
    console.warn("Pendo track event failed", e);
  }
}
