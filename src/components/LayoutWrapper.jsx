"use client";

import React, { memo, Suspense } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// ================================
// Dynamic Imports
// ================================

const HeaderTwo = dynamic(
  () => import("@/components/headerTwo"),
  {
    loading: () => null,
  }
);

const PrimaryFooter = dynamic(
  () => import("@/components/primaryFooter"),
  {
    loading: () => null,
  }
);

// ================================
// Layout Wrapper
// ================================

function LayoutWrapper({ children }) {
  const pathname = usePathname();

  // Hide header/footer only on Thank You page
  const hideLayout = pathname === "/thank-you";

  return (
    <>
      {!hideLayout && (
        <Suspense fallback={null}>
          <HeaderTwo />
        </Suspense>
      )}

      <main>{children}</main>

      {!hideLayout && (
        <Suspense fallback={null}>
          <PrimaryFooter />
        </Suspense>
      )}
    </>
  );
}

export default memo(LayoutWrapper);