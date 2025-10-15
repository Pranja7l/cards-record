// Redirecting to the new flow
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CallBreakPlayRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.push("/callbreak/calls");
  }, [router]);

  return null;
}
