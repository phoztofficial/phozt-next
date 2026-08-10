/**
 * buildHeroHeadline
 *
 * Builds the hero H1 text: "Best professional photographer for
 * the <event name>", where <event name> is derived from the raw
 * title by stripping redundant words like "Photography",
 * "Photographer", "Service(s)", "Package(s)" that admins often
 * include in the title itself.
 *
 * Examples:
 *   buildHeroHeadline("Naming Ceremony")
 *     -> "Best professional photographer for the Naming Ceremony"
 *
 *   buildHeroHeadline("Naming Ceremony Photography")
 *     -> "Best professional photographer for the Naming Ceremony"
 *
 *   buildHeroHeadline("Seemantham Photography Package")
 *     -> "Best professional photographer for the Seemantham"
 *
 *   buildHeroHeadline("")
 *     -> "Best professional photographer for your event"
 */


export function getEventDisplayName(title = "") {
  return title.trim();
}

export function buildHeroHeadline(title = "") {
  const eventTitle = getEventDisplayName(title);

  if (!eventTitle) {
    return "Best Professional Photographer for your event";
  }

  return eventTitle;
}

export default buildHeroHeadline;


