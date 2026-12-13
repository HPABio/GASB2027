/**
 * Authored site content (EN + DE). Facts come from the gasb.de crawl (see data/crawl);
 * copy was edited for the new information architecture. Editors change all of this in the CMS
 * after seeding; this file only defines the initial state.
 */
import type * as T from "../src/types";

export const settings: T.Settings = {
  name: "GASB",
  legalName: "German Association for Synthetic Biology – GASB e.V.",
  germanName: "Deutsche Gesellschaft für Synthetische Biologie e.V.",
  tagline: { en: "German Association for Synthetic Biology", de: "Deutsche Gesellschaft für Synthetische Biologie" },
  description: {
    en: "GASB is the non-profit association for synthetic biology in Germany. We connect students, researchers, founders and industry, organise conferences, take part in political debate and explain synthetic biology to everyone curious about it.",
    de: "Die GASB ist der gemeinnützige Verein für Synthetische Biologie in Deutschland. Wir vernetzen Studierende, Forschende, Gründer:innen und Industrie, organisieren Konferenzen, beteiligen uns an der politischen Debatte und erklären Synthetische Biologie allen, die neugierig sind.",
  },
  email: "info@ga-sb.de",
  address: { street: "Karl-von-Frisch-Str. 14", postalCode: "35043", city: "Marburg", country: { en: "Germany", de: "Deutschland" } },
  register: { court: "Amtsgericht Marburg", number: "VR 5383", taxNumber: "03125000774" },
  board: [
    { name: "Florian Hänsel", role: { en: "President", de: "Präsident" } },
    { name: "Dominic Schirmer", role: { en: "Vice President", de: "Vizepräsident" } },
    { name: "Benedikt Wiebach", role: { en: "Treasurer", de: "Schatzmeister" } },
    { name: "Lena Maria Hümmler", role: { en: "Board member", de: "Vorstandsmitglied" } },
    { name: "Nikita Edel", role: { en: "Board member", de: "Vorstandsmitglied" } },
  ],
  editorial: ["Florian Hänsel", "Dominic Schirmer", "Benedikt Wiebach", "Michael Spädt"],
  social: [
    { platform: "linkedin", url: "https://www.linkedin.com/company/gasb/", handle: "GASB" },
    { platform: "instagram", url: "https://www.instagram.com/gasb_synbio/", handle: "@gasb_synbio" },
    { platform: "x", url: "https://twitter.com/gasb_synbio", handle: "@gasb_synbio" },
    { platform: "facebook", url: "https://www.facebook.com/gasbsynbio/", handle: "gasbsynbio" },
  ],
  memberPortalUrl: "https://gasb.webling.eu/portal#/",
  membershipFormUrl: "https://gasb.webling.eu/forms/memberform/dd47ef8b2bd2897ca1f4",
  statutes: { href: "/files/GASB-Satzung-2026.pdf", label: { en: "GASB statutes (2026, German)", de: "GASB-Satzung (2026)" } },
  sepaForm: { href: "/files/GASB_Lastschriftmandat.pdf", label: { en: "SEPA direct debit mandate", de: "SEPA-Lastschriftmandat" } },
  announcement: { enabled: false, text: { en: "", de: "" } },
};

export const home: T.Home = {
  heroTitle: {
    en: "We connect Germany’s synthetic biology community.",
    de: "Wir vernetzen die Community der Synthetischen Biologie in Deutschland.",
  },
  heroBody: {
    en: "GASB is a non-profit association run by early-career scientists. We organise conferences, speak up in politics, map where synthetic biology happens and explain the field to anyone who is curious.",
    de: "Die GASB ist ein gemeinnütziger Verein, getragen von jungen Wissenschaftler:innen. Wir organisieren Konferenzen, mischen uns in die Politik ein, kartieren, wo Synthetische Biologie stattfindet, und erklären das Feld allen, die neugierig sind.",
  },
  pillars: [
    {
      title: { en: "Conferences and meetings", de: "Konferenzen und Treffen" },
      body: {
        en: "Since 2017 our annual conference has brought the German synbio community together. We co-organise the German Conference on Synthetic Biology and run the SynBioReactor for founders and investors.",
        de: "Seit 2017 bringt unsere Jahreskonferenz die deutsche SynBio-Community zusammen. Wir organisieren die German Conference on Synthetic Biology mit und veranstalten den SynBioReactor für Gründer:innen und Investor:innen.",
      },
      href: "/activities/",
      linkLabel: { en: "See our formats", de: "Unsere Formate" },
    },
    {
      title: { en: "A voice in politics", de: "Eine Stimme in der Politik" },
      body: {
        en: "We ask parties where they stand, survey our community and bring its demands to Berlin and Brussels: from gene-editing rules to research funding.",
        de: "Wir fragen Parteien nach ihren Positionen, befragen unsere Community und bringen ihre Forderungen nach Berlin und Brüssel: von Gentechnik-Regeln bis zur Forschungsförderung.",
      },
      href: "/activities/politics/",
      linkLabel: { en: "Our political work", de: "Unsere politische Arbeit" },
    },
    {
      title: { en: "The SynBio Atlas", de: "Der SynBio-Atlas" },
      body: {
        en: "Where can you study synthetic biology, and which labs work on it? The Atlas maps master’s programmes and research groups across Germany.",
        de: "Wo kann man Synthetische Biologie studieren und welche Labore forschen dazu? Der Atlas zeigt Masterstudiengänge und Forschungsgruppen in ganz Deutschland.",
      },
      href: "/atlas/",
      linkLabel: { en: "Open the Atlas", de: "Atlas öffnen" },
    },
    {
      title: { en: "Explaining the field", de: "Das Feld erklären" },
      body: {
        en: "Synthetic biology raises big questions. Our guide explains how it works, what it is used for and how it is regulated in Germany, in plain language.",
        de: "Synthetische Biologie wirft große Fragen auf. Unser Leitfaden erklärt in einfacher Sprache, wie sie funktioniert, wofür sie genutzt wird und wie sie in Deutschland reguliert ist.",
      },
      href: "/synbio/",
      linkLabel: { en: "Read the guide", de: "Zum Leitfaden" },
    },
  ],
};

