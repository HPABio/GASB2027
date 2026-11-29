/**
 * Former steering committee members ("Vorstand") of GASB e.V.
 *
 * Sources (GASB Google Drive):
 * - Gründungsfeier.pptx (founding board 2017)
 * - Annual Members Meeting 2018 + Members Meeting 2019 slides (SC election table 2018 → 2019)
 * - Minutes Members Meeting 2020 (15.12.2020)
 * - Protokoll der Mitgliederversammlung 2021 (08.12.2021), 2022 (07.12.2022), 2023 (04.12.2023), 2024 (09.12.2024)
 * - Sheet "Steering Committee Information (Contacts info and positions)", tabs 2021–2023
 *
 * Years are the calendar years an office was held. Until 2019 elections took place at the
 * summer members' meeting (terms 2018–2019, 2019–2020); since December 2020 the committee is
 * elected in December for the following year. People on the current steering committee are not
 * listed here (they appear in the "steering" group); they can be added once they step down.
 *
 * Only data needed for the public page is kept here: name, offices, years and a photo that was
 * already published on gasb.de.
 */
import type { L } from "../src/types";

const O = {
  founding: { en: "Founding steering committee", de: "Gründungsvorstand" },
  head: { en: "Head of Steering", de: "Vorsitz" },
  vice: { en: "Vice Head of Steering", de: "Stellvertretender Vorsitz" },
  treasurer: { en: "Treasurer", de: "Kassenwart" },
  cfo: { en: "Chief Financial Officer", de: "Finanzvorstand" },
  it: { en: "IT Officer", de: "IT-Vorstand" },
  admin: { en: "Administrative Officer", de: "Verwaltungsvorstand" },
  adminInterim: { en: "Administrative Officer (interim)", de: "Verwaltungsvorstand (kommissarisch)" },
  outreach: { en: "Officer for Public Relations", de: "Vorstand für Öffentlichkeitsarbeit" },
  industry: { en: "Officer for Industry Collaboration", de: "Vorstand für Industriekooperation" },
  academic: { en: "Officer for Academic Collaboration", de: "Vorstand für akademische Kooperationen" },
  associations: { en: "Officer for Association Collaboration", de: "Vorstand für Vereinskooperationen" },
  politics: { en: "Officer for Politics", de: "Vorstand für Politik" },
  ethics: { en: "Officer for Ethics", de: "Vorstand für Ethik" },
  biosecurity: { en: "Officer for Biosecurity and Responsible Research", de: "Vorstand für Biosicherheit und verantwortungsbewusste Forschung" },
  education: { en: "Officer for Education", de: "Vorstand für Bildung" },
  secretary: { en: "Secretary", de: "Schriftführung" },
  sponsoring: { en: "Officer for Sponsoring", de: "Vorstand für Sponsoring" },
  hr: { en: "Officer for Human Resources", de: "Vorstand für Personalwesen" },
  website: { en: "Officer for Website and Online Presence", de: "Vorstand für Internetpräsenz" },
  legal: { en: "Officer for Legal Affairs and Data Protection", de: "Vorstand für rechtliche Angelegenheiten und Datenschutz" },
} satisfies Record<string, L>;

type Term = [title: L, from: number, to?: number];
export type AlumnusSource = { name: string; photo?: string; offices: Term[] };

const UP = "https://gasb.de/wp-content/uploads/";

export const alumni: AlumnusSource[] = [
  { name: "Nicolas Krink", photo: `${UP}2021/07/Nicolas-Krink.png`, offices: [[O.founding, 2017, 2018], [O.head, 2019, 2020], [O.academic, 2018, 2020], [O.education, 2018, 2019]] },
  { name: "Anne Löchner", offices: [[O.founding, 2017, 2018], [O.treasurer, 2018, 2020]] },
  { name: "Max Mundt", offices: [[O.founding, 2017, 2018], [O.vice, 2018, 2019]] },
  { name: "Daniel Hürtgen", offices: [[O.founding, 2017, 2018], [O.industry, 2018, 2020], [O.sponsoring, 2018, 2019]] },
  { name: "Luis Carreira", offices: [[O.founding, 2017, 2018], [O.associations, 2018, 2019]] },
  { name: "Fabian Rohden", photo: `${UP}2021/05/Fabian-Farbbild.jpg`, offices: [[O.head, 2018, 2019], [O.politics, 2018, 2022], [O.ethics, 2018, 2021]] },
  { name: "Robert Giessmann", offices: [[O.it, 2018, 2020]] },
  { name: "Katarzyna Lipinska", photo: `${UP}2021/06/Kasia.jpg`, offices: [[O.admin, 2018, 2021], [O.secretary, 2018, 2019], [O.associations, 2021]] },
  { name: "Hendrik Cooper", photo: `${UP}2022/09/Hendrik-Cooper-e1671129769332.png`, offices: [[O.head, 2021, 2022], [O.vice, 2019, 2020], [O.outreach, 2018, 2019], [O.industry, 2023]] },
  { name: "René Inckemann", photo: `${UP}2022/09/René-Inckeman-e1671134591604.png`, offices: [[O.head, 2023], [O.vice, 2021, 2022], [O.associations, 2019, 2020], [O.education, 2019, 2021]] },
  { name: "Jakob Schweizer", photo: `${UP}2024/03/SchweizerJakob-Portrait-min-e1710688049286.jpg`, offices: [[O.outreach, 2019, 2022]] },
  { name: "Anna Trodler", offices: [[O.secretary, 2019, 2021], [O.sponsoring, 2021]] },
  { name: "Anja Hofmann", offices: [[O.sponsoring, 2019, 2020]] },
  { name: "Simon Kelterborn", photo: `${UP}2021/06/Simon.jpg`, offices: [[O.it, 2021]] },
  { name: "Jonathan Funk", photo: `${UP}2023/04/JonathanFunk-e1682800044820.jpg`, offices: [[O.treasurer, 2021, 2023], [O.cfo, 2022, 2023], [O.industry, 2021]] },
  { name: "Vinca Seiler", photo: `${UP}2022/12/Vinca-e1671180361559.png`, offices: [[O.academic, 2021], [O.admin, 2022], [O.education, 2023]] },
  { name: "Marvin Albers", photo: `${UP}2022/12/Marvin-Albers-731x1024-1-e1671180440592.png`, offices: [[O.hr, 2022, 2023], [O.adminInterim, 2021]] },
  { name: "Jan Kalkowski", photo: `${UP}2024/01/Jan_Kalkowski-e1706119457237.jpg`, offices: [[O.head, 2024], [O.vice, 2023], [O.education, 2022]] },
  { name: "Alexander Niederau", photo: `${UP}2022/12/ANiederau-1-1024x1024-1-e1671180781485.png`, offices: [[O.education, 2022, 2023]] },
  { name: "Janine Wanke", photo: `${UP}2022/09/Janine-Wanke-1-e1671135814708.png`, offices: [[O.treasurer, 2024], [O.academic, 2022, 2023]] },
  { name: "Svenja Vinke", photo: `${UP}2022/01/Svenja.jpg`, offices: [[O.biosecurity, 2022]] },
  { name: "Jillian Hofmann", photo: `${UP}2022/12/Jillian-Hoffmann-e1671197584513.png`, offices: [[O.admin, 2023]] },
  { name: "Marwan Kaufmann", photo: `${UP}2024/01/Marwan-Kaufmann-e1706122216110.jpg`, offices: [[O.outreach, 2023], [O.hr, 2024]] },
  { name: "Alexander Pattberg", photo: `${UP}2023/01/Alexander-Pattberg-e1672677933351.png`, offices: [[O.politics, 2023]] },
  { name: "Cedric Brinkmann", offices: [[O.it, 2023, 2024]] },
  { name: "Andrea Aquize", photo: `${UP}2022/12/Andrea-Aquize-1024x10242-1-e1671197219849.png`, offices: [[O.associations, 2023, 2024]] },
  { name: "Michael Burgis", photo: `${UP}2024/01/Michael-Burgis-e1706122519440.jpg`, offices: [[O.website, 2023, 2024]] },
  { name: "Christian Rauch", photo: `${UP}2024/01/Christian-Rauch-e1706122562793.jpg`, offices: [[O.legal, 2023, 2024]] },
  { name: "Carolina Elizondo Cantú", photo: `${UP}2024/01/Carolina_Elizondo-e1706119829915.jpg`, offices: [[O.vice, 2024, 2025]] },
  { name: "Charlotte Desczyk", photo: `${UP}2024/01/bild_von_mir_1-transformed-Charlotte-Desczyk-e1706121181504.png`, offices: [[O.academic, 2024]] },
  { name: "Michael Spädt", photo: `${UP}2024/01/Michael-Spaedt-e1706122307112.jpg`, offices: [[O.outreach, 2024]] },
  { name: "Louis Schanzmann", photo: `${UP}2024/01/Louis-Schanzmann-e1706121327529.jpg`, offices: [[O.head, 2025], [O.industry, 2024]] },
  { name: "Daniel Sabatelli", offices: [[O.biosecurity, 2024]] },
  { name: "Max Hoffmann-Becking", offices: [[O.sponsoring, 2024]] },
  { name: "Raoul Polder", offices: [[O.treasurer, 2025]] },
  { name: "Andrea Pönitzsch", offices: [[O.industry, 2025]] },
];
