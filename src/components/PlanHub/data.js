import {
  ClipboardCheck,
  Users,
  Headphones,
  CalendarDays,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";

export const BOOK_STEPS = [
  {
    id: 1,
    title: "Tell Us About Your Event",
    description:
      "Share your event type, location, and requirements.",
    icon: CalendarDays,
  },
  {
    id: 2,
    title: "Connect With Our Team",
    description:
      "Browse portfolios, ratings, pricing, and reviews.",
    icon: ClipboardCheck,
  },
  {
    id: 3,
    title: "Book Event",
    description:
      "Communicate with professionals, and confirm your booking.",
    icon: Headphones,
  },
  {
    id: 4,
    title: "Celebrate Your Event",
    description:
      "Enjoy your event while our professionals handle the details.",
    icon: CheckCircle,
  },
];

export const FEATURES = [
  {
    id: 1,
    icon: CalendarDays,
    title: "Smart Event Checklists",
    description:
      "Automatically create event-specific checklists with deadlines so every important task stays on track.",
  },
  {
    id: 2,
    icon: Users,
    title: "Guest & Vendor Management",
    description:
      "Manage guests, vendor bookings, contacts, payments, and reminders from one organized dashboard.",
  },
  {
    id: 3,
    icon: Star,
    title: "Budget Tracking & Expert Support",
    description:
      "Track your event budget in real time, save inspiration, and receive planning guidance from the Phozt team.",
  },
];

export const STATS = [
  {
    id: 1,
    value: "1500+",
    label: "Events Managed",
    icon: CheckCircle,
  },
  {
    id: 2,
    value: "4.9",
    label: "Avg. Satisfaction",
    icon: Clock,
  },
  {
    id: 3,
    value: "250+",
    label: "Verified Service Partners",
    icon: ClipboardCheck,
  },
];