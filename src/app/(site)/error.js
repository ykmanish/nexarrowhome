"use client";

import ErrorView from "@/components/sections/ErrorView";

/** A page of the site that broke while it was open. The header and footer stay. */
export default function SiteError() {
  return <ErrorView />;
}
