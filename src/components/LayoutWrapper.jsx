"use client";

import { usePathname } from "next/navigation";
import HeaderTwo from "@/components/headerTwo";
import PrimaryFooter from "@/components/primaryFooter";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();

  const hideLayout = pathname === "/thank-you";

  return (
    <>
      {!hideLayout && <HeaderTwo />}

      {children}

      {!hideLayout && <PrimaryFooter />}
    </>
  );
}