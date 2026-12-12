"use client";

import React from "react";

/**
 * Clean architectural solid background canvas—no floating gradient blobs.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-background"
    />
  );
}
