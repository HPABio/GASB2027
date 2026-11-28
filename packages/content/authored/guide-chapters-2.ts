/**
 * SynBio guide — chapters 6–10 (EN + DE). Legal statements carry a "status as of" date and
 * must be reviewed when the EU Biotech Act or German NGT implementation moves.
 */
import type { GuideChapter } from "../src/types";

export const chapters6to10: GuideChapter[] = [
  {
    slug: "what-it-makes",
    order: 6,
    title: { en: "What it makes", de: "Was daraus entsteht" },
    summary: {
      en: "From medicines to materials: some synthetic biology products have been on the market for decades, others are pilots, many are still research. We label each one honestly.",
      de: "Von Arzneimitteln bis zu Materialien: Manche Produkte der Synthetischen Biologie sind seit Jahrzehnten auf dem Markt, andere sind Pilotprojekte, viele noch Forschung. Wir kennzeichnen jedes ehrlich.",
    },
    keyIdeas: {
      en: [
        "Medicine has the most mature products, from insulin (1982) to mRNA vaccines and CRISPR therapy.",
        "Precision fermentation makes specific molecules (proteins, fibres, chemicals) in engineered microbes.",
        "Several industrial plants exist, but some high-profile projects have been delayed. Promises are not products.",
        "Who benefits matters: people judge applications by their purpose, not by the technique.",
      ],
      de: [
        "Die Medizin hat die ausgereiftesten Produkte, von Insulin (1982) bis zu mRNA-Impfstoffen und CRISPR-Therapie.",
        "Präzisionsfermentation stellt bestimmte Moleküle (Proteine, Fasern, Chemikalien) in konstruierten Mikroben her.",
        "Es gibt mehrere Industrieanlagen, aber manche prominenten Projekte verzögern sich. Versprechen sind keine Produkte.",
        "Wer profitiert, zählt: Menschen beurteilen Anwendungen nach ihrem Zweck, nicht nach der Technik.",
      ],
    },
    body: {
      en: `## Read the badges

Every example below carries one of three labels:

- **Research**: shown in the lab or in early clinical tests.
- **Pilot**: demonstrated at larger scale or in a first plant, but not yet a routine product.
- **On the market**: sold or approved for use.

Company figures for capacity or environmental savings are marked as such. They have not been independently verified.

::interactive[applications]

## Why purpose matters

Surveys and public dialogues in the UK, Australia and Europe find the same pattern: people are cautiously optimistic about medical and environmental uses, more sceptical about food, and reject uses that serve only producers or are purely cosmetic. A useful question for any application is therefore not only *can it be done?* but *who benefits, and who carries the risks?*

## German examples

Germany has strong stories to tell: **BioNTech** in Mainz developed one of the first authorised mRNA vaccines, **AMSilk** near Munich makes spider-silk proteins by fermentation, and companies such as BRAIN Biotech, c-LEcta, Insempra and Formo work on enzymes, ingredients and animal-free foods. Public funding currently leans towards medical biotechnology, while industrial and environmental applications are supported mainly through bioeconomy programmes and SPRIND's challenges.`,
      de: `## Die Kennzeichnungen

Jedes Beispiel unten trägt eine von drei Kennzeichnungen:

- **Forschung**: im Labor oder in frühen klinischen Tests gezeigt.
- **Pilot**: in größerem Maßstab oder in einer ersten Anlage demonstriert, aber noch kein Routineprodukt.
- **Auf dem Markt**: verkauft oder zugelassen.

Firmenangaben zu Kapazität oder Umweltvorteilen sind als solche gekennzeichnet. Sie wurden nicht unabhängig überprüft.

::interactive[applications]

## Warum der Zweck zählt

Umfragen und Bürgerdialoge in Großbritannien, Australien und Europa zeigen dasselbe Muster: Menschen sind bei medizinischen und Umweltanwendungen vorsichtig optimistisch, bei Lebensmitteln skeptischer, und sie lehnen Anwendungen ab, die nur Herstellern nützen oder rein kosmetisch sind. Bei jeder Anwendung lohnt sich daher nicht nur die Frage *Geht das?*, sondern auch: *Wer profitiert, und wer trägt die Risiken?*

## Beispiele aus Deutschland

Deutschland hat starke Geschichten zu erzählen: **BioNTech** in Mainz entwickelte einen der ersten zugelassenen mRNA-Impfstoffe, **AMSilk** bei München stellt Spinnenseidenproteine per Fermentation her, und Firmen wie BRAIN Biotech, c-LEcta, Insempra und Formo arbeiten an Enzymen, Inhaltsstoffen und tierfreien Lebensmitteln. Die öffentliche Förderung konzentriert sich derzeit auf die medizinische Biotechnologie. Industrielle und Umweltanwendungen werden vor allem über Bioökonomie-Programme und die Challenges der SPRIND gefördert.`,
    },
    interactive: "applications",
    readingMinutes: 6,
    sources: [
      { label: "FDA approves soy leghemoglobin colour additive (2019)", url: "https://www.fda.gov/news-events/fda-brief/fda-brief-fda-approves-soy-leghemoglobin-color-additive" },
      { label: "Royal Society: GMO regulation policy briefing (public dialogue findings)", url: "https://royalsociety.org/-/media/policy/projects/gene-tech/genetically-modified-organisms-regulation-policy-briefing.pdf" },
      { label: "Sciencewise (2024) Engineering biology in food", url: "https://sciencewise.org.uk/wp-content/uploads/2024/04/Sciencewise-Engineering-biology-in-food.pdf" },
      { label: "CSIRO: public attitudes to synthetic biology", url: "https://research.csiro.au/synthetic-biology-fsp/public-attitudes/" },
      { label: "SPRIND Circular Biomanufacturing Challenge", url: "https://www.sprind.org/en/challenges/biomanufacturing/" },
    ],
  },
  {
    slug: "is-it-safe",
    order: 7,
    title: { en: "Is it safe?", de: "Ist das sicher?" },
    summary: {
      en: "Two different questions: how do we prevent accidents (biosafety), and how do we prevent deliberate misuse (biosecurity)? The answer is several independent layers of protection.",
      de: "Zwei verschiedene Fragen: Wie verhindern wir Unfälle (Biosicherheit), und wie verhindern wir gezielten Missbrauch (Biosecurity)? Die Antwort sind mehrere unabhängige Schutzschichten.",
    },
    keyIdeas: {
      en: [
        "Biosafety protects people and the environment from accidents; biosecurity protects against deliberate misuse.",
        "Most synthetic biology uses harmless lab organisms in the lowest risk group.",
        "Engineered organisms can be made dependent on lab-only nutrients or given kill switches.",
        "DNA-synthesis providers screen orders for dangerous sequences. In the EU this is still voluntary, but a law is under discussion.",
      ],
      de: [
        "Biosicherheit schützt Menschen und Umwelt vor Unfällen, Biosecurity vor gezieltem Missbrauch.",
        "Die meiste Synthetische Biologie arbeitet mit harmlosen Laborstämmen der niedrigsten Risikogruppe.",
        "Konstruierte Organismen lassen sich von Nährstoffen abhängig machen, die es nur im Labor gibt, oder mit Selbstzerstörungsschaltern ausstatten.",
        "DNA-Syntheseanbieter prüfen Bestellungen auf gefährliche Sequenzen. In der EU ist das noch freiwillig, ein Gesetz wird diskutiert.",
      ],
    },
    body: {
      en: `## Two kinds of risk

- **Biosafety** is about *accidents*: a lab worker gets infected, or an engineered organism escapes and spreads.
- **Biosecurity** is about *misuse*: someone deliberately uses the knowledge or materials to cause harm.

The two need different tools, so it helps to keep them apart.

## Safety comes in layers

No single measure is perfect. Safety comes from several independent layers. If one fails, the next still holds:

::interactive[safety-layers]

## Biological containment

Engineers can build safety into the organism itself:

- **Auxotrophy**: the organism cannot make a nutrient it needs, so it only survives where that nutrient is supplied.
- **Kill switches**: genetic circuits that make the cell die when a lab signal is missing or an environmental cue appears.
- **Genetic firewalls**: organisms with a rewritten genetic code, like the recoded *E. coli* Syn61 (2019), can be made dependent on synthetic building blocks. Their genes are also harder to pass on to wild relatives.

These measures reduce risk; they do not make it zero. That is why they come on top of, not instead of, lab rules and oversight.

## Screening the raw material

Most synthetic biology starts with ordered DNA. Members of the International Gene Synthesis Consortium check orders against databases of dangerous sequences and verify their customers. An estimated 80% of the global synthesis market is screened, mostly voluntarily. The EU's proposed Biotech Act (December 2025) would make screening mandatory and would require benchtop DNA printers sold in the EU to screen sequences themselves.

## When scientists say "stop"

In December 2024, a group of scientists warned in *Science* against creating "mirror bacteria", organisms built from mirror-image molecules that might evade immune systems. Many in the small research community agreed not to pursue it. It is an example of the field setting limits before a risk becomes real.`,
      de: `## Zwei Arten von Risiko

- **Biosicherheit (Biosafety)** betrifft *Unfälle*: Jemand im Labor infiziert sich, oder ein konstruierter Organismus entweicht und breitet sich aus.
- **Biosecurity** betrifft *Missbrauch*: Jemand nutzt Wissen oder Material absichtlich, um Schaden anzurichten.

Beides braucht unterschiedliche Werkzeuge, deshalb lohnt es sich, die Begriffe zu trennen.

## Sicherheit entsteht in Schichten

Keine einzelne Maßnahme ist perfekt. Sicherheit entsteht aus mehreren unabhängigen Schichten. Versagt eine, hält die nächste:

::interactive[safety-layers]

## Biologische Sicherheitsmaßnahmen

Sicherheit lässt sich in den Organismus selbst einbauen:

- **Auxotrophie**: Der Organismus kann einen nötigen Nährstoff nicht selbst herstellen und überlebt nur, wo dieser zugeführt wird.
- **Kill-Switches**: genetische Schaltkreise, die die Zelle absterben lassen, wenn ein Laborsignal fehlt oder ein Umweltreiz auftritt.
- **Genetische Firewalls**: Organismen mit umgeschriebenem genetischem Code, wie das umcodierte *E. coli* Syn61 (2019), lassen sich von synthetischen Bausteinen abhängig machen. Ihre Gene sind zudem schwerer an wilde Verwandte weiterzugeben.

Diese Maßnahmen senken das Risiko, sie machen es nicht null. Deshalb kommen sie zusätzlich zu Laborregeln und Aufsicht, nicht stattdessen.

## Kontrolle beim Rohstoff

Die meiste Synthetische Biologie beginnt mit bestellter DNA. Mitglieder des International Gene Synthesis Consortium prüfen Bestellungen gegen Datenbanken gefährlicher Sequenzen und überprüfen ihre Kundschaft. Schätzungsweise 80 % des weltweiten Synthesemarkts werden so kontrolliert, größtenteils freiwillig. Der vorgeschlagene EU Biotech Act (Dezember 2025) würde das Screening verpflichtend machen und verlangen, dass in der EU verkaufte DNA-Tischdrucker Sequenzen selbst prüfen.

## Wenn Forschende „Stopp“ sagen

Im Dezember 2024 warnte eine Gruppe von Wissenschaftler:innen in *Science* davor, „Spiegelbakterien“ zu erzeugen, also Organismen aus spiegelbildlichen Molekülen, die dem Immunsystem entgehen könnten. Viele in der kleinen Forschungsgemeinschaft vereinbarten, das nicht zu verfolgen. Ein Beispiel dafür, wie das Feld Grenzen zieht, bevor ein Risiko real wird.`,
    },
    interactive: "safety-layers",
    readingMinutes: 6,
    sources: [
      { label: "iGEM: Working safely (biosafety vs biosecurity)", url: "https://2020.igem.org/Safety/Working_Safely" },
      { label: "Fredens et al. (2019) Total synthesis of E. coli with a recoded genome. Nature 569", url: "https://doi.org/10.1038/s41586-019-1192-5" },
      { label: "RAND: DNA synthesis screening and the IGSC", url: "https://www.rand.org/pubs/periodicals/health-quarterly/issues/v12/n1/04.html" },
      { label: "Covington: biosecurity rules in the proposed EU Biotech Act (2026)", url: "https://www.globalpolicywatch.com/2026/09/the-proposed-eu-biotech-act-new-biosecurity-rules-for-artificial-intelligence-and-biotechnology-companies/" },
      { label: "Scientific American: Creating mirror life could be disastrous (2024)", url: "https://www.scientificamerican.com/article/creating-mirror-life-could-be-disastrous-scientists-warn/" },
    ],
  },
  {
    slug: "who-decides",
    order: 8,
    title: { en: "Who decides?", de: "Wer entscheidet?" },
    summary: {
      en: "In Germany, engineered organisms fall under the Genetic Engineering Act. EU rules for gene-edited plants have changed in 2026, and rules for microbes are under discussion. Status as of November 2026.",
      de: "In Deutschland fallen konstruierte Organismen unter das Gentechnikgesetz. Die EU-Regeln für genomeditierte Pflanzen haben sich 2026 geändert, Regeln für Mikroben werden diskutiert. Stand: November 2026.",
    },
    keyIdeas: {
      en: [
        "Lab work with GMOs needs a notification (S1), registration (S2) or permit (S3/S4) from the state (Land) authority.",
        "The ZKBS, a federal expert committee, advises on safety classification. It does not decide.",
        "The EU's new rules for gene-edited plants (Regulation 2026/1388) apply from 2028. Until then, gene-edited plants remain GMOs.",
        "For engineered microbes, nothing has changed yet. The EU Biotech Act is still a proposal.",
      ],
      de: [
        "Laborarbeit mit GVO braucht je nach Stufe eine Anzeige (S1), Anmeldung (S2) oder Genehmigung (S3/S4) der Landesbehörde.",
        "Die ZKBS, eine Expertenkommission des Bundes, berät zur Sicherheitseinstufung. Sie entscheidet nicht.",
        "Die neuen EU-Regeln für genomeditierte Pflanzen (Verordnung 2026/1388) gelten ab 2028. Bis dahin bleiben genomeditierte Pflanzen GVO.",
        "Für konstruierte Mikroben hat sich noch nichts geändert. Der EU Biotech Act ist erst ein Vorschlag.",
      ],
    },
    body: {
      en: `*Status as of November 2026. This chapter is reviewed whenever EU or German rules change.*

## Find your way through the rules

::interactive[regulation-flow]

## Work in the lab: the Genetic Engineering Act

Work with genetically modified organisms in labs and production plants falls under the **Gentechnikgesetz (GenTG)** and its safety ordinance (**GenTSV**). They implement the EU directive on contained use (2009/41/EC). Work is sorted into four **safety levels (S1–S4)**:

- **S1**: no risk by current science. A notification (*Anzeige*) is enough; work can start immediately.
- **S2**: low risk. A registration (*Anmeldung*); work can start after 45 days.
- **S3**: moderate risk. A permit (*Genehmigung*), with a 90-day processing period.
- **S4**: high risk. A permit (*Genehmigung*), with a 90-day processing period.

The procedures are run by the authorities of the federal states (*Länder*). The **Central Committee on Biological Safety (ZKBS)**, with 20 members and 20 deputies and an office at the federal agency BVL, advises on how to classify organisms and work. Project leaders and biosafety officers must complete a recognised two-day course and refresh it at least every five years.

> **Three scales, often confused:** Safety levels S1–S4 classify the *work* (GenTG). Risk groups 1–4 classify the *organism* by how infectious it is (Biological Agents Ordinance). Protection levels 1–4 classify *activities* for worker protection. *E. coli* K-12 is in risk group 1, Ebola virus in risk group 4.

## Release and market: plants and the new EU rules

Releasing GMOs into the environment or selling them needs EU-level authorisation. In 2018 the EU Court of Justice ruled that genome-edited organisms are GMOs. In response, the EU adopted rules for **new genomic techniques (NGT)** in plants:

- **Regulation (EU) 2026/1388** was published on 26 June 2026 and entered into force on 16 July 2026. It **applies from July 2028**.
- **Category 1** plants, with edits that could also arise by conventional breeding, will be treated like conventional plants. Herbicide-tolerant plants are excluded.
- **Category 2** plants stay under GMO rules.
- All NGT seeds must be labelled, food from category-1 plants does not. NGT plants are not allowed in organic farming.
- Germany abstained in the Council vote in April 2026. How Germany will implement the rules is still open.

## Microbes and biosecurity: still under discussion

The NGT rules cover plants only. For engineered **microbes**, the most common tools of synthetic biology, nothing has changed yet. In December 2025 the European Commission proposed a **Biotech Act** that would, among other things, create rules for placing engineered micro-organisms on the market and make DNA-synthesis screening mandatory. Parliament and Council are still negotiating.

## Hard limits

Some things are simply forbidden: biological weapons are banned under the War Weapons Control Act, and exports of dangerous pathogens and genetic elements need a licence under the EU Dual-Use Regulation (2021/821).`,
      de: `*Stand: November 2026. Dieses Kapitel wird überprüft, sobald sich EU- oder deutsche Regeln ändern.*

## Der Weg durch die Regeln

::interactive[regulation-flow]

## Arbeit im Labor: das Gentechnikgesetz

Arbeiten mit gentechnisch veränderten Organismen in Laboren und Produktionsanlagen fallen unter das **Gentechnikgesetz (GenTG)** und die **Gentechnik-Sicherheitsverordnung (GenTSV)**. Sie setzen die EU-Richtlinie über die Anwendung in geschlossenen Systemen (2009/41/EG) um. Arbeiten werden in vier **Sicherheitsstufen (S1–S4)** eingeteilt:

- **S1**: kein Risiko nach Stand der Wissenschaft. Eine Anzeige genügt; die Arbeit darf sofort beginnen.
- **S2**: geringes Risiko. Eine Anmeldung; Beginn nach 45 Tagen.
- **S3**: mäßiges Risiko. Eine Genehmigung, mit einer Bearbeitungsfrist von 90 Tagen.
- **S4**: hohes Risiko. Eine Genehmigung, mit einer Bearbeitungsfrist von 90 Tagen.

Die Verfahren führen die Behörden der Länder. Die **Zentrale Kommission für die Biologische Sicherheit (ZKBS)** mit 20 Mitgliedern und 20 Stellvertretungen und einer Geschäftsstelle beim BVL berät, wie Organismen und Arbeiten einzustufen sind. Projektleitungen und Beauftragte für die Biologische Sicherheit müssen einen anerkannten zweitägigen Kurs absolvieren und ihn mindestens alle fünf Jahre auffrischen.

> **Drei Skalen, oft verwechselt:** Sicherheitsstufen S1–S4 bewerten die *Arbeit* (GenTG). Risikogruppen 1–4 bewerten den *Organismus* nach seiner Infektiosität (Biostoffverordnung). Schutzstufen 1–4 bewerten *Tätigkeiten* für den Arbeitsschutz. *E. coli* K-12 gehört zur Risikogruppe 1, das Ebolavirus zur Risikogruppe 4.

## Freisetzung und Markt: Pflanzen und die neuen EU-Regeln

Wer GVO in die Umwelt freisetzen oder verkaufen will, braucht eine Zulassung auf EU-Ebene. 2018 entschied der Europäische Gerichtshof, dass genomeditierte Organismen GVO sind. Als Antwort beschloss die EU Regeln für **neue genomische Techniken (NGT)** bei Pflanzen:

- Die **Verordnung (EU) 2026/1388** wurde am 26. Juni 2026 veröffentlicht und trat am 16. Juli 2026 in Kraft. Sie **gilt ab Juli 2028**.
- Pflanzen der **Kategorie 1**, deren Veränderungen auch durch klassische Züchtung entstehen könnten, werden wie konventionelle Pflanzen behandelt. Herbizidtolerante Pflanzen sind ausgenommen.
- Pflanzen der **Kategorie 2** bleiben unter dem Gentechnikrecht.
- Alles NGT-Saatgut muss gekennzeichnet werden, Lebensmittel aus Kategorie-1-Pflanzen nicht. Im Ökolandbau sind NGT-Pflanzen nicht erlaubt.
- Deutschland enthielt sich bei der Abstimmung im Rat im April 2026. Wie Deutschland die Regeln umsetzt, ist noch offen.

## Mikroben und Biosecurity: noch in der Diskussion

Die NGT-Regeln gelten nur für Pflanzen. Für konstruierte **Mikroben**, die häufigsten Werkzeuge der Synthetischen Biologie, hat sich noch nichts geändert. Im Dezember 2025 schlug die Europäische Kommission einen **Biotech Act** vor, der unter anderem Regeln für das Inverkehrbringen konstruierter Mikroorganismen schaffen und DNA-Synthese-Screening verpflichtend machen würde. Parlament und Rat verhandeln noch.

## Harte Grenzen

Manches ist schlicht verboten: Biologische Waffen sind nach dem Kriegswaffenkontrollgesetz untersagt, und die Ausfuhr gefährlicher Erreger und genetischer Elemente braucht nach der EU-Dual-Use-Verordnung (2021/821) eine Genehmigung.`,
    },
    interactive: "regulation-flow",
    readingMinutes: 8,
    sources: [
      { label: "§ 7 GenTG – Sicherheitsstufen", url: "https://www.gesetze-im-internet.de/gentg/__7.html" },
      { label: "ZKBS – Zentrale Kommission für die Biologische Sicherheit", url: "https://zkbs-online.de/" },
      { label: "Regulation (EU) 2026/1388 on plants obtained by new genomic techniques", url: "https://eur-lex.europa.eu/eli/reg/2026/1388/oj/eng" },
      { label: "European Commission: New genomic techniques", url: "https://food.ec.europa.eu/plants/new-genomic-techniques_en" },
      { label: "BVL: New genomic techniques – legislative initiatives", url: "https://www.bvl.bund.de/EN/Tasks/GeneticEngineering/1_Tasks/08_New_Genomic_Techniques/02_LegislativeInitiatives_to_Regulate_NGT_Organisms/regulations_NGT_node.html" },
      { label: "EU Law Tracker: European Biotech Act", url: "https://law-tracker.europa.eu/procedure/2025_406?lang=en" },
      { label: "§ 18 KrWaffKontrG – ban on biological weapons", url: "https://www.gesetze-im-internet.de/krwaffkontrg/__18.html" },
    ],
  },
  {
    slug: "values-and-myths",
    order: 9,
    title: { en: "Values, myths and public views", de: "Werte, Mythen, Meinungen" },
    summary: {
      en: "Is it “playing God”? Who benefits? Most people know little about synthetic biology but want to know more. Here are the questions people ask, and some myths to check.",
      de: "Ist das „Gott spielen“? Wer profitiert? Die meisten Menschen wissen wenig über Synthetische Biologie, wollen aber mehr wissen. Hier sind die Fragen, die Menschen stellen, und einige Mythen zum Überprüfen.",
    },
    keyIdeas: {
      en: [
        "In 2010, 83% of Europeans had never heard of synthetic biology. Interest is high, knowledge is low.",
        "In public dialogues, people ask about purpose, motives and side effects, and how scientists can be sure.",
        "Support depends on the purpose: medicine and environment are viewed more positively than food or cosmetics.",
        "Good communication shows uncertainty and limits instead of trying to persuade.",
      ],
      de: [
        "2010 hatten 83 % der Europäer:innen noch nie von Synthetischer Biologie gehört. Das Interesse ist groß, das Wissen gering.",
        "In Bürgerdialogen fragen Menschen nach Zweck, Motiven und Nebenwirkungen und danach, woher die Forschung ihre Gewissheit nimmt.",
        "Zustimmung hängt vom Zweck ab: Medizin und Umwelt werden positiver gesehen als Lebensmittel oder Kosmetik.",
        "Gute Kommunikation zeigt Unsicherheiten und Grenzen, statt überreden zu wollen.",
      ],
    },
    body: {
      en: `## What people want to know

When the UK ran a public dialogue on synthetic biology in 2009–2010, participants kept coming back to a small set of questions. The first was *"What is the purpose?"*, the last *"How do you know you are right?"*. In between, people asked about motives, about who gains, and about side effects. These are good questions for any new technology, and this guide tries to answer them chapter by chapter.

Surveys show that most people start with little knowledge but real curiosity: in the UK in 2024, 61% had never heard of engineering biology, but 76% wanted more information.

## "Playing God"?

Some people feel that redesigning life crosses a line. Others point out that humans have bred plants and animals for thousands of years, and that medicine routinely intervenes in nature. German institutions have discussed these questions in detail. The national academies Leopoldina and acatech and the DFG published a first joint statement on synthetic biology in 2009, and the German Ethics Council has published opinions on related topics, such as germline interventions (2019). GASB's view: these are legitimate questions that deserve open discussion, not dismissal.

## Myth or fact?

::interactive[myths]

## How we try to communicate

This guide follows rules drawn from research on public engagement: start with what the field does before naming it, flag where analogies break, label how mature an application really is, date every legal statement, and avoid words like "revolutionise". If you think we got something wrong, tell us.`,
      de: `## Was Menschen wissen wollen

Als Großbritannien 2009–2010 einen Bürgerdialog zur Synthetischen Biologie durchführte, kamen die Teilnehmenden immer wieder auf eine kleine Zahl von Fragen zurück. Die erste lautete *„Wozu dient das?“*, die letzte *„Woher wisst ihr, dass ihr recht habt?“*. Dazwischen ging es um Motive, darum, wer profitiert, und um Nebenwirkungen. Das sind gute Fragen für jede neue Technologie, und dieser Leitfaden versucht, sie Kapitel für Kapitel zu beantworten.

Umfragen zeigen: Die meisten Menschen starten mit wenig Wissen, aber echter Neugier. In Großbritannien hatten 2024 61 % noch nie von Engineering Biology gehört, aber 76 % wollten mehr darüber wissen.

## „Gott spielen“?

Manche empfinden die Umgestaltung von Leben als Grenzüberschreitung. Andere weisen darauf hin, dass Menschen seit Jahrtausenden Pflanzen und Tiere züchten und die Medizin ständig in die Natur eingreift. Deutsche Institutionen haben diese Fragen ausführlich diskutiert. Die Akademien Leopoldina und acatech sowie die DFG veröffentlichten 2009 eine erste gemeinsame Stellungnahme zur Synthetischen Biologie, und der Deutsche Ethikrat hat Stellungnahmen zu verwandten Themen veröffentlicht, etwa zu Keimbahneingriffen (2019). Die Haltung der GASB: Das sind berechtigte Fragen, die eine offene Diskussion verdienen, keine Abwehr.

## Mythos oder Fakt?

::interactive[myths]

## Wie wir kommunizieren wollen

Dieser Leitfaden folgt Regeln aus der Forschung zu Wissenschaftskommunikation: erst zeigen, was das Feld tut, bevor man es benennt; markieren, wo Vergleiche hinken; kennzeichnen, wie ausgereift eine Anwendung wirklich ist; jede rechtliche Aussage datieren; Wörter wie „revolutionieren“ vermeiden. Wenn du findest, dass wir etwas falsch darstellen, sag es uns.`,
    },
    interactive: "myths",
    readingMinutes: 6,
    sources: [
      { label: "Marris, C. (2015) The construction of imaginaries of the public as a threat to synthetic biology. Science as Culture 24", url: "https://www.tandfonline.com/doi/full/10.1080/09505431.2014.986320" },
      { label: "Eurobarometer 73.1: Biotechnology (2010)", url: "https://gmo.kormany.hu/download/0/65/40000/eurobarometer%20biotechnology%202010.pdf" },
      { label: "BIA: Insights from DSIT's public survey on engineering biology (2024)", url: "https://www.bioindustry.org/resource/fostering-public-confidence-in-engineering-biology-insights-from-dsit-s-survey.html" },
      { label: "Nuffield Council on Bioethics: Emerging biotechnologies (2012)", url: "https://www.nuffieldbioethics.org/publications/emerging-biotechnologies" },
      { label: "Deutscher Ethikrat: Eingriffe in die menschliche Keimbahn (2019)", url: "https://www.ethikrat.org/presse/mitteilungen/ethikrat-keimbahneingriffe-derzeit-zu-risikoreich-aber-ethisch-nicht-grundsaetzlich-auszuschliessen/" },
    ],
  },
  {
    slug: "past-and-future",
    order: 10,
    title: { en: "Past, future and you", de: "Woher, wohin – und du?" },
    summary: {
      en: "From the double helix to AI-designed proteins in seventy years. Where the field is heading, and how you can get involved, whether you are at school, studying or already working.",
      de: "Von der Doppelhelix zu KI-entworfenen Proteinen in siebzig Jahren. Wohin sich das Feld entwickelt und wie du mitmachen kannst, ob in der Schule, im Studium oder im Beruf.",
    },
    keyIdeas: {
      en: [
        "The field grew out of molecular biology (1950s–1990s), took its engineering form around 2000, and is now being reshaped by automation and AI.",
        "Germany has strong hubs, among them Marburg, Darmstadt, Munich, Heidelberg and Jülich, and an outstanding iGEM record.",
        "Careers span research, industry, biosafety, policy and communication.",
        "The easiest way in: an iGEM team, a lab internship, or getting active in GASB.",
      ],
      de: [
        "Das Feld wuchs aus der Molekularbiologie (1950er–1990er), bekam um 2000 seine Ingenieursform und wird heute durch Automatisierung und KI neu geprägt.",
        "Deutschland hat starke Zentren, darunter Marburg, Darmstadt, München, Heidelberg und Jülich, und eine herausragende iGEM-Bilanz.",
        "Karrieren reichen von Forschung und Industrie über Biosicherheit bis zu Politik und Kommunikation.",
        "Der einfachste Einstieg: ein iGEM-Team, ein Laborpraktikum oder aktiv werden bei der GASB.",
      ],
    },
    body: {
      en: `## Seventy years in one timeline

::interactive[timeline]

## Three eras

- **Reading and cutting (1953–1999):** the double helix, gene regulation, recombinant DNA, sequencing and PCR made genes something you could study and move.
- **Engineering (2000–2019):** the first genetic circuits, standard parts, iGEM, synthetic genomes and CRISPR turned molecular biology into a design discipline.
- **Automation and AI (2020–today):** biofoundries, protein design and genome language models speed up every step of the DBTL cycle. In September 2026 Germany's ZKBS named AI-based methods as the main driver of synthetic biology in its fourth monitoring report.

## Synthetic biology in Germany

Germany's community is spread across the country. You can explore it in our [SynBio Atlas](/atlas/). Among the larger hubs are **SYNMIKRO** in Marburg, founded in 2010 and now home to more than 250 scientists from 27 nations, and the **Centre for Synthetic Biology** at TU Darmstadt, opened in 2020. Marburg's iGEM team has won the competition's Grand Prize three times (2018, 2021 and 2024), more often than any other university.

## Where do you fit?

- **At school:** look for iGEM high-school teams, student labs (*Schülerlabore*) and science competitions such as Jugend forscht.
- **Bachelor's or Master's:** join an iGEM team. It is the classic entry into the field. Our [Master Atlas](/atlas/masters/) shows where you can specialise.
- **PhD and beyond:** synthetic biology needs biologists, but also engineers, computer scientists, chemists and physicists.
- **Beyond the lab:** biosafety officers, patent attorneys, policy advisers, science journalists and founders all shape the field.

And wherever you are: [GASB](/membership/) is run by people like you. Membership starts at 12 euros a year.`,
      de: `## Siebzig Jahre auf einem Zeitstrahl

::interactive[timeline]

## Drei Epochen

- **Lesen und Schneiden (1953–1999):** Doppelhelix, Genregulation, rekombinante DNA, Sequenzierung und PCR machten Gene zu etwas, das man untersuchen und übertragen kann.
- **Konstruieren (2000–2019):** erste genetische Schaltkreise, Standardbausteine, iGEM, synthetische Genome und CRISPR machten die Molekularbiologie zur Entwurfsdisziplin.
- **Automatisierung und KI (seit 2020):** Biofoundries, Proteindesign und Genom-Sprachmodelle beschleunigen jeden Schritt des DBTL-Kreislaufs. Im September 2026 benannte die deutsche ZKBS in ihrem vierten Monitoringbericht KI-gestützte Methoden als wichtigsten Treiber der Synthetischen Biologie.

## Synthetische Biologie in Deutschland

Die Community ist über ganz Deutschland verteilt. Im [SynBio-Atlas](/atlas/) kannst du sie erkunden. Zu den größeren Zentren gehören **SYNMIKRO** in Marburg, gegründet 2010 und heute Arbeitsort von mehr als 250 Wissenschaftler:innen aus 27 Nationen, und das **Centre for Synthetic Biology** der TU Darmstadt, eröffnet 2020. Das Marburger iGEM-Team hat den Grand Prize des Wettbewerbs dreimal gewonnen (2018, 2021 und 2024), öfter als jede andere Universität.

## Wo passt du hin?

- **In der Schule:** Halte Ausschau nach iGEM-Schulteams, Schülerlaboren und Wettbewerben wie Jugend forscht.
- **Im Bachelor oder Master:** Mach bei einem iGEM-Team mit, das ist der klassische Einstieg ins Feld. Unser [Master-Atlas](/atlas/masters/) zeigt, wo du dich spezialisieren kannst.
- **Promotion und danach:** Die Synthetische Biologie braucht Biolog:innen, aber auch Ingenieur:innen, Informatiker:innen, Chemiker:innen und Physiker:innen.
- **Jenseits des Labors:** Beauftragte für Biologische Sicherheit, Patentanwält:innen, Politikberatung, Wissenschaftsjournalismus und Gründer:innen prägen das Feld mit.

Und egal, wo du stehst: Die [GASB](/membership/) wird von Menschen wie dir getragen. Die Mitgliedschaft beginnt bei 12 Euro im Jahr.`,
    },
    interactive: "timeline",
    readingMinutes: 6,
    sources: [
      { label: "ZKBS: 4th monitoring report on synthetic biology (2026)", url: "https://zkbs-online.de/service/fachmeldungen/2026/4-monitoringbericht-zur-synthetischen-biologie" },
      { label: "Hessen: LOEWE final report SYNMIKRO", url: "https://wissenschaft.hessen.de/sites/wissenschaft.hessen.de/files/2025-02/250127_loewe_abschlussbericht_synmikro_online.pdf" },
      { label: "University of Marburg: iGEM team completes the triple (2024)", url: "https://www.uni-marburg.de/en/prfolder-en/news/marburg-igem-team-wins-again-and-completes-the-triple" },
      { label: "iGEM competition results", url: "https://competition.igem.org/results/all" },
      { label: "Cameron, Bashor & Collins (2014) A brief history of synthetic biology", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4049910" },
    ],
  },
];