export const membership: T.Membership = {
  intro: {
    en: "GASB is a Germany-wide non-profit association run by PhD students and professionals. Members get reduced fees and priority places at our events, and a community of people building synthetic biology in Germany. Students, PhD students, PIs and institutions are all welcome.",
    de: "Die GASB ist ein deutschlandweiter gemeinnütziger Verein, getragen von Promovierenden und Berufstätigen. Mitglieder erhalten ermäßigte Gebühren und bevorzugte Plätze bei unseren Veranstaltungen und eine Community von Menschen, die Synthetische Biologie in Deutschland voranbringen. Studierende, Promovierende, PIs und Institutionen sind willkommen.",
  },
  benefits: [
    {
      title: { en: "Reduced event fees", de: "Ermäßigte Teilnahmegebühren" },
      body: { en: "Pay less for GASB conferences and workshops.", de: "Weniger zahlen bei GASB-Konferenzen und Workshops." },
    },
    {
      title: { en: "Priority places", de: "Bevorzugte Plätze" },
      body: { en: "Get in first when places at an event are limited.", de: "Zuerst dabei sein, wenn Plätze begrenzt sind." },
    },
    {
      title: { en: "A national network", de: "Ein bundesweites Netzwerk" },
      body: {
        en: "Meet people from labs, start-ups and companies across Germany, and present your own work at the annual conference.",
        de: "Lerne Menschen aus Laboren, Start-ups und Unternehmen in ganz Deutschland kennen und stelle deine Arbeit auf der Jahreskonferenz vor.",
      },
    },
    {
      title: { en: "Room for your ideas", de: "Raum für deine Ideen" },
      body: {
        en: "Organise an event, run a social channel, write a policy statement or start a podcast. Active members shape what GASB does.",
        de: "Organisiere eine Veranstaltung, betreue einen Social-Media-Kanal, schreibe ein politisches Statement oder starte einen Podcast. Aktive Mitglieder gestalten, was die GASB tut.",
      },
    },
  ],
  fees: [
    { label: { en: "Students and apprentices", de: "Studierende und Auszubildende" }, amount: 12 },
    { label: { en: "Unemployed or on parental leave", de: "Arbeitslos oder in Elternzeit" }, amount: 12 },
    { label: { en: "Pensioners", de: "Rentner:innen" }, amount: 18 },
    { label: { en: "PhD students", de: "Promovierende" }, amount: 36 },
    { label: { en: "All other members", de: "Alle anderen Mitglieder" }, amount: 72 },
  ],
  active: {
    en: "Your interest goes beyond a normal membership? GASB runs on its active members. Work in a team with people from all over Germany and Europe on one of our current projects: event organisation, social media, political statements or a steering role. All work is remote, and you decide how much time you give. You can also pitch your own idea. GASB is not a research group, and all our projects are non-profit.",
    de: "Dein Interesse geht über eine normale Mitgliedschaft hinaus? Die GASB lebt von ihren aktiven Mitgliedern. Arbeite im Team mit Menschen aus ganz Deutschland und Europa an einem unserer aktuellen Projekte: Eventorganisation, Social Media, politische Statements oder eine Rolle im Steering Committee. Alles läuft remote, und du entscheidest, wie viel Zeit du investierst. Du kannst auch deine eigene Idee einbringen. Die GASB ist keine Forschungsgruppe, und alle unsere Projekte sind gemeinnützig.",
  },
  contact: { name: { en: "HR team – member administration", de: "HR-Team – Mitgliederverwaltung" }, email: "hr@ga-sb.de" },
};

