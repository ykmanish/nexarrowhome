"use client";

import { useSyncExternalStore } from "react";
import { company } from "@/content/company";

const subscribe = () => () => {};

/**
 * The company email as a link, put together only in the browser. The
 * server-rendered HTML never contains the address or a mailto: link, which
 * is where spam harvesters look; people see and click the same link once the
 * page has loaded.
 */
export default function EmailLink({ className = "", subject, children }) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [user, domain] = company.email.split("@");

  if (!ready) {
    if (children) return <span className={className}>{children}</span>;
    return (
      <span className={className}>
        {user}
        <span aria-hidden="true"> [at] </span>
        {domain}
      </span>
    );
  }

  const address = `${user}@${domain}`;
  const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <a href={href} className={className}>
      {children || address}
    </a>
  );
}
