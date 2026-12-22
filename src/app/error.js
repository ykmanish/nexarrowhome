"use client";

import ErrorView from "@/components/sections/ErrorView";

/** The same for pages without the site's frame, or when that frame itself fails. */
export default function RootError() {
  return (
    <main id="main">
      <ErrorView bare />
    </main>
  );
}