export const categories: T.Category[] = [
  { slug: "politics", name: { en: "Politics", de: "Politik" } },
  { slug: "events", name: { en: "Events", de: "Veranstaltungen" } },
  { slug: "association", name: { en: "Association", de: "Verein" } },
  { slug: "community", name: { en: "Community", de: "Community" } },
  { slug: "oekoprog", name: { en: "GASB meets ÖkoProg", de: "GASB meets ÖkoProg" } },
];

export const partnersAuthored: (Omit<T.Partner, "logo"> & { logoUrl?: string })[] = [
  {
    slug: "synbioreactor",
    name: "SynBioReactor",
    url: "https://synbioreactor.de/",
    kind: "project",
    logoUrl: "https://gasb.de/wp-content/uploads/2024/11/SBR2025-Logo.png",
    description: { en: "GASB’s summit for synbio start-ups, industry and investors.", de: "Der GASB-Gipfel für SynBio-Start-ups, Industrie und Investor:innen." },
  },
  {
    slug: "bio-innovations-europe",
    name: "Bio Innovations Europe",
    url: "https://www.bioinnovationseurope.com/",
    kind: "collaboration",
    logoUrl: "https://gasb.de/wp-content/uploads/2026/04/LogoDesign_BioInnovationsFinal_BIE_Colour_Dates-scaled-1.webp",
    description: { en: "Industrial biotechnology meeting in The Hague, organised by World Bio Markets.", de: "Treffen der industriellen Biotechnologie in Den Haag, organisiert von World Bio Markets." },
  },
  {
    slug: "synbio-masteratlas",
    name: "SynBio Master Atlas",
    kind: "project",
    url: "/atlas/masters/",
    logoUrl: "https://gasb.de/wp-content/uploads/2022/06/Synbio_Masteratlas_Schriftzug.png",
  },
  {
    slug: "oekoprog",
    name: "Öko-Progressives Netzwerk",
    kind: "collaboration",
    url: "https://oekoprog.de/",
    logoUrl: "https://gasb.de/wp-content/uploads/2021/09/GASB-meets-Ökoprog-Logo-schwarz.png",
  },
];

/** Extra facts for conference editions that the archive page did not structure. */
export const conferenceExtras: Record<number, Partial<T.Conference>> = {
  2022: { city: "Würzburg", venue: "Helmholtz Institute for RNA-based Infection Research (HIRI)", start: "2022-09-21", end: "2022-09-23" },
  2021: { city: "Online", start: "2021-09-01", end: "2021-09-03" },
  2020: { city: "Online", start: "2020-09-24", end: "2020-09-25" },
  2019: { start: "2019-09-12", end: "2019-09-13" },
  2018: { start: "2018-09-27", end: "2018-09-28" },
  2017: { start: "2017-11-24", end: "2017-11-25" },
};

type PageJson = { path: string; sections: { blocks: any[] }[]; markdown: string };

/** Pages are built from authored copy plus long-form text migrated from the crawl. */
export function pages(pagesJson: PageJson[], md: (s: string, l: T.Locale) => string): T.Page[] {
  const find = (p: string) => pagesJson.find((x) => x.path === p)!;
  const blocks = (p: string) => find(p).sections.flatMap((s) => s.blocks);

  // ---- election questions 2021 (German only on the old site)
  const wp = blocks("/wahlpruefsteine2021/");
  const questions: Extract<T.Block, { type: "positions" }>["questions"] = [];
  for (let i = 0; i < wp.length; i++) {
    const b = wp[i];
    if (b.type === "richText" && /^###\s+\d\)/.test(b.markdown)) {
      const title = b.markdown.replace(/^###\s+\d\)\s*/, "").trim();
      const question = wp[i + 1]?.type === "richText" ? wp[i + 1].markdown.trim() : "";
      const tabs = wp.slice(i, i + 4).find((x: any) => x.type === "tabs");
      questions.push({
        title: { en: title, de: title },
        question: { en: question, de: question },
        answers: (tabs?.tabs ?? []).map((t: any) => ({ party: t.title, answer: { en: t.markdown, de: t.markdown } })),
      });
    }
  }

  const privacyDe = find("/datenschutz/").markdown.replace(/^#\s+.*\n+/, "");

  return [
    {
      slug: "about",
      title: { en: "Mission and vision", de: "Mission und Vision" },
      intro: {
        en: "Our mission is what we do as GASB: our tasks, the means to an end. Our vision is the future we are trying to steer towards.",
        de: "Unsere Mission ist das, was wir als GASB tun: unsere Aufgaben, die Mittel zum Zweck. Unsere Vision ist die Zukunft, auf die wir hinarbeiten.",
      },
      blocks: [
        {
          type: "richText",
          body: {
            en: "## Mission\n\nAs the German Association for Synthetic Biology, we serve as the platform for the German synbio community and as a moderator between its many parties. GASB is open to everyone interested in synthetic biology: from students to professionals, from academic labs to industry, from scientists to enthusiasts.\n\n## Vision\n\nWe believe synthetic biology will be one of the key disciplines of the 21st century, and we want to be the association for this young field in Germany. We foster responsible research and applications, and the dialogue about them in society and politics.",
            de: "## Mission\n\nAls Deutsche Gesellschaft für Synthetische Biologie sind wir die Plattform der deutschen SynBio-Community und vermitteln zwischen ihren vielen Akteuren. Die GASB steht allen offen, die sich für Synthetische Biologie interessieren: von Studierenden bis zu Berufstätigen, von Forschungslaboren bis zur Industrie, von Wissenschaftler:innen bis zu Enthusiast:innen.\n\n## Vision\n\nWir sind überzeugt, dass die Synthetische Biologie eine der Schlüsseldisziplinen des 21. Jahrhunderts wird, und wir wollen der Verband für dieses junge Forschungsfeld in Deutschland sein. Wir fördern verantwortungsvolle Forschung und Anwendungen und den Dialog darüber in Gesellschaft und Politik.",
          },
        },
        {
          type: "features",
          heading: { en: "Five things we work on", de: "Fünf Dinge, an denen wir arbeiten" },
          items: [
            {
              icon: "flask",
              title: { en: "Strengthen academic research", de: "Die akademische Forschung stärken" },
              body: {
                en: "Academic research is the core of synthetic biology. We showcase synbio research done in Germany and bring researchers together at conferences where ideas and collaborations start.",
                de: "Akademische Forschung ist der Kern der Synthetischen Biologie. Wir machen SynBio-Forschung aus Deutschland sichtbar und bringen Forschende auf Konferenzen zusammen, auf denen Ideen und Kooperationen entstehen.",
              },
              href: "/activities/conferences/",
            },
            {
              icon: "factory",
              title: { en: "Grow the synbio industry", de: "Die SynBio-Industrie aufbauen" },
              body: {
                en: "Germany’s synbio industry is still young. With the SynBioReactor (formerly the SynBio World Café) we connect founders, companies and investors so that synbio products reach everyday life faster.",
                de: "Die SynBio-Industrie in Deutschland ist noch jung. Mit dem SynBioReactor (früher SynBio World Café) vernetzen wir Gründer:innen, Unternehmen und Investor:innen, damit SynBio-Produkte schneller im Alltag ankommen.",
              },
              href: "/activities/",
            },
            {
              icon: "landmark",
              title: { en: "Start a political conversation", de: "Eine politische Debatte anstoßen" },
              body: {
                en: "Elected officials need to understand what synthetic biology can do. We represent the needs of the synbio community in politics and moderate the debate.",
                de: "Politiker:innen müssen verstehen, was Synthetische Biologie leisten kann. Wir vertreten die Anliegen der SynBio-Community in der Politik und moderieren die Debatte.",
              },
              href: "/activities/politics/",
            },
            {
              icon: "users",
              title: { en: "Bring synbio to the public", de: "SynBio in die Öffentlichkeit bringen" },
              body: {
                en: "New technologies meet scepticism. We think discussion and education work best, so we run events for the public and for students to make synthetic biology understandable.",
                de: "Neue Technologien stoßen auf Skepsis. Wir setzen auf Diskussion und Bildung und veranstalten Formate für die Öffentlichkeit und für Schüler:innen, die Synthetische Biologie verständlich machen.",
              },
              href: "/synbio/",
            },
            {
              icon: "shield",
              title: { en: "Raise awareness for safety and security", de: "Bewusstsein für Sicherheit schaffen" },
              body: {
                en: "Powerful technologies need careful thought. We start discussions about biosafety and dual use inside the community and with the public, and we hold panels on these topics.",
                de: "Mächtige Technologien brauchen sorgfältiges Nachdenken. Wir stoßen Diskussionen über Biosicherheit und Dual Use in der Community und mit der Öffentlichkeit an und veranstalten Podien dazu.",
              },
              href: "/synbio/is-it-safe/",
            },
          ],
        },
      ],
      legacyUrl: "https://gasb.de/mission-vision/",
    },
    {
      slug: "activities",
      title: { en: "Activities and events", de: "Aktivitäten und Veranstaltungen" },
      intro: {
        en: "Everything GASB does is organised by volunteers. These are our recurring formats, from scientific conferences to panel debates and film nights.",
        de: "Alles, was die GASB macht, organisieren Ehrenamtliche. Das sind unsere wiederkehrenden Formate, von wissenschaftlichen Konferenzen bis zu Podiumsdiskussionen und Filmabenden.",
      },
      blocks: [
        {
          type: "formats",
          items: [
            {
              title: { en: "GASB conference and GCSB", de: "GASB-Konferenz und GCSB" },
              body: {
                en: "Our annual conference covers the newest synbio research with keynotes from leading experts, talks by young scientists and poster sessions. GASB also co-organises the German Conference on Synthetic Biology (GCSB) with DECHEMA and partner societies.",
                de: "Unsere Jahreskonferenz zeigt die neueste SynBio-Forschung mit Keynotes führender Expert:innen, Vorträgen junger Wissenschaftler:innen und Postersessions. Außerdem organisiert die GASB die German Conference on Synthetic Biology (GCSB) mit DECHEMA und Partnergesellschaften.",
              },
              logoUrl: "https://gasb.de/wp-content/uploads/2021/12/GASB-Conference-Logo-general.png",
              href: "/activities/conferences/",
              cta: { en: "Conference archive", de: "Konferenzarchiv" },
            },
            {
              title: { en: "SynBioReactor", de: "SynBioReactor" },
              body: {
                en: "The SynBioReactor is the successor of our SynBio World Café: a hub for entrepreneurs, start-ups and investors. The programme is built around connecting people, for collaboration, knowledge exchange and investment.",
                de: "Der SynBioReactor ist der Nachfolger unseres SynBio World Café: ein Treffpunkt für Gründer:innen, Start-ups und Investor:innen. Das Programm dreht sich darum, Menschen zu verbinden, für Kooperationen, Wissensaustausch und Investitionen.",
              },
              logoUrl: "https://gasb.de/wp-content/uploads/2024/11/SBR2025-Logo.png",
              href: "https://synbioreactor.de/",
              cta: { en: "Visit synbioreactor.de", de: "Zu synbioreactor.de" },
            },
            {
              title: { en: "GASB meets ÖkoProg", de: "GASB meets ÖkoProg" },
              body: {
                en: "What does politics think about a progressive bioeconomy, and what role can synthetic biology play in sustainable agriculture? In panel discussions with politicians, scientists and experts, run with the Öko-Progressives Netzwerk e.V., we debate these questions in the open.",
                de: "Was denkt die Politik über eine progressive Bioökonomie, und welche Rolle kann Synthetische Biologie in einer nachhaltigen Landwirtschaft spielen? In Podiumsdiskussionen mit Politik, Wissenschaft und Fachleuten, gemeinsam mit dem Öko-Progressiven Netzwerk e.V., diskutieren wir diese Fragen öffentlich.",
              },
              logoUrl: "https://gasb.de/wp-content/uploads/2021/09/GASB-meets-Ökoprog-Logo-schwarz.png",
              href: "/news/?category=oekoprog",
              cta: { en: "Past discussions", de: "Vergangene Diskussionen" },
            },
            {
              title: { en: "Science Watch Parties", de: "Science Watch Parties" },
              body: {
                en: "How much truth is behind a glowing mouse? Together with the Haus der Wissenschaft we watched the series Biohackers with experts from the field and talked about what is real and what is science fiction.",
                de: "Wie viel Wahrheit steckt in einer leuchtenden Maus? Gemeinsam mit dem Haus der Wissenschaft haben wir die Serie Biohackers mit Fachleuten geschaut und darüber gesprochen, was echt ist und was Science-Fiction.",
              },
              logoUrl: "https://gasb.de/wp-content/uploads/2021/07/Science-Watch-Parties-Halbtransparent.png",
            },
            {
              title: { en: "iGEM", de: "iGEM" },
              body: {
                en: "Many GASB members have competed in iGEM, the international synthetic biology competition, as team members, leaders or advisors. We support German iGEM teams and meet them at meetups, such as the German iGEM Meetup 2018 we hosted with iGEM Marburg.",
                de: "Viele GASB-Mitglieder haben an iGEM teilgenommen, dem internationalen Wettbewerb für Synthetische Biologie, als Teammitglieder, Leitungen oder Betreuende. Wir unterstützen deutsche iGEM-Teams und treffen sie bei Meetups, etwa beim German iGEM Meetup 2018, das wir mit iGEM Marburg ausgerichtet haben.",
              },
              logoUrl: "https://gasb.de/wp-content/uploads/2021/11/IGEM_logo_2500x2500.png",
              href: "https://igem.org/",
              cta: { en: "Visit igem.org", de: "Zu igem.org" },
            },
          ],
        },
      ],
      legacyUrl: "https://gasb.de/activities-events/",
    },
    {
      slug: "politics",
      title: { en: "Politics", de: "Politik" },
      intro: {
        en: "Good rules for synthetic biology need people who understand it. We ask parties where they stand, survey our community and bring the results into the political debate.",
        de: "Gute Regeln für die Synthetische Biologie brauchen Menschen, die sie verstehen. Wir fragen Parteien nach ihren Positionen, befragen unsere Community und bringen die Ergebnisse in die politische Debatte.",
      },
      blocks: [
        { type: "postList", heading: { en: "Statements and analysis", de: "Statements und Analysen" }, category: "politics", limit: 6 },
        {
          type: "positions",
          heading: { en: "Election questions 2021: where the parties stand", de: "Wahlprüfsteine 2021: Wo die Parteien stehen" },
          intro: {
            en: "Before the 2021 federal election we sent six questions on synthetic biology to the parties. Their answers are shown as they sent them, in German.",
            de: "Vor der Bundestagswahl 2021 haben wir den Parteien sechs Fragen zur Synthetischen Biologie gestellt. Die Antworten sind so wiedergegeben, wie sie uns erreicht haben.",
          },
          source: { en: "Answers as submitted by the parties in 2021.", de: "Antworten wie 2021 von den Parteien eingereicht." },
          questions,
        },
      ],
      legacyUrl: "https://gasb.de/wahlpruefsteine2021/",
    },
    {
      slug: "imprint",
      title: { en: "Imprint", de: "Impressum" },
      blocks: [
        {
          type: "richText",
          body: {
            en: "Responsible for this website is the “German Association for Synthetic Biology – GASB e.V.”\n\n## Board\n\nFlorian Hänsel (President)  \nDominic Schirmer (Vice President)  \nBenedikt Wiebach (Treasurer)  \nLena Maria Hümmler  \nNikita Edel\n\nRegister court: Amtsgericht Marburg, register number VR 5383, tax number 03125000774\n\n## Contact\n\nGASB e.V.  \nKarl-von-Frisch-Str. 14  \n35043 Marburg  \nGermany\n\nEmail: [info@ga-sb.de](mailto:info@ga-sb.de)\n\nResponsible for content according to § 18 (2) MStV: Florian Hänsel, Dominic Schirmer and Benedikt Wiebach.\n\n## Editorial team\n\nUnless stated otherwise: Florian Hänsel, Dominic Schirmer, Benedikt Wiebach, Michael Spädt.\n\n## Terms of use\n\nCopying or distributing individual contents or complete pages without permission is not allowed. Copies and downloads for personal, private and non-commercial use are permitted.\n\n## Liability for links\n\nDespite careful checks we accept no liability for the content of external links. The operators of linked pages are solely responsible for their content. We have no influence on the content and design of these pages, including later changes, or on whether their operators comply with data protection law.",
            de: "Verantwortlich für den Internetauftritt ist die „German Association for Synthetic Biology – GASB e.V.“\n\n## Vorstand\n\nFlorian Hänsel (Präsident)  \nDominic Schirmer (Vizepräsident)  \nBenedikt Wiebach (Schatzmeister)  \nLena Maria Hümmler  \nNikita Edel\n\nRegistergericht: Amtsgericht Marburg, Registernummer VR 5383, StNr. 03125000774\n\n## Kontakt\n\nGASB e.V.  \nKarl-von-Frisch-Str. 14  \n35043 Marburg\n\nE-Mail: [info@ga-sb.de](mailto:info@ga-sb.de)\n\nInhaltlich verantwortlich gemäß § 18 Abs. 2 MStV: Florian Hänsel, Dominic Schirmer und Benedikt Wiebach.\n\n## Redaktion\n\nDie Gesamtredaktion liegt, soweit nicht anders angegeben, bei Florian Hänsel, Dominic Schirmer, Benedikt Wiebach und Michael Spädt.\n\n## Nutzungshinweise\n\nDie unerlaubte Vervielfältigung oder Weitergabe einzelner Inhalte oder kompletter Seiten ist nicht gestattet. Erlaubt ist lediglich die Herstellung von Kopien und Downloads für den persönlichen, privaten und nicht kommerziellen Gebrauch.\n\n## Haftung für Links\n\nTrotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich. Auf Inhalt und Gestaltung dieser Seiten, auch auf spätere Änderungen, sowie auf die Einhaltung des Datenschutzrechts durch ihre Betreiber haben wir keinen Einfluss.",
          },
        },
      ],
      legacyUrl: "https://gasb.de/impressum/",
    },
    {
      slug: "privacy",
      title: { en: "Privacy policy", de: "Datenschutzerklärung" },
      intro: {
        en: "Our privacy policy is published in German, which is the legally binding version.",
        de: "Hier informieren wir darüber, wie wir personenbezogene Daten verarbeiten.",
      },
      blocks: [{ type: "richText", body: { en: privacyDe, de: privacyDe } }],
      legacyUrl: "https://gasb.de/datenschutz/",
    },
    blockGallery,
  ];
}

const UP = "https://gasb.de/wp-content/uploads/";

/**
 * Reference page for editors at /blocks/: every layout block with real GASB content.
 * Hidden from search engines and the sitemap. Image fields ending in "Url" are resolved by
 * build-content.ts.
 */
const blockGallery = {
  slug: "blocks",
  title: { en: "Page building blocks", de: "Bausteine für Seiten" },
  intro: { en: "Every block editors can use on a page, with example content.", de: "Alle Blöcke, die die Redaktion auf Seiten nutzen kann, mit Beispielinhalten." },
  noindex: true,
  blocks: [
    {
      type: "hero",
      heading: { en: "Page building blocks", de: "Bausteine für Seiten" },
      body: {
        en: "This page shows every block you can add to a page in the CMS, filled with real GASB content. It is hidden from search engines. Start a new page from the Project, Event or Statement template and swap in your own text.",
        de: "Diese Seite zeigt alle Blöcke, die du im CMS zu einer Seite hinzufügen kannst, mit echten GASB-Inhalten. Sie ist vor Suchmaschinen verborgen. Starte eine neue Seite mit der Vorlage Projekt, Veranstaltung oder Stellungnahme und ersetze den Text.",
      },
      imageUrl: `${UP}2025/02/DSC03007-scaled.jpg`,
      imageAlt: { en: "The GASB team behind the SynBioReactor banner, 2025", de: "Das GASB-Team hinter dem SynBioReactor-Banner, 2025" },
      primary: { label: { en: "Become a member", de: "Mitglied werden" }, href: "/membership/" },
      secondary: { label: { en: "Contact us", de: "Kontakt" }, href: "/contact/" },
    },
    {
      type: "stats",
      heading: { en: "GASB in numbers", de: "Die GASB in Zahlen" },
      items: [
        { value: "2017", label: { en: "founded in Marburg", de: "in Marburg gegründet" } },
        { value: "261", label: { en: "members at the end of 2023", de: "Mitglieder Ende 2023" } },
        { value: "7", label: { en: "GASB conferences", de: "GASB-Konferenzen" } },
        { value: "53", label: { en: "labs in the SynBio Atlas", de: "Labore im SynBio-Atlas" } },
      ],
    },
    {
      type: "split",
      heading: { en: "Image and text rows", de: "Bild-Text-Reihen" },
      rows: [
        {
          title: { en: "A conference run by early-career researchers", de: "Eine Konferenz von jungen Forschenden" },
          body: {
            en: "Since 2017 GASB has organised a yearly conference on synthetic biology, from Marburg to Freiburg and Regensburg.",
            de: "Seit 2017 organisiert die GASB eine jährliche Konferenz zur Synthetischen Biologie, von Marburg bis Freiburg und Regensburg.",
          },
          imageUrl: `${UP}2024/01/20231211134703-d9c9affd-xx.png`,
          imageAlt: { en: "Participants of the GASB7 conference in Freiburg", de: "Teilnehmende der GASB7-Konferenz in Freiburg" },
          link: { label: { en: "Conference archive", de: "Konferenzarchiv" }, href: "/activities/conferences/" },
        },
        {
          title: { en: "Start-ups meet investors and researchers", de: "Start-ups treffen Investoren und Forschende" },
          body: {
            en: "In February 2025 GASB hosted the first SynBioReactor StartUp x Investor Summit in Berlin, born from our SynBio World Café.",
            de: "Im Februar 2025 hat die GASB in Berlin den ersten SynBioReactor StartUp x Investor Summit ausgerichtet, hervorgegangen aus unserem SynBio World Café.",
          },
          imageUrl: `${UP}2025/02/DSC02741-scaled-e1739815136613.jpg`,
          imageAlt: { en: "Discussion round at the SynBioReactor 2025", de: "Diskussionsrunde beim SynBioReactor 2025" },
          link: { label: { en: "SynBioReactor website", de: "Website des SynBioReactor" }, href: "https://synbioreactor.de/" },
        },
      ],
    },
    {
      type: "steps",
      heading: { en: "How a new page gets published", de: "So wird eine neue Seite veröffentlicht" },
      items: [
        { title: { en: "Create a page and pick a template", de: "Seite anlegen und Vorlage wählen" }, when: { en: "Content → Pages", de: "Inhalte → Seiten" } },
        { title: { en: "Fill in the blocks in English", de: "Blöcke auf Englisch ausfüllen" }, body: { en: "Add, move or delete blocks as you like.", de: "Blöcke nach Belieben hinzufügen, verschieben oder löschen." } },
        { title: { en: "Switch the locale to German and translate", de: "Sprache auf Deutsch stellen und übersetzen" }, body: { en: "Empty German fields fall back to English.", de: "Leere deutsche Felder zeigen den englischen Text." } },
        { title: { en: "Publish", de: "Veröffentlichen" }, body: { en: "The website rebuilds and the page appears at /slug/ a few minutes later.", de: "Die Website wird neu gebaut, und die Seite erscheint wenige Minuten später unter /slug/." } },
      ],
    },
    {
      type: "cards",
      heading: { en: "Cards", de: "Karten" },
      intro: { en: "Links to pages, projects or documents, with an optional image.", de: "Links zu Seiten, Projekten oder Dokumenten, optional mit Bild." },
      items: [
        { title: { en: "SynBio Atlas", de: "SynBio-Atlas" }, body: { en: "Research groups and master's programmes on a map.", de: "Forschungsgruppen und Masterstudiengänge auf einer Karte." }, href: "/atlas/" },
        { title: { en: "What is synthetic biology?", de: "Was ist Synthetische Biologie?" }, body: { en: "Our guide in ten short chapters.", de: "Unser Leitfaden in zehn kurzen Kapiteln." }, href: "/synbio/" },
        { title: { en: "Job board", de: "Stellenbörse" }, body: { en: "Positions in synthetic biology, or post your own.", de: "Stellen in der Synthetischen Biologie, oder schreib selbst eine aus." }, href: "/jobs/" },
      ],
    },
    {
      type: "people",
      heading: { en: "People", de: "Personen" },
      intro: { en: "Picked from Team & advisory board in the CMS.", de: "Ausgewählt aus Team & Beirat im CMS." },
      people: ["florian-hansel", "dominic-schirmer", "benedikt-wiebach", "nikita-edel"],
    },
    {
      type: "logos",
      heading: { en: "Projects and partners", de: "Projekte und Partner" },
      items: [
        { name: "SynBioReactor", href: "https://synbioreactor.de/", logoUrl: `${UP}2024/11/SBR2025-Logo.png` },
        { name: "Bio Innovations Europe", href: "https://www.bioinnovationseurope.com/", logoUrl: `${UP}2026/04/LogoDesign_BioInnovationsFinal_BIE_Colour_Dates-scaled-1.webp` },
        { name: "SynBio Master Atlas", href: "/atlas/masters/", logoUrl: `${UP}2022/06/Synbio_Masteratlas_Schriftzug.png` },
        { name: "Öko-Progressives Netzwerk", href: "https://oekoprog.de/", logoUrl: `${UP}2021/09/GASB-meets-Ökoprog-Logo-schwarz.png` },
      ],
    },
    {
      type: "embed",
      heading: { en: "Video", de: "Video" },
      url: "https://www.youtube.com/watch?v=xtNa1oKLT7k",
      title: { en: "Plants of the future: panel discussion from GASB meets Ökoprog", de: "Pflanzen der Zukunft: Diskussion aus GASB meets Ökoprog" },
      caption: { en: "Recording on the Progressive Agrarwende channel (in German).", de: "Aufzeichnung auf dem Kanal von Progressive Agrarwende." },
    },
    { type: "events", heading: { en: "Upcoming events", de: "Kommende Veranstaltungen" }, limit: 4 },
    {
      type: "contact",
      heading: { en: "Get in touch", de: "Kontakt" },
      items: [
        { channel: "email", label: { en: "General questions", de: "Allgemeine Fragen" }, value: "info@ga-sb.de", href: "mailto:info@ga-sb.de" },
        { channel: "email", label: { en: "Membership and getting active", de: "Mitgliedschaft und aktiv werden" }, value: "hr@ga-sb.de", href: "mailto:hr@ga-sb.de" },
        { channel: "linkedin", label: { en: "News and events", de: "Neuigkeiten und Termine" }, value: "linkedin.com/company/gasb", href: "https://www.linkedin.com/company/gasb/" },
      ],
    },
    {
      type: "cta",
      heading: { en: "Ready to build a page?", de: "Bereit für eine eigene Seite?" },
      body: { en: "Open the CMS, create a page and choose a template.", de: "Öffne das CMS, lege eine Seite an und wähle eine Vorlage." },
      primary: { label: { en: "Contact the web team", de: "Web-Team kontaktieren" }, href: "/contact/" },
    },
  ],
} as unknown as T.Page;
