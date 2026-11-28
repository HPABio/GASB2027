import type { UiKey } from "@/i18n/ui";

export type NavItem = { key: UiKey; href: string; desc?: UiKey; children?: NavItem[] };

/** Primary navigation. Hrefs are locale-neutral; prefix them with localePath(). */
export const mainNav: NavItem[] = [
  {
    key: "nav.about",
    href: "/about/",
    children: [
      { key: "nav.about.mission", href: "/about/", desc: "nav.about.mission.desc" },
      { key: "nav.about.team", href: "/about/team/", desc: "nav.about.team.desc" },
      { key: "nav.about.advisory", href: "/about/advisory-board/", desc: "nav.about.advisory.desc" },
      { key: "nav.about.membership", href: "/membership/", desc: "nav.about.membership.desc" },
    ],
  },
  {
    key: "nav.activities",
    href: "/activities/",
    children: [
      { key: "nav.activities.formats", href: "/activities/", desc: "nav.activities.formats.desc" },
      { key: "nav.activities.events", href: "/events/", desc: "nav.activities.events.desc" },
      { key: "nav.activities.conferences", href: "/activities/conferences/", desc: "nav.activities.conferences.desc" },
      { key: "nav.activities.politics", href: "/activities/politics/", desc: "nav.activities.politics.desc" },
    ],
  },
  {
    key: "nav.atlas",
    href: "/atlas/",
    children: [
      { key: "nav.atlas.overview", href: "/atlas/", desc: "nav.atlas.overview.desc" },
      { key: "nav.atlas.labs", href: "/atlas/labs/", desc: "nav.atlas.labs.desc" },
      { key: "nav.atlas.masters", href: "/atlas/masters/", desc: "nav.atlas.masters.desc" },
    ],
  },
  { key: "nav.guide", href: "/synbio/" },
  { key: "nav.news", href: "/news/" },
  { key: "nav.jobs", href: "/jobs/" },
];
