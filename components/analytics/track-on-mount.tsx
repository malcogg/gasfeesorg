"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEventName, type AnalyticsEventParams } from "@/lib/analytics/events";

export function TrackOnMount({
  name,
  params,
}: {
  name: AnalyticsEventName;
  params?: AnalyticsEventParams;
}) {
  useEffect(() => {
    trackEvent(name, params);
  }, [name, params]);

  return null;
}
