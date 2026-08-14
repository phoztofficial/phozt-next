import PlanHubClient from "./PlanHubClient";

export const metadata = {
  title: "Plan Hub — Event Planning & Vendor Booking | Phozt",
  description:
    "Plan your wedding, birthday, engagement or corporate event with Phozt Plan Hub. Find photographers, decorators, makeup artists and complete event management, all in one place.",
  alternates: {
    canonical: "https://phozt.com/plan-hub",
  },
};

export default function PlanHubPage() {
  return <PlanHubClient />;
}