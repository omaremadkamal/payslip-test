"use client";

import React, { Fragment, useEffect, useState } from "react";

/**
 * With `cacheComponents` on, Next.js keeps the previous page mounted but hidden.
 * This clears a form when the user leaves, so old values and passwords do not come back.
 */
export default function ResetOnLeave({ children }: { children: React.ReactNode }) {
  const [version, setVersion] = useState(0);
  useEffect(() => () => setVersion((v) => v + 1), []);
  return <Fragment key={version}>{children}</Fragment>;
}
