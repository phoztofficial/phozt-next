import LearnPageClient from "./LearnPageClient";

export const metadata = {
  title: "Photography & Event Management Courses | Phozt",
  description:
    "Learn photography, videography, editing, makeup, event management and decoration with Phozt. Get practical training, industry mentors and course certificates.",
  alternates: {
    canonical: "https://phozt.com/learn",
  },
};

export default function LearnPage() {
  return <LearnPageClient />;
}