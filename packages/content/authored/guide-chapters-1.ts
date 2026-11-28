/**
 * SynBio guide — chapters 1–5 (EN + DE). Original GASB text, based on the research brief in
 * docs/reports/SynBio public explainer guides.md. Sources are listed per chapter.
 */
import type { GuideChapter } from "../src/types";

export const chapters1to5: GuideChapter[] = [
  {
    slug: "what-is-synthetic-biology",
    order: 1,
    title: { en: "What is synthetic biology?", de: "Was ist Synthetische Biologie?" },
    summary: {
      en: "Synthetic biology treats living cells as something you can design. It borrows the habits of engineering (plans, standard parts, testing) and applies them to DNA.",
      de: "Die Synthetische Biologie behandelt lebende Zellen als etwas, das man gestalten kann. Sie übernimmt die Arbeitsweise der Ingenieurwissenschaften (Pläne, Standardbausteine, Tests) und wendet sie auf DNA an.",
    },
    keyIdeas: {
      en: [
        "Synthetic biology designs and builds new biological functions by applying engineering principles to living systems.",
        "“Engineering biology” means almost the same thing and stresses scale-up into real products.",
        "There is no single official definition. The EU, the UN biodiversity convention and research consortia each stress different aspects.",
        "Most products of synthetic biology are genetically modified organisms (GMOs) in the legal sense. The field is broader than classic genetic engineering, though.",
      ],
      de: [
        "Synthetische Biologie entwirft und baut neue biologische Funktionen, indem sie ingenieurwissenschaftliche Prinzipien auf lebende Systeme anwendet.",
        "„Engineering Biology“ meint fast dasselbe und betont die Überführung in echte Produkte.",
        "Eine einzige offizielle Definition gibt es nicht. EU, UN-Biodiversitätskonvention und Forschungskonsortien betonen jeweils andere Aspekte.",
        "Die meisten Produkte der Synthetischen Biologie sind rechtlich gentechnisch veränderte Organismen (GVO). Das Feld ist aber breiter als die klassische Gentechnik.",
      ],
    },
    body: {
      en: `## Start with what it does

A yeast that brews a malaria drug. Bacteria that glow when they detect arsenic in drinking water. Spider silk made in a fermenter instead of by spiders. Each of these was **designed**: someone decided what the cell should do, wrote the DNA instructions for it, and tested whether it worked.

That is the core idea of synthetic biology: **designing and building new biological parts, circuits or whole organisms by applying engineering principles to living systems.** The field's own shorthand is that it wants to make biology *easier to engineer*.

## Why two names?

You will also read **engineering biology**. The two terms overlap almost completely. "Engineering biology" is popular in the UK and the US because it stresses the systematic workflow and the path to products. "Synthetic biology" stresses building something new. On this site we use both.

## Different lenses, one field

There is no internationally agreed definition. Instead, institutions look at the field through different lenses:

- **The EU's scientific committees (2014)** describe it as applying science, technology and engineering to speed up the design, manufacture or modification of genetic material in living organisms.
- **The UN Convention on Biological Diversity (2015)** calls it a further development of modern biotechnology and adds understanding and *redesign* of whole biological systems.
- **Research consortia such as EBRC** in the US put it most simply: make biology easier to engineer.
- **The UK's 2023 national vision** stresses design, scale-up and commercialisation.

::interactive[definitions]

## Is it the same as genetic engineering?

Not quite. Classic genetic engineering usually moves one or a few genes from one organism to another, like the human insulin gene into bacteria in the late 1970s. Synthetic biology adds an engineering layer on top: standardised parts, whole metabolic pathways or even genomes written from scratch, and many rounds of design and testing.

In law, the difference often disappears: an engineered microbe is a **genetically modified organism (GMO)** under the German Genetic Engineering Act, whatever you call the method. Chapter 8 explains what that means in practice.

## What it is not

Synthetic biology is not about creating life from nothing. Even the most famous "synthetic cell" ran on a chemically copied genome of an existing bacterium, inside a natural cell. Chapter 9 takes a closer look at that and other myths.`,
      de: `## Erst einmal: Was macht sie?

Eine Hefe, die einen Wirkstoff gegen Malaria herstellt. Bakterien, die leuchten, wenn sie Arsen im Trinkwasser finden. Spinnenseide aus dem Fermenter statt von Spinnen. All das wurde **entworfen**: Jemand hat festgelegt, was die Zelle tun soll, die DNA-Anweisungen dafür geschrieben und getestet, ob es funktioniert.

Das ist die Kernidee der Synthetischen Biologie: **neue biologische Bausteine, Schaltkreise oder ganze Organismen entwerfen und bauen, indem man ingenieurwissenschaftliche Prinzipien auf lebende Systeme anwendet.** Kurz gesagt: Biologie soll *leichter zu konstruieren* werden.

## Warum zwei Namen?

Häufig liest man auch **Engineering Biology**. Beide Begriffe überschneiden sich fast vollständig. „Engineering Biology“ ist in Großbritannien und den USA beliebt, weil es den systematischen Arbeitsablauf und den Weg zum Produkt betont. „Synthetische Biologie“ betont das Bauen von Neuem. Auf dieser Website verwenden wir beide.

## Verschiedene Blickwinkel, ein Feld

Eine international verbindliche Definition gibt es nicht. Institutionen betrachten das Feld aus unterschiedlichen Blickwinkeln:

- **Die wissenschaftlichen Ausschüsse der EU (2014)** beschreiben sie als Anwendung von Wissenschaft, Technik und Ingenieurwesen, um Entwurf, Herstellung oder Veränderung von Erbmaterial in lebenden Organismen zu beschleunigen.
- **Die UN-Biodiversitätskonvention (2015)** nennt sie eine Weiterentwicklung der modernen Biotechnologie und ergänzt das Verstehen und *Umgestalten* ganzer biologischer Systeme.
- **Forschungsverbünde wie EBRC** in den USA sagen es am einfachsten: Biologie leichter konstruierbar machen.
- **Die britische Strategie von 2023** betont Entwurf, Skalierung und Vermarktung.

::interactive[definitions]

## Ist das dasselbe wie Gentechnik?

Nicht ganz. Klassische Gentechnik überträgt meist ein oder wenige Gene von einem Organismus in einen anderen, etwa das menschliche Insulin-Gen Ende der 1970er-Jahre in Bakterien. Die Synthetische Biologie setzt eine Ingenieursebene darauf: standardisierte Bausteine, ganze Stoffwechselwege oder sogar Genome, die neu geschrieben werden, und viele Runden aus Entwurf und Test.

Rechtlich verschwindet der Unterschied oft: Eine veränderte Mikrobe ist nach dem Gentechnikgesetz ein **gentechnisch veränderter Organismus (GVO)**, egal wie man die Methode nennt. Was das praktisch bedeutet, erklärt Kapitel 8.

## Was sie nicht ist

Synthetische Biologie erschafft kein Leben aus dem Nichts. Selbst die berühmteste „synthetische Zelle“ lief mit einer chemisch kopierten Version des Genoms eines existierenden Bakteriums, in einer natürlichen Zelle. Kapitel 9 nimmt diesen und andere Mythen genauer unter die Lupe.`,
    },
    interactive: "definitions",
    readingMinutes: 5,
    sources: [
      { label: "Endy, D. (2005) Foundations for engineering biology. Nature 438, 449–453", url: "https://www.nature.com/articles/nature04342" },
      { label: "EBRC – Engineering Biology Research Consortium", url: "https://ebrc.org/" },
      { label: "SCENIHR/SCHER/SCCS (2014) Opinion on synthetic biology I: definition", url: "https://ec.europa.eu/health/scientific_committees/emerging/docs/scenihr_o_044.pdf" },
      { label: "Convention on Biological Diversity – Synthetic biology", url: "https://www.cbd.int/synbio" },
      { label: "UK National Vision for Engineering Biology (2023)", url: "https://www.gov.uk/government/publications/national-vision-for-engineering-biology" },
    ],
  },
  {
    slug: "the-code-of-life",
    order: 2,
    title: { en: "The code of life", de: "Der Code des Lebens" },
    summary: {
      en: "Every cell runs on instructions written in DNA. To engineer a cell, you need to know how it reads those instructions and which parts of a gene control the result.",
      de: "Jede Zelle arbeitet nach Anweisungen, die in DNA geschrieben sind. Wer eine Zelle konstruieren will, muss wissen, wie sie diese Anweisungen liest und welche Teile eines Gens das Ergebnis steuern.",
    },
    keyIdeas: {
      en: [
        "DNA stores instructions in four letters: A, T, G and C.",
        "Cells copy a gene into RNA (transcription) and read the RNA to build a protein (translation).",
        "A working gene has parts: a promoter (on-switch), a ribosome binding site (volume knob), a coding sequence (the recipe) and a terminator (stop sign).",
        "Changing the parts changes how much protein a cell makes, and that is where engineering starts.",
      ],
      de: [
        "DNA speichert Anweisungen in vier Buchstaben: A, T, G und C.",
        "Zellen kopieren ein Gen in RNA (Transkription) und lesen die RNA, um ein Protein zu bauen (Translation).",
        "Ein funktionierendes Gen besteht aus Teilen: Promotor (Einschalter), Ribosomenbindestelle (Lautstärkeregler), codierende Sequenz (das Rezept) und Terminator (Stoppschild).",
        "Wer die Teile verändert, verändert, wie viel Protein eine Zelle herstellt. Genau dort beginnt das Konstruieren.",
      ],
    },
    body: {
      en: `## Four letters, endless instructions

**DNA** is a long molecule that stores information as a sequence of four chemical letters: A, T, G and C. A bacterium like *E. coli* carries about 4.6 million of them; a human cell about 6 billion. A **gene** is a stretch of DNA that encodes a product, usually a protein.

## From DNA to protein

Cells use their DNA in two steps. This flow of information is often called the *central dogma* of molecular biology:

1. **Transcription:** an enzyme copies a gene into a short-lived working copy made of **RNA**.
2. **Translation:** ribosomes read the RNA three letters at a time. Each three-letter word (a **codon**) stands for one amino acid, and the chain of amino acids folds into a **protein**.

Proteins do most of the work in a cell: they digest food, build structures, sense signals and make new molecules.

> **Where the analogy breaks:** DNA is often called "code". But unlike computer code, the same DNA can behave differently depending on temperature, nutrients or the cell it is in. Many functions also come from RNA itself, not only from proteins.

## The parts of a gene

For an engineer, a gene is not one block but a small assembly of parts with different jobs:

- **Promoter**: the on-switch. It decides when, and how often, the gene is copied into RNA.
- **Ribosome binding site (RBS)**: a volume knob for translation. It tunes how efficiently the RNA is turned into protein.
- **Coding sequence (CDS)**: the actual recipe for the protein.
- **Terminator**: the stop sign that ends transcription.

Swap a weak promoter for a strong one and the cell makes more protein. Put the parts in the wrong order and nothing happens. Try it:

::interactive[parts-builder]

## Why this matters

Synthetic biologists keep collections of well-characterised promoters, RBSs and terminators so that they can mix and match them, much as electronic engineers choose resistors of known values. How well that works in practice is the topic of the next chapter.`,
      de: `## Vier Buchstaben, unzählige Anweisungen

**DNA** ist ein langes Molekül, das Information als Abfolge von vier chemischen Buchstaben speichert: A, T, G und C. Ein Bakterium wie *E. coli* trägt etwa 4,6 Millionen davon, eine menschliche Zelle rund 6 Milliarden. Ein **Gen** ist ein DNA-Abschnitt, der ein Produkt codiert, meist ein Protein.

## Von der DNA zum Protein

Zellen nutzen ihre DNA in zwei Schritten. Dieser Informationsfluss heißt auch *zentrales Dogma* der Molekularbiologie:

1. **Transkription:** Ein Enzym kopiert ein Gen in eine kurzlebige Arbeitskopie aus **RNA**.
2. **Translation:** Ribosomen lesen die RNA in Dreierschritten. Jedes Dreierwort (ein **Codon**) steht für eine Aminosäure, und die Kette aus Aminosäuren faltet sich zu einem **Protein**.

Proteine erledigen den Großteil der Arbeit in einer Zelle: Sie verdauen Nahrung, bauen Strukturen, erkennen Signale und stellen neue Moleküle her.

> **Wo der Vergleich hinkt:** DNA wird oft „Code“ genannt. Anders als Computercode verhält sich dieselbe DNA aber je nach Temperatur, Nährstoffen oder Zelle unterschiedlich. Viele Funktionen kommen außerdem direkt von RNA, nicht nur von Proteinen.

## Die Teile eines Gens

Für Ingenieur:innen ist ein Gen kein einzelner Block, sondern eine kleine Baugruppe aus Teilen mit verschiedenen Aufgaben:

- **Promotor**: der Einschalter. Er entscheidet, wann und wie oft das Gen in RNA kopiert wird.
- **Ribosomenbindestelle (RBS)**: ein Lautstärkeregler für die Translation. Sie bestimmt, wie effizient aus der RNA Protein wird.
- **Codierende Sequenz (CDS)**: das eigentliche Rezept für das Protein.
- **Terminator**: das Stoppschild, das die Transkription beendet.

Wer einen schwachen Promotor gegen einen starken tauscht, bekommt mehr Protein. Wer die Teile in die falsche Reihenfolge bringt, bekommt gar nichts. Probier es aus:

::interactive[parts-builder]

## Warum das wichtig ist

Synthetische Biolog:innen pflegen Sammlungen gut charakterisierter Promotoren, RBS und Terminatoren, um sie kombinieren zu können, ähnlich wie Elektroniker:innen Widerstände mit bekannten Werten auswählen. Wie gut das in der Praxis funktioniert, zeigt das nächste Kapitel.`,
    },
    interactive: "parts-builder",
    readingMinutes: 6,
    sources: [
      { label: "Crick, F. (1970) Central dogma of molecular biology. Nature 227, 561–563", url: "https://doi.org/10.1038/227561a0" },
      { label: "iGEM Registry of Standard Biological Parts", url: "https://parts.igem.org/" },
      { label: "Cameron, Bashor & Collins (2014) A brief history of synthetic biology. Nat Rev Microbiol 12, 381–390", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4049910" },
    ],
  },
  {
    slug: "engineering-meets-biology",
    order: 3,
    title: { en: "Engineering meets biology", de: "Ingenieursdenken trifft Biologie" },
    summary: {
      en: "Engineers do not get things right the first time. They design, build, test and learn in loops. Synthetic biology runs the same loop with living cells, increasingly with robots and AI.",
      de: "Ingenieur:innen treffen selten beim ersten Versuch. Sie entwerfen, bauen, testen und lernen in Schleifen. Die Synthetische Biologie fährt dieselbe Schleife mit lebenden Zellen, zunehmend mit Robotern und KI.",
    },
    keyIdeas: {
      en: [
        "The Design–Build–Test–Learn (DBTL) cycle is the field's basic workflow.",
        "Abstraction (parts → devices → systems) lets people work on one level without mastering all the others.",
        "Biofoundries automate the cycle so that thousands of designs can be built and tested in parallel.",
        "Engineering analogies help, but cells grow, mutate and adapt. Every metaphor has limits.",
      ],
      de: [
        "Der Kreislauf Entwerfen–Bauen–Testen–Lernen (DBTL) ist der grundlegende Arbeitsablauf des Feldes.",
        "Abstraktion (Bausteine → Geräte → Systeme) erlaubt es, auf einer Ebene zu arbeiten, ohne alle anderen zu beherrschen.",
        "Biofoundries automatisieren den Kreislauf, sodass Tausende Entwürfe parallel gebaut und getestet werden können.",
        "Vergleiche mit Technik helfen, aber Zellen wachsen, mutieren und passen sich an. Jede Metapher hat Grenzen.",
      ],
    },
    body: {
      en: `## The loop at the centre of everything

Engineering biology follows a cycle with four steps:

1. **Design**: plan a genetic construct on the computer, choosing parts and predicting their behaviour.
2. **Build**: order or assemble the DNA and put it into cells.
3. **Test**: measure what the cells actually do: how much product, how fast, how stable.
4. **Learn**: compare the results with the prediction and improve the next design.

First designs almost never hit the target. The minimal cell JCVI-syn3.0, published in 2016, needed three full design cycles before the stripped-down genome produced a living cell.

::interactive[dbtl-cycle]

## Abstraction: not everyone needs to know everything

Electronics became an industry when engineers could use a chip without understanding every transistor in it. Synthetic biology borrows that idea as an **abstraction hierarchy**:

- **Parts**: single DNA elements, such as a promoter.
- **Devices**: a few parts that do one job together, such as a sensor that switches on a colour.
- **Systems**: devices that work together, such as a sensor connected to a timer.
- **Chassis**: the host cell that runs it all.

Standards make that possible. The BioBrick standard (2003) defined how parts connect, and the iGEM Registry now documents more than 20,000 of them.

## Robots and AI speed up the loop

A **biofoundry** is a lab where robots run large parts of the DBTL cycle: they assemble DNA, grow cultures and measure results around the clock. The Global Biofoundry Alliance, founded in 2019, connects more than 30 of them. Four are in Germany: in Jülich, Stuttgart, Munich (TUM) and Heidelberg. Machine learning increasingly drives the Learn step, using results from thousands of variants to suggest better designs.

## Analogies and where they break

::interactive[analogies]`,
      de: `## Die Schleife im Zentrum

Engineering Biology folgt einem Kreislauf mit vier Schritten:

1. **Entwerfen**: ein genetisches Konstrukt am Computer planen, Bausteine auswählen und ihr Verhalten vorhersagen.
2. **Bauen**: die DNA bestellen oder zusammensetzen und in Zellen einbringen.
3. **Testen**: messen, was die Zellen wirklich tun: wie viel Produkt, wie schnell, wie stabil.
4. **Lernen**: Ergebnisse mit der Vorhersage vergleichen und den nächsten Entwurf verbessern.

Erste Entwürfe treffen fast nie das Ziel. Die Minimalzelle JCVI-syn3.0, veröffentlicht 2016, brauchte drei komplette Entwurfszyklen, bis aus dem abgespeckten Genom eine lebende Zelle wurde.

::interactive[dbtl-cycle]

## Abstraktion: Nicht alle müssen alles wissen

Die Elektronik wurde zur Industrie, als man einen Chip nutzen konnte, ohne jeden Transistor darin zu verstehen. Die Synthetische Biologie übernimmt diese Idee als **Abstraktionshierarchie**:

- **Bausteine (Parts)**: einzelne DNA-Elemente, etwa ein Promotor.
- **Geräte (Devices)**: wenige Bausteine, die gemeinsam eine Aufgabe erfüllen, etwa ein Sensor, der eine Farbe einschaltet.
- **Systeme**: Geräte, die zusammenarbeiten, etwa ein Sensor gekoppelt an einen Taktgeber.
- **Chassis**: die Wirtszelle, in der alles läuft.

Möglich machen das Standards. Der BioBrick-Standard (2003) legte fest, wie Bausteine verbunden werden, und die iGEM-Registry dokumentiert heute mehr als 20.000 davon.

## Roboter und KI beschleunigen die Schleife

Eine **Biofoundry** ist ein Labor, in dem Roboter große Teile des DBTL-Kreislaufs übernehmen: Sie setzen DNA zusammen, ziehen Kulturen an und messen rund um die Uhr. Die 2019 gegründete Global Biofoundry Alliance verbindet mehr als 30 davon. Vier stehen in Deutschland: in Jülich, Stuttgart, München (TUM) und Heidelberg. Maschinelles Lernen treibt zunehmend den Lernschritt an und schlägt aus den Ergebnissen Tausender Varianten bessere Entwürfe vor.

## Vergleiche und wo sie hinken

::interactive[analogies]`,
    },
    interactive: "dbtl-cycle",
    readingMinutes: 7,
    sources: [
      { label: "Hutchison et al. (2016) Design and synthesis of a minimal bacterial genome. Science 351", url: "https://pubmed.ncbi.nlm.nih.gov/27013737/" },
      { label: "Hillson et al. (2019) Building a global alliance of biofoundries. Nat Commun 10, 2040", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6506534/" },
      { label: "iGEM: 20 years of standard biological parts", url: "https://blog.igem.org/blog/2023/6/28/celebrating-20-years-of-standard-biological-parts" },
      { label: "Global Biofoundry Alliance", url: "https://biofoundries.org/" },
    ],
  },
  {
    slug: "the-toolbox",
    order: 4,
    title: { en: "The toolbox", de: "Der Werkzeugkasten" },
    summary: {
      en: "Synthetic biology became practical because DNA got cheap to read, easier to write and precise to edit, and because computers learned to predict what proteins look like.",
      de: "Synthetische Biologie wurde praktikabel, weil DNA billig zu lesen, leichter zu schreiben und präzise zu editieren wurde und weil Computer gelernt haben vorherzusagen, wie Proteine aussehen.",
    },
    keyIdeas: {
      en: [
        "Reading DNA (sequencing) became about 100,000 times cheaper between 2001 and 2022.",
        "Writing DNA (synthesis and assembly) lets researchers build genes and pathways that never existed.",
        "Editing tools like CRISPR change DNA at a chosen position, and base and prime editing do it without cutting both strands.",
        "Directed evolution and AI-based protein design create molecules faster than trial and error alone.",
      ],
      de: [
        "DNA zu lesen (Sequenzierung) wurde zwischen 2001 und 2022 rund 100.000-mal billiger.",
        "DNA zu schreiben (Synthese und Assemblierung) erlaubt es, Gene und Stoffwechselwege zu bauen, die es nie gab.",
        "Editierwerkzeuge wie CRISPR verändern DNA an einer gewählten Stelle, Base und Prime Editing sogar ohne beide Stränge zu schneiden.",
        "Gerichtete Evolution und KI-gestütztes Proteindesign erzeugen Moleküle schneller als reines Ausprobieren.",
      ],
    },
    body: {
      en: `## Read, write, edit, evolve, design

The toolbox has five drawers. Each one opened at a different time, and together they explain why so much has become possible since 2000.

::interactive[toolbox]

## Reading has become cheap

The first human genome cost roughly 300 million dollars and took more than a decade. According to the US National Human Genome Research Institute, sequencing a human-sized genome cost about 100 million dollars in 2001 and about 1,000 dollars in 2022. Cheap reading means every engineered strain can be checked, letter by letter.

## Writing is getting easier

Companies synthesise DNA to order, and assembly methods such as **Gibson assembly** and **Golden Gate cloning** stitch fragments into larger constructs in a single tube. In 2010 a team at the J. Craig Venter Institute booted up a bacterium with a 1.08-million-letter genome that had been chemically synthesised. In 2019 a team in Cambridge rewrote the whole 4-million-letter genome of *E. coli* to use fewer codons.

## Editing became precise

**CRISPR-Cas9**, shown in 2012 to be a programmable tool, cuts DNA at a position chosen by a short guide RNA. **Base editing** and **prime editing** change single letters or short stretches without cutting both strands, which makes them gentler. In 2023 the UK approved the world's first CRISPR-based therapy, Casgevy, for sickle-cell disease and beta-thalassaemia.

## Evolution and AI as design tools

**Directed evolution** breeds molecules in the lab: make many variants, keep the best, repeat. It earned Frances Arnold the 2018 Nobel Prize in Chemistry. Since 2020, AI has transformed protein science: **AlphaFold** predicts a protein's 3-D shape from its sequence, and tools like **RFdiffusion** design new proteins to order. The 2024 Nobel Prize in Chemistry went to David Baker, Demis Hassabis and John Jumper for this work.

> **Where the analogy breaks:** "Writing" DNA sounds like typing a document. In practice, long DNA is hard to make, some sequences resist synthesis, and a sequence that looks right on screen may still not work in a cell. Every design still has to be tested.`,
      de: `## Lesen, schreiben, editieren, evolvieren, entwerfen

Der Werkzeugkasten hat fünf Schubladen. Jede wurde zu einer anderen Zeit geöffnet, und zusammen erklären sie, warum seit 2000 so viel möglich geworden ist.

::interactive[toolbox]

## Lesen ist billig geworden

Das erste menschliche Genom kostete rund 300 Millionen Dollar und dauerte über ein Jahrzehnt. Laut dem US-amerikanischen National Human Genome Research Institute kostete die Sequenzierung eines Genoms in Menschengröße 2001 etwa 100 Millionen Dollar und 2022 etwa 1.000 Dollar. Günstiges Lesen bedeutet: Jeder konstruierte Stamm lässt sich Buchstabe für Buchstabe überprüfen.

## Schreiben wird leichter

Firmen synthetisieren DNA auf Bestellung, und Verfahren wie **Gibson Assembly** und **Golden-Gate-Klonierung** fügen Fragmente in einem einzigen Reaktionsgefäß zu größeren Konstrukten zusammen. 2010 brachte ein Team am J. Craig Venter Institute ein Bakterium mit einem 1,08 Millionen Buchstaben langen, chemisch synthetisierten Genom zum Laufen. 2019 schrieb ein Team in Cambridge das komplette, 4 Millionen Buchstaben lange Genom von *E. coli* so um, dass es mit weniger Codons auskommt.

## Editieren wurde präzise

Von **CRISPR-Cas9** wurde 2012 gezeigt, dass es sich programmieren lässt: Es schneidet DNA an einer Stelle, die eine kurze Leit-RNA vorgibt. **Base Editing** und **Prime Editing** verändern einzelne Buchstaben oder kurze Abschnitte, ohne beide Stränge zu schneiden, und sind damit schonender. 2023 ließ Großbritannien mit Casgevy die weltweit erste CRISPR-basierte Therapie zu, gegen Sichelzellkrankheit und Beta-Thalassämie.

## Evolution und KI als Entwurfswerkzeuge

**Gerichtete Evolution** züchtet Moleküle im Labor: viele Varianten erzeugen, die besten behalten, wiederholen. Frances Arnold erhielt dafür 2018 den Chemie-Nobelpreis. Seit 2020 hat KI die Proteinforschung verändert: **AlphaFold** sagt die 3D-Form eines Proteins aus seiner Sequenz voraus, Werkzeuge wie **RFdiffusion** entwerfen neue Proteine nach Maß. Der Chemie-Nobelpreis 2024 ging dafür an David Baker, Demis Hassabis und John Jumper.

> **Wo der Vergleich hinkt:** DNA „schreiben“ klingt wie ein Dokument tippen. Tatsächlich ist lange DNA schwer herzustellen, manche Sequenzen lassen sich kaum synthetisieren, und eine Sequenz, die am Bildschirm richtig aussieht, funktioniert in der Zelle vielleicht trotzdem nicht. Jeder Entwurf muss getestet werden.`,
    },
    interactive: "toolbox",
    readingMinutes: 7,
    sources: [
      { label: "NHGRI – DNA sequencing costs: data", url: "https://www.genome.gov/about-genomics/fact-sheets/dna-sequencing-costs-data" },
      { label: "Gibson et al. (2010) Creation of a bacterial cell controlled by a chemically synthesized genome. Science 329, 52–56", url: "https://doi.org/10.1126/science.1190719" },
      { label: "Fredens et al. (2019) Total synthesis of Escherichia coli with a recoded genome. Nature 569, 514–518", url: "https://doi.org/10.1038/s41586-019-1192-5" },
      { label: "Jinek et al. (2012) A programmable dual-RNA-guided DNA endonuclease. Science 337, 816–821", url: "https://doi.org/10.1126/science.1225829" },
      { label: "Nobel Prize in Chemistry 2024 – press release", url: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/" },
      { label: "Imperial College: UK approves world-first gene-editing treatment (2023)", url: "https://www.imperial.ac.uk/news/249536/uk-approves-world-first-gene-editing-treatment-blood/" },
    ],
  },
  {
    slug: "cells-circuits-synthetic-cells",
    order: 5,
    title: { en: "Cells, circuits and synthetic cells", de: "Zellen, Schaltkreise, synthetische Zellen" },
    summary: {
      en: "Engineered DNA needs a host to run in. Inside that host, genes can be wired into circuits that switch, count, keep time or sense their surroundings.",
      de: "Konstruierte DNA braucht einen Wirt, in dem sie läuft. Darin lassen sich Gene zu Schaltkreisen verdrahten, die schalten, zählen, den Takt halten oder ihre Umgebung wahrnehmen.",
    },
    keyIdeas: {
      en: [
        "A chassis is the host that runs an engineered program: bacteria, yeast, mammalian cells, plants or even cell-free extracts.",
        "Genetic circuits process signals: a toggle switch stores a state, an oscillator keeps time, a biosensor reports what it detects.",
        "The first synthetic circuits, a toggle switch and an oscillator, were published in 2000.",
        "Building a living cell entirely from non-living parts is still an open research goal.",
      ],
      de: [
        "Ein Chassis ist der Wirt, der ein konstruiertes Programm ausführt: Bakterien, Hefen, Säugerzellen, Pflanzen oder sogar zellfreie Extrakte.",
        "Genetische Schaltkreise verarbeiten Signale: Ein Kippschalter speichert einen Zustand, ein Oszillator hält den Takt, ein Biosensor meldet, was er erkennt.",
        "Die ersten synthetischen Schaltkreise, ein Kippschalter und ein Oszillator, erschienen im Jahr 2000.",
        "Eine lebende Zelle vollständig aus unbelebten Teilen zu bauen, ist noch ein offenes Forschungsziel.",
      ],
    },
    body: {
      en: `## Choosing a chassis

Engineers pick the host that suits the job:

- ***Escherichia coli*** grows fast and is the best-understood bacterium. Lab strains like K-12 are in the lowest risk group.
- ***Bacillus subtilis*** secretes proteins well and is used for enzymes.
- **Baker's yeast (*Saccharomyces cerevisiae*)** has handled brewing and baking for millennia and handles complex pathways, such as the one for the antimalarial precursor artemisinic acid.
- ***Pseudomonas putida*** tolerates harsh chemicals and suits industrial processes.
- **Mammalian cells (such as CHO cells)** make complex medicines like antibodies.
- **Cell-free systems** contain the cell's machinery without a living cell, which makes them fast, safe to handle and useful for diagnostics.

## Genetic circuits

When genes control each other, they form circuits. In 2000, two papers in the same issue of *Nature* showed what that could look like:

- A **toggle switch**: two genes that switch each other off. The cell settles in one of two states and stays there, which works as a one-bit memory. A short chemical signal flips it.
- A **repressilator**: three genes in a ring, each switching off the next. The result is an oscillation, a simple biological clock.

::interactive[circuits]

Later came logic gates (output only if signal A **and** B are present), counters and **biosensors**: cells or cell-free reactions that change colour or glow when they detect a substance, such as arsenic in water or a virus's RNA. In 2014, researchers freeze-dried such circuits onto paper to make cheap diagnostic tests.

> **Where the analogy breaks:** Electronic circuits are insulated from each other. Genetic circuits share one cell: they compete for the same ribosomes and energy, slow the cell's growth and can be lost through mutations. Circuits that work in one strain may fail in another.

## Synthetic cells

There are two ways to make a "synthetic cell":

- **Top-down**: strip an existing organism down. JCVI-syn3.0 (2016) runs on just 473 genes, but scientists still do not know what 149 of them do.
- **Bottom-up**: assemble a cell from lifeless components such as membranes, DNA and proteins. Groups worldwide, including in Germany, are building cell-like systems that can divide or produce energy, but no fully living cell has been built this way yet.`,
      de: `## Das passende Chassis

Je nach Aufgabe wählen Forschende den passenden Wirt:

- ***Escherichia coli*** wächst schnell und ist das am besten verstandene Bakterium. Laborstämme wie K-12 gehören zur niedrigsten Risikogruppe.
- ***Bacillus subtilis*** gibt Proteine gut nach außen ab und wird für Enzyme genutzt.
- **Bäckerhefe (*Saccharomyces cerevisiae*)** ist seit Jahrtausenden beim Brauen und Backen im Einsatz und bewältigt komplexe Stoffwechselwege, etwa den für die Malariamittel-Vorstufe Artemisininsäure.
- ***Pseudomonas putida*** verträgt aggressive Chemikalien und eignet sich für Industrieprozesse.
- **Säugerzellen (etwa CHO-Zellen)** stellen komplexe Arzneimittel wie Antikörper her.
- **Zellfreie Systeme** enthalten die Maschinerie einer Zelle, aber keine lebende Zelle. Sie sind schnell, sicher in der Handhabung und nützlich für Diagnostik.

## Genetische Schaltkreise

Wenn Gene sich gegenseitig steuern, entstehen Schaltkreise. Im Jahr 2000 zeigten zwei Artikel in derselben Ausgabe von *Nature*, wie das aussehen kann:

- Ein **Kippschalter**: zwei Gene, die sich gegenseitig abschalten. Die Zelle bleibt in einem von zwei Zuständen, wie ein Ein-Bit-Speicher. Ein kurzes chemisches Signal schaltet um.
- Ein **Repressilator**: drei Gene im Kreis, jedes schaltet das nächste ab. Das Ergebnis ist eine Schwingung, eine einfache biologische Uhr.

::interactive[circuits]

Später kamen Logikgatter (Ausgabe nur, wenn Signal A **und** B vorliegen), Zähler und **Biosensoren**: Zellen oder zellfreie Reaktionen, die die Farbe wechseln oder leuchten, wenn sie einen Stoff erkennen, etwa Arsen im Wasser oder das Erbgut eines Virus. 2014 wurden solche Schaltkreise erstmals auf Papier gefriergetrocknet, als günstige Schnelltests.

> **Wo der Vergleich hinkt:** Elektronische Schaltkreise sind voneinander isoliert. Genetische Schaltkreise teilen sich eine Zelle: Sie konkurrieren um dieselben Ribosomen und dieselbe Energie, bremsen das Wachstum und können durch Mutationen verloren gehen. Was in einem Stamm funktioniert, kann in einem anderen versagen.

## Synthetische Zellen

Es gibt zwei Wege zu einer „synthetischen Zelle“:

- **Top-down**: einen existierenden Organismus verschlanken. JCVI-syn3.0 (2016) kommt mit 473 Genen aus, aber bei 149 davon weiß niemand, wofür sie gebraucht werden.
- **Bottom-up**: eine Zelle aus unbelebten Bestandteilen wie Membranen, DNA und Proteinen zusammensetzen. Gruppen weltweit, auch in Deutschland, bauen zellähnliche Systeme, die sich teilen oder Energie gewinnen können. Eine vollständig lebende Zelle ist auf diesem Weg aber noch nicht entstanden.`,
    },
    interactive: "circuits",
    readingMinutes: 7,
    sources: [
      { label: "Gardner, Cantor & Collins (2000) Construction of a genetic toggle switch in E. coli. Nature 403, 339–342", url: "https://doi.org/10.1038/35002131" },
      { label: "Elowitz & Leibler (2000) A synthetic oscillatory network of transcriptional regulators. Nature 403, 335–338", url: "https://doi.org/10.1038/35002125" },
      { label: "Wyss Institute: synthetic biology on ordinary paper (2014)", url: "https://wyss.harvard.edu/news/synthetic-biology-on-ordinary-paper-results-off-the-page" },
      { label: "Hutchison et al. (2016) Design and synthesis of a minimal bacterial genome. Science 351", url: "https://pubmed.ncbi.nlm.nih.gov/27013737/" },
      { label: "Build-a-Cell initiative", url: "https://www.buildacell.org/" },
    ],
  },
];
