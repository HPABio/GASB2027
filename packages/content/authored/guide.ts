/**
 * SynBio guide data (EN + DE): chapters, glossary, timeline, applications, FAQs and quiz.
 * Facts follow docs/reports/SynBio public explainer guides.md (fact sheet, tiers A/B);
 * classic milestones link to their primary papers.
 */
import type * as T from "../src/types";
import { chapters1to5 } from "./guide-chapters-1";
import { chapters6to10 } from "./guide-chapters-2";

const g = (slug: string, en: [string, string], de: [string, string], chapter?: string, related?: string[]): T.GlossaryTerm => ({
  slug,
  term: { en: en[0], de: de[0] },
  definition: { en: en[1], de: de[1] },
  chapter,
  related,
});

const glossary: T.GlossaryTerm[] = [
  g("synthetic-biology", ["Synthetic biology", "Designing and building new biological parts, circuits or whole organisms by applying engineering principles to living systems."], ["Synthetische Biologie", "Entwurf und Bau neuer biologischer Bausteine, Schaltkreise oder ganzer Organismen nach ingenieurwissenschaftlichen Prinzipien."], "what-is-synthetic-biology", ["engineering-biology"]),
  g("engineering-biology", ["Engineering biology", "A near-synonym of synthetic biology that stresses the systematic design-and-build workflow and the path to products."], ["Engineering Biology", "Fast gleichbedeutend mit Synthetischer Biologie; betont den systematischen Entwurfs- und Bauprozess und den Weg zum Produkt."], "what-is-synthetic-biology"),
  g("gmo", ["GMO", "Genetically modified organism: in EU and German law, an organism whose genetic material has been altered in a way that does not occur naturally by mating or recombination."], ["GVO", "Gentechnisch veränderter Organismus: nach EU- und deutschem Recht ein Organismus, dessen Erbmaterial so verändert wurde, wie es natürlicherweise durch Kreuzen oder Rekombination nicht vorkommt."], "who-decides"),
  g("dna", ["DNA", "The molecule that stores a cell's instructions as a sequence of four chemical letters: A, T, G and C."], ["DNA", "Das Molekül, das die Anweisungen einer Zelle als Abfolge von vier chemischen Buchstaben speichert: A, T, G und C."], "the-code-of-life"),
  g("rna", ["RNA", "A short-lived working copy of a gene; some RNA molecules also do jobs of their own."], ["RNA", "Eine kurzlebige Arbeitskopie eines Gens; manche RNA-Moleküle erfüllen auch eigene Aufgaben."], "the-code-of-life"),
  g("gene", ["Gene", "A stretch of DNA that encodes a product, usually a protein."], ["Gen", "Ein DNA-Abschnitt, der ein Produkt codiert, meist ein Protein."], "the-code-of-life"),
  g("protein", ["Protein", "A molecular machine or building block, made from a chain of amino acids according to a gene."], ["Protein", "Eine molekulare Maschine oder ein Baustein aus einer Kette von Aminosäuren, gebaut nach Vorlage eines Gens."], "the-code-of-life"),
  g("central-dogma", ["Central dogma", "The usual flow of genetic information: DNA is copied into RNA, which is translated into protein."], ["Zentrales Dogma", "Der übliche Fluss genetischer Information: DNA wird in RNA kopiert, die in Protein übersetzt wird."], "the-code-of-life", ["transcription", "translation"]),
  g("transcription", ["Transcription", "Copying a gene's DNA into an RNA message."], ["Transkription", "Das Kopieren der DNA eines Gens in eine RNA-Botschaft."], "the-code-of-life"),
  g("translation", ["Translation", "Reading an RNA message to assemble a protein."], ["Translation", "Das Ablesen einer RNA-Botschaft, um ein Protein zusammenzusetzen."], "the-code-of-life"),
  g("codon", ["Codon", "Three DNA or RNA letters that stand for one amino acid or a stop signal."], ["Codon", "Drei DNA- oder RNA-Buchstaben, die für eine Aminosäure oder ein Stoppsignal stehen."], "the-code-of-life"),
  g("promoter", ["Promoter", "The DNA on-switch that sets when and how strongly a gene is copied into RNA."], ["Promotor", "Der DNA-Einschalter, der festlegt, wann und wie stark ein Gen in RNA kopiert wird."], "the-code-of-life"),
  g("rbs", ["Ribosome binding site (RBS)", "A short DNA element that tunes how efficiently an RNA message is turned into protein."], ["Ribosomenbindestelle (RBS)", "Ein kurzes DNA-Element, das einstellt, wie effizient aus einer RNA-Botschaft Protein wird."], "the-code-of-life"),
  g("coding-sequence", ["Coding sequence (CDS)", "The part of a gene that specifies the protein's amino acids."], ["Codierende Sequenz (CDS)", "Der Teil eines Gens, der die Aminosäuren des Proteins festlegt."], "the-code-of-life"),
  g("terminator", ["Terminator", "The DNA stop sign that ends transcription."], ["Terminator", "Das DNA-Stoppschild, das die Transkription beendet."], "the-code-of-life"),
  g("part", ["Part (BioBrick)", "A standardised, reusable piece of DNA with one defined function."], ["Baustein (BioBrick)", "Ein standardisiertes, wiederverwendbares DNA-Stück mit einer festgelegten Funktion."], "engineering-meets-biology", ["device", "system"]),
  g("device", ["Device", "Several parts that together do one job, such as a sensor."], ["Device (Gerät)", "Mehrere Bausteine, die zusammen eine Aufgabe erfüllen, etwa ein Sensor."], "engineering-meets-biology"),
  g("system", ["System", "Several devices working together to produce a coordinated behaviour."], ["System", "Mehrere Devices, die zusammen ein abgestimmtes Verhalten erzeugen."], "engineering-meets-biology"),
  g("chassis", ["Chassis", "The host cell, or cell-free extract, that runs an engineered genetic program."], ["Chassis", "Die Wirtszelle oder der zellfreie Extrakt, in der ein konstruiertes genetisches Programm läuft."], "cells-circuits-synthetic-cells"),
  g("dbtl", ["Design–Build–Test–Learn (DBTL)", "The iterative engineering loop: design on a computer, build the DNA, test it in cells, learn from the results, repeat."], ["Entwerfen–Bauen–Testen–Lernen (DBTL)", "Der iterative Ingenieurskreislauf: am Computer entwerfen, DNA bauen, in Zellen testen, aus den Ergebnissen lernen, wiederholen."], "engineering-meets-biology"),
  g("biofoundry", ["Biofoundry", "An automated, robot-driven lab that runs DBTL cycles at high throughput."], ["Biofoundry", "Ein automatisiertes, robotergestütztes Labor, das DBTL-Zyklen im Hochdurchsatz durchführt."], "engineering-meets-biology"),
  g("genetic-circuit", ["Genetic circuit", "An engineered network of genes that senses inputs and produces defined outputs, such as a switch, clock or logic gate."], ["Genetischer Schaltkreis", "Ein konstruiertes Netzwerk von Genen, das Eingangssignale erkennt und definierte Ausgaben erzeugt, etwa ein Schalter, eine Uhr oder ein Logikgatter."], "cells-circuits-synthetic-cells"),
  g("toggle-switch", ["Toggle switch", "A two-gene circuit that settles in one of two stable states, giving cells a one-bit memory."], ["Kippschalter", "Ein Schaltkreis aus zwei Genen, der in einem von zwei stabilen Zuständen bleibt: ein Ein-Bit-Speicher für Zellen."], "cells-circuits-synthetic-cells"),
  g("repressilator", ["Repressilator", "A ring of three genes that switch each other off in turn, making gene activity oscillate like a clock."], ["Repressilator", "Ein Ring aus drei Genen, die sich reihum abschalten, sodass die Genaktivität wie eine Uhr schwingt."], "cells-circuits-synthetic-cells"),
  g("biosensor", ["Biosensor", "An engineered cell or molecule that produces a readable signal, such as colour or light, when it detects a target substance."], ["Biosensor", "Eine konstruierte Zelle oder ein Molekül, das ein ablesbares Signal wie Farbe oder Licht erzeugt, wenn es einen Zielstoff erkennt."], "cells-circuits-synthetic-cells"),
  g("cell-free", ["Cell-free system", "Biochemical reactions run in a cell extract that contains no living, dividing cell."], ["Zellfreies System", "Biochemische Reaktionen in einem Zellextrakt ohne lebende, sich teilende Zelle."], "cells-circuits-synthetic-cells"),
  g("minimal-cell", ["Minimal cell", "A cell stripped down to close to the smallest set of genes that still supports independent life."], ["Minimalzelle", "Eine Zelle, die auf nahezu die kleinste Genausstattung reduziert ist, die noch eigenständiges Leben erlaubt."], "cells-circuits-synthetic-cells"),
  g("sequencing", ["DNA sequencing", "Reading the order of letters in a DNA molecule."], ["DNA-Sequenzierung", "Das Auslesen der Buchstabenfolge eines DNA-Moleküls."], "the-toolbox"),
  g("dna-synthesis", ["DNA synthesis", "Chemically writing new DNA from scratch."], ["DNA-Synthese", "Das chemische Herstellen neuer DNA von Grund auf."], "the-toolbox"),
  g("dna-assembly", ["DNA assembly", "Joining DNA fragments into larger constructs, for example with Gibson or Golden Gate assembly."], ["DNA-Assemblierung", "Das Zusammenfügen von DNA-Fragmenten zu größeren Konstrukten, etwa mit Gibson- oder Golden-Gate-Verfahren."], "the-toolbox"),
  g("crispr", ["CRISPR-Cas9", "A programmable system that cuts DNA at a site chosen by a guide RNA, enabling precise edits."], ["CRISPR-Cas9", "Ein programmierbares System, das DNA an einer von einer Leit-RNA gewählten Stelle schneidet und so präzise Veränderungen ermöglicht."], "the-toolbox", ["base-editing"]),
  g("base-editing", ["Base and prime editing", "Gentler editing methods that change single DNA letters or short stretches without cutting both strands."], ["Base und Prime Editing", "Schonendere Editierverfahren, die einzelne DNA-Buchstaben oder kurze Abschnitte ändern, ohne beide Stränge zu schneiden."], "the-toolbox"),
  g("directed-evolution", ["Directed evolution", "Breeding molecules in the lab: make many variants, keep the best, repeat."], ["Gerichtete Evolution", "Moleküle im Labor züchten: viele Varianten erzeugen, die besten behalten, wiederholen."], "the-toolbox"),
  g("protein-design", ["Protein design", "Creating new proteins on the computer instead of copying natural ones, increasingly with AI tools such as AlphaFold and RFdiffusion."], ["Proteindesign", "Neue Proteine am Computer entwerfen statt natürliche zu kopieren, zunehmend mit KI-Werkzeugen wie AlphaFold und RFdiffusion."], "the-toolbox"),
  g("metabolic-engineering", ["Metabolic engineering", "Rewiring a cell's chemistry so that it makes more of a desired molecule."], ["Metabolic Engineering", "Den Stoffwechsel einer Zelle so umbauen, dass sie mehr von einem gewünschten Molekül herstellt."], "what-it-makes"),
  g("precision-fermentation", ["Precision fermentation", "Using engineered microbes in fermenters to make specific molecules, such as proteins for food or materials."], ["Präzisionsfermentation", "Konstruierte Mikroben in Fermentern nutzen, um bestimmte Moleküle herzustellen, etwa Proteine für Lebensmittel oder Materialien."], "what-it-makes"),
  g("recoded-genome", ["Recoded genome", "A genome rewritten to use fewer codons, freeing them for new functions or for built-in safety."], ["Umcodiertes Genom", "Ein Genom, das so umgeschrieben ist, dass es weniger Codons nutzt, die dann für neue Funktionen oder eingebaute Sicherheit frei werden."], "is-it-safe"),
  g("biosafety", ["Biosafety", "Protecting people and the environment from accidental exposure to, or release of, biological agents."], ["Biosicherheit", "Schutz von Mensch und Umwelt vor unbeabsichtigtem Kontakt mit oder unbeabsichtigter Freisetzung von biologischen Agenzien."], "is-it-safe", ["biosecurity"]),
  g("biosecurity", ["Biosecurity", "Protecting against the deliberate misuse of biological knowledge, materials or technology."], ["Biosecurity", "Schutz vor dem gezielten Missbrauch biologischen Wissens, biologischer Materialien oder Technologien."], "is-it-safe"),
  g("biocontainment", ["Biocontainment", "Safeguards that stop engineered organisms from surviving or spreading outside their intended setting, such as auxotrophy, kill switches and genetic firewalls."], ["Biologisches Containment", "Schutzmaßnahmen, die verhindern, dass konstruierte Organismen außerhalb ihrer vorgesehenen Umgebung überleben oder sich ausbreiten, etwa Auxotrophie, Kill-Switches und genetische Firewalls."], "is-it-safe"),
  g("dual-use", ["Dual use", "Research, knowledge or technology that can serve peaceful purposes but could also be misused to cause harm."], ["Dual Use", "Forschung, Wissen oder Technologie, die friedlichen Zwecken dient, aber auch missbraucht werden könnte."], "is-it-safe"),
  g("synthesis-screening", ["DNA-synthesis screening", "Checking DNA orders against sequences of concern and verifying customers before DNA is made."], ["DNA-Synthese-Screening", "Prüfung von DNA-Bestellungen auf bedenkliche Sequenzen und Überprüfung der Kundschaft, bevor DNA hergestellt wird."], "is-it-safe"),
  g("safety-level", ["Safety level (S1–S4)", "German classification of genetic engineering work by risk, from S1 (no risk) to S4 (high risk), under § 7 GenTG."], ["Sicherheitsstufe (S1–S4)", "Deutsche Einstufung gentechnischer Arbeiten nach Risiko, von S1 (kein Risiko) bis S4 (hohes Risiko), nach § 7 GenTG."], "who-decides"),
  g("zkbs", ["ZKBS", "Germany's Central Committee on Biological Safety: experts who advise authorities on how to classify GMO work. It advises; it does not decide."], ["ZKBS", "Die Zentrale Kommission für die Biologische Sicherheit: Fachleute, die Behörden bei der Einstufung gentechnischer Arbeiten beraten. Sie berät, sie entscheidet nicht."], "who-decides"),
  g("ngt", ["New genomic techniques (NGT)", "Genome-editing methods such as CRISPR, as defined in EU law. Since 2026 the EU distinguishes NGT plants of category 1 and 2."], ["Neue genomische Techniken (NGT)", "Genomeditierungsverfahren wie CRISPR im Sinne des EU-Rechts. Seit 2026 unterscheidet die EU NGT-Pflanzen der Kategorie 1 und 2."], "who-decides"),
  g("igem", ["iGEM", "The International Genetically Engineered Machine competition, where student teams design and build synthetic biology projects; first held in 2004."], ["iGEM", "Der internationale Wettbewerb International Genetically Engineered Machine, in dem Studierendenteams Projekte der Synthetischen Biologie entwerfen und bauen; erstmals 2004."], "past-and-future"),
];

const m = (year: number, category: T.MilestoneCategory, en: [string, string], de: [string, string], source?: string): T.Milestone => ({
  year,
  category,
  title: { en: en[0], de: de[0] },
  body: { en: en[1], de: de[1] },
  source,
});

const milestones: T.Milestone[] = [
  m(1953, "tools", ["The double helix", "Watson and Crick, building on Rosalind Franklin's X-ray data, describe the structure of DNA."], ["Die Doppelhelix", "Watson und Crick beschreiben, gestützt auf Röntgendaten von Rosalind Franklin, die Struktur der DNA."], "https://doi.org/10.1038/171737a0"),
  m(1961, "tools", ["Genes can be switched", "Jacob and Monod show how bacteria switch the lac genes on and off: the first model of gene regulation."], ["Gene lassen sich schalten", "Jacob und Monod zeigen, wie Bakterien die lac-Gene an- und abschalten: das erste Modell der Genregulation."], "https://doi.org/10.1016/S0022-2836(61)80072-7"),
  m(1973, "tools", ["Recombinant DNA", "Cohen, Boyer and colleagues combine DNA from different sources and copy it in bacteria."], ["Rekombinante DNA", "Cohen, Boyer und Kolleg:innen kombinieren DNA aus verschiedenen Quellen und vermehren sie in Bakterien."], "https://doi.org/10.1073/pnas.70.11.3240"),
  m(1977, "tools", ["Reading DNA", "Sanger's chain-termination method makes DNA sequencing practical."], ["DNA lesen", "Sangers Kettenabbruchmethode macht die DNA-Sequenzierung praktikabel."], "https://doi.org/10.1073/pnas.74.12.5463"),
  m(1982, "medicine", ["Human insulin from bacteria", "Insulin made by engineered E. coli becomes the first approved medicine from recombinant DNA."], ["Menschliches Insulin aus Bakterien", "Insulin aus gentechnisch veränderten E. coli wird das erste zugelassene Arzneimittel aus rekombinanter DNA."]),
  m(2000, "organisms", ["The first genetic circuits", "A toggle switch and a three-gene oscillator, the repressilator, are published side by side in Nature."], ["Die ersten genetischen Schaltkreise", "Ein Kippschalter und ein Drei-Gen-Oszillator, der Repressilator, erscheinen nebeneinander in Nature."], "https://doi.org/10.1038/35002131"),
  m(2003, "tools", ["Standard parts", "The Registry of Standard Biological Parts is founded at MIT, built on the BioBrick standard."], ["Standardbausteine", "Am MIT entsteht die Registry of Standard Biological Parts auf Basis des BioBrick-Standards."], "https://blog.igem.org/blog/2023/6/28/celebrating-20-years-of-standard-biological-parts"),
  m(2004, "society", ["The first iGEM", "Five student teams take part in the first iGEM competition. Twenty years later there are more than 400."], ["Das erste iGEM", "Fünf Studierendenteams nehmen am ersten iGEM-Wettbewerb teil. Zwanzig Jahre später sind es über 400."], "https://old.igem.org/Previous_Competitions"),
  m(2006, "medicine", ["Yeast makes a malaria drug precursor", "Engineered yeast produces artemisinic acid; in 2013 a semi-synthetic production process reaches industrial scale."], ["Hefe stellt Malariamittel-Vorstufe her", "Konstruierte Hefe produziert Artemisininsäure; 2013 erreicht ein halbsynthetisches Verfahren industriellen Maßstab."], "https://doi.org/10.1038/nature04640"),
  m(2010, "organisms", ["A cell with a synthetic genome", "JCVI-syn1.0: a bacterium runs on a chemically synthesised 1.08-million-letter genome."], ["Eine Zelle mit synthetischem Genom", "JCVI-syn1.0: Ein Bakterium läuft mit einem chemisch synthetisierten Genom aus 1,08 Millionen Buchstaben."], "https://doi.org/10.1126/science.1190719"),
  m(2010, "society", ["SYNMIKRO is founded", "The LOEWE Center for Synthetic Microbiology starts in Marburg, now one of Germany's largest synbio hubs."], ["SYNMIKRO wird gegründet", "In Marburg startet das LOEWE-Zentrum für Synthetische Mikrobiologie, heute eines der größten SynBio-Zentren Deutschlands."]),
  m(2012, "tools", ["CRISPR becomes programmable", "Jinek, Charpentier, Doudna and colleagues show that Cas9 can be directed to cut any chosen DNA sequence."], ["CRISPR wird programmierbar", "Jinek, Charpentier, Doudna und Kolleg:innen zeigen, dass Cas9 jede gewünschte DNA-Sequenz schneiden kann."], "https://doi.org/10.1126/science.1225829"),
  m(2014, "tools", ["Tests on paper", "Freeze-dried, cell-free gene circuits on paper work as cheap diagnostic sensors."], ["Tests auf Papier", "Gefriergetrocknete, zellfreie Genschaltkreise auf Papier funktionieren als günstige Diagnosesensoren."], "https://wyss.harvard.edu/news/synthetic-biology-on-ordinary-paper-results-off-the-page"),
  m(2016, "organisms", ["A minimal cell", "JCVI-syn3.0 lives with 473 genes, 149 of which have unknown functions."], ["Eine Minimalzelle", "JCVI-syn3.0 lebt mit 473 Genen, von denen 149 eine unbekannte Funktion haben."], "https://pubmed.ncbi.nlm.nih.gov/27013737/"),
  m(2017, "society", ["The first GASB conference", "The German Association for Synthetic Biology holds its first conference."], ["Die erste GASB-Konferenz", "Die Deutsche Gesellschaft für Synthetische Biologie veranstaltet ihre erste Konferenz."]),
  m(2018, "tools", ["Nobel Prize for directed evolution", "Frances Arnold is honoured for directed evolution of enzymes, with George Smith and Gregory Winter for phage display."], ["Nobelpreis für gerichtete Evolution", "Frances Arnold wird für die gerichtete Evolution von Enzymen geehrt, mit George Smith und Gregory Winter für Phage Display."], "https://www.nobelprize.org/prizes/lists/all-nobel-prizes-in-chemistry/"),
  m(2019, "organisms", ["A recoded E. coli", "Syn61: E. coli with a fully synthetic, recoded genome that uses only 61 codons."], ["Ein umcodiertes E. coli", "Syn61: E. coli mit einem vollständig synthetischen, umcodierten Genom, das nur 61 Codons nutzt."], "https://doi.org/10.1038/s41586-019-1192-5"),
  m(2019, "industry", ["Biofoundries join forces", "The Global Biofoundry Alliance is founded; four German biofoundries are members today."], ["Biofoundries schließen sich zusammen", "Die Global Biofoundry Alliance wird gegründet; heute sind vier deutsche Biofoundries Mitglied."], "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6506534/"),
  m(2020, "tools", ["Nobel Prize for CRISPR", "Emmanuelle Charpentier and Jennifer Doudna are awarded the Nobel Prize in Chemistry."], ["Nobelpreis für CRISPR", "Emmanuelle Charpentier und Jennifer Doudna erhalten den Chemie-Nobelpreis."], "https://www.nobelprize.org/prizes/lists/all-nobel-prizes-in-chemistry/"),
  m(2020, "medicine", ["mRNA vaccines", "The first mRNA vaccines against COVID-19 are authorised, among them one developed by BioNTech in Mainz."], ["mRNA-Impfstoffe", "Die ersten mRNA-Impfstoffe gegen COVID-19 werden zugelassen, darunter einer, den BioNTech in Mainz entwickelt hat."]),
  m(2021, "tools", ["AlphaFold2", "An AI system predicts protein structures with near-experimental accuracy."], ["AlphaFold2", "Ein KI-System sagt Proteinstrukturen fast so genau voraus wie Experimente."], "https://doi.org/10.1038/s41586-021-03819-2"),
  m(2023, "medicine", ["First CRISPR therapy approved", "The UK approves Casgevy for sickle-cell disease and beta-thalassaemia; the US follows in December."], ["Erste CRISPR-Therapie zugelassen", "Großbritannien lässt Casgevy gegen Sichelzellkrankheit und Beta-Thalassämie zu; die USA folgen im Dezember."], "https://www.imperial.ac.uk/news/249536/uk-approves-world-first-gene-editing-treatment-blood/"),
  m(2023, "organisms", ["Synthetic yeast chromosomes", "The Sc2.0 project reports a yeast strain whose genome is more than half synthetic."], ["Synthetische Hefechromosomen", "Das Projekt Sc2.0 meldet einen Hefestamm, dessen Genom zu mehr als der Hälfte synthetisch ist."], "https://www.genomeweb.com/synthetic-biology/synthetic-yeast-chromosome-progress-presented-new-publications"),
  m(2024, "tools", ["Nobel Prize for protein design", "David Baker, Demis Hassabis and John Jumper are honoured for computational protein design and structure prediction."], ["Nobelpreis für Proteindesign", "David Baker, Demis Hassabis und John Jumper werden für computergestütztes Proteindesign und Strukturvorhersage geehrt."], "https://www.nobelprize.org/prizes/chemistry/2024/press-release/"),
  m(2024, "society", ["Scientists warn against mirror life", "Researchers call for not creating “mirror bacteria”, which could evade immune defences."], ["Warnung vor Spiegelleben", "Forschende rufen dazu auf, keine „Spiegelbakterien“ zu erzeugen, die der Immunabwehr entgehen könnten."], "https://www.scientificamerican.com/article/creating-mirror-life-could-be-disastrous-scientists-warn/"),
  m(2024, "society", ["Marburg's iGEM triple", "Marburg wins the iGEM Grand Prize for the third time, after 2018 and 2021."], ["Marburgs iGEM-Triple", "Marburg gewinnt nach 2018 und 2021 zum dritten Mal den iGEM Grand Prize."], "https://www.uni-marburg.de/en/prfolder-en/news/marburg-igem-team-wins-again-and-completes-the-triple"),
  m(2025, "medicine", ["A personalised gene-editing therapy", "An infant with a rare metabolic disorder receives a base-editing therapy designed just for him."], ["Eine personalisierte Gentherapie", "Ein Säugling mit einer seltenen Stoffwechselerkrankung erhält eine eigens für ihn entworfene Base-Editing-Therapie."], "https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy"),
  m(2025, "tools", ["AI reads and writes genomes", "Evo 2, a genome language model trained on about 9.3 trillion DNA letters, is released."], ["KI liest und schreibt Genome", "Evo 2, ein Genom-Sprachmodell, trainiert mit etwa 9,3 Billionen DNA-Buchstaben, wird vorgestellt."], "https://arcinstitute.org/news/evo2"),
  m(2026, "society", ["New EU rules for gene-edited plants", "Regulation (EU) 2026/1388 enters into force; it applies from July 2028."], ["Neue EU-Regeln für genomeditierte Pflanzen", "Die Verordnung (EU) 2026/1388 tritt in Kraft; sie gilt ab Juli 2028."], "https://eur-lex.europa.eu/eli/reg/2026/1388/oj/eng"),
];

const a = (slug: string, sector: T.ApplicationSector, maturity: T.Application["maturity"], en: [string, string], de: [string, string], example: string, where: string, source?: string): T.Application => ({
  slug,
  sector,
  maturity,
  title: { en: en[0], de: de[0] },
  body: { en: en[1], de: de[1] },
  example,
  where,
  source,
});

const applications: T.Application[] = [
  a("insulin", "health", "market", ["Insulin from microbes", "Since 1982, most insulin has been made by engineered bacteria or yeast instead of being extracted from animal pancreases."], ["Insulin aus Mikroben", "Seit 1982 wird das meiste Insulin von konstruierten Bakterien oder Hefen hergestellt, statt aus tierischen Bauchspeicheldrüsen gewonnen zu werden."], "Recombinant human insulin", "Worldwide"),
  a("mrna-vaccines", "health", "market", ["mRNA vaccines", "Designed RNA instructions teach the body to recognise a virus. Developed at record speed during the COVID-19 pandemic."], ["mRNA-Impfstoffe", "Entworfene RNA-Anweisungen bringen dem Körper bei, ein Virus zu erkennen. In der COVID-19-Pandemie in Rekordzeit entwickelt."], "BioNTech", "Mainz, Germany"),
  a("crispr-therapy", "health", "market", ["Gene-editing therapy", "Patients' blood stem cells are edited with CRISPR to treat sickle-cell disease and beta-thalassaemia. Approved in the UK and US in 2023."], ["Gentherapie mit CRISPR", "Blutstammzellen von Patient:innen werden mit CRISPR verändert, um Sichelzellkrankheit und Beta-Thalassämie zu behandeln. 2023 in Großbritannien und den USA zugelassen."], "Casgevy", "UK, USA", "https://www.imperial.ac.uk/news/249536/uk-approves-world-first-gene-editing-treatment-blood/"),
  a("personalised-editing", "health", "research", ["Personalised base editing", "A therapy designed for a single patient's rare mutation, delivered directly into the body. A first case in 2025; early results."], ["Personalisiertes Base Editing", "Eine Therapie, entworfen für die seltene Mutation eines einzelnen Patienten und direkt im Körper verabreicht. Ein erster Fall 2025, frühe Ergebnisse."], "First patient treated 2025", "USA", "https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy"),
  a("artemisinin", "health", "pilot", ["Malaria drug precursor from yeast", "Engineered yeast makes artemisinic acid, a precursor of the antimalarial artemisinin. Industrial production started in 2013 but did not remain economical against plant-based supply."], ["Malariamittel-Vorstufe aus Hefe", "Konstruierte Hefe stellt Artemisininsäure her, eine Vorstufe des Malariamittels Artemisinin. Die industrielle Produktion begann 2013, blieb gegenüber pflanzlicher Gewinnung aber nicht wirtschaftlich."], "Semi-synthetic artemisinin", "Global", "https://doi.org/10.1038/nature12051"),
  a("heme", "food", "market", ["Heme for plant-based meat", "Engineered yeast produces soy leghemoglobin, which gives a plant-based burger its meaty colour and taste. Approved in the US in 2019."], ["Häm für pflanzliches Fleisch", "Konstruierte Hefe stellt Soja-Leghämoglobin her, das einem pflanzlichen Burger fleischähnliche Farbe und Geschmack gibt. 2019 in den USA zugelassen."], "Impossible Foods", "USA", "https://www.fda.gov/news-events/fda-brief/fda-brief-fda-approves-soy-leghemoglobin-color-additive"),
  a("animal-free-dairy", "food", "pilot", ["Animal-free dairy proteins", "Microbes produce milk proteins such as whey or casein by precision fermentation, for cheese and dairy alternatives. Some products are sold in the US; EU approval is pending."], ["Tierfreie Milchproteine", "Mikroben stellen Milchproteine wie Molke oder Kasein per Präzisionsfermentation her, für Käse und Milchalternativen. In den USA teils im Handel, in der EU steht die Zulassung aus."], "Formo and others", "Germany, USA"),
  a("spider-silk", "materials", "pilot", ["Spider silk from bacteria", "Bacteria produce spider-silk proteins that become fibres, coatings or cosmetic ingredients. The company reports large water and CO₂ savings (company figures)."], ["Spinnenseide aus Bakterien", "Bakterien stellen Spinnenseidenproteine her, aus denen Fasern, Beschichtungen oder Kosmetikzutaten werden. Das Unternehmen berichtet große Wasser- und CO₂-Einsparungen (Firmenangaben)."], "AMSilk", "Planegg near Munich, Germany", "https://elements.evonik.com/en/articles/1_2026/amsilk.html"),
  a("bio-bdo", "chemicals", "market", ["Bio-based chemicals", "Microbes ferment plant sugars into 1,4-butanediol, a building block for plastics and elastic fibres. A large plant opened in the US in 2025."], ["Biobasierte Chemikalien", "Mikroben vergären Pflanzenzucker zu 1,4-Butandiol, einem Grundstoff für Kunststoffe und elastische Fasern. 2025 ging in den USA eine große Anlage in Betrieb."], "Genomatica / Qore", "USA, Europe", "https://www.chemicalonline.com/doc/world-s-largest-geno-bio-bdo-plant-commences-operations-in-iowa-0001"),
  a("gas-fermentation", "chemicals", "market", ["Fuel from steel-mill gas", "Microbes ferment carbon-rich waste gases into ethanol instead of the gas being burned. Plants run in China, India and Belgium (output figures vary between sources)."], ["Treibstoff aus Stahlwerksgas", "Mikroben vergären kohlenstoffreiche Abgase zu Ethanol, statt dass das Gas verbrannt wird. Anlagen laufen in China, Indien und Belgien (Mengenangaben unterscheiden sich je nach Quelle)."], "LanzaTech / ArcelorMittal Steelanol", "Ghent, Belgium", "https://cordis.europa.eu/article/id/443174-microorganisms-transform-pollution-into-sustainable-fuel"),
  a("plastic-recycling", "environment", "pilot", ["Enzymes that recycle PET", "An engineered enzyme breaks PET plastic back into its building blocks. A first industrial plant in France has been delayed several times."], ["Enzyme, die PET recyceln", "Ein konstruiertes Enzym zerlegt PET-Kunststoff wieder in seine Grundbausteine. Eine erste Industrieanlage in Frankreich hat sich mehrfach verzögert."], "Carbios", "France", "https://live.euronext.com/en/products/equities/company-news/2025-12-18-carbios-maintains-its-commitment-build-longlaville-plant"),
  a("arsenic-sensor", "diagnostics", "research", ["Biosensors for drinking water", "Engineered bacteria or cell-free reactions change colour when they detect arsenic or other contaminants. Mostly demonstrated in research and field trials."], ["Biosensoren für Trinkwasser", "Konstruierte Bakterien oder zellfreie Reaktionen ändern ihre Farbe, wenn sie Arsen oder andere Schadstoffe erkennen. Meist in Forschung und Feldversuchen gezeigt."], "Whole-cell and cell-free sensors", "Worldwide"),
  a("paper-diagnostics", "diagnostics", "pilot", ["Paper-based tests", "Freeze-dried gene circuits on paper detect viruses such as Zika or SARS-CoV-2 cheaply and without a lab."], ["Tests auf Papier", "Gefriergetrocknete Genschaltkreise auf Papier erkennen Viren wie Zika oder SARS-CoV-2 günstig und ohne Labor."], "Cell-free diagnostics", "Worldwide", "https://wyss.harvard.edu/news/synthetic-biology-on-ordinary-paper-results-off-the-page"),
  a("enzymes", "chemicals", "market", ["Industrial enzymes", "Optimised enzymes make detergents work at low temperatures and food processing more efficient. Germany has several specialised companies."], ["Industrieenzyme", "Optimierte Enzyme lassen Waschmittel bei niedrigen Temperaturen wirken und machen Lebensmittelverarbeitung effizienter. In Deutschland gibt es mehrere spezialisierte Firmen."], "BRAIN Biotech, c-LEcta", "Germany"),
];

const faqs: T.Faq[] = [
  {
    slug: "is-synbio-gmo",
    topic: "synbio",
    q: { en: "Is synthetic biology the same as genetic engineering?", de: "Ist Synthetische Biologie dasselbe wie Gentechnik?" },
    a: {
      en: "It builds on genetic engineering but goes further: standardised parts, whole pathways or genomes and many design–test cycles. Legally, most engineered organisms are GMOs and fall under the Genetic Engineering Act.",
      de: "Sie baut auf der Gentechnik auf, geht aber weiter: standardisierte Bausteine, ganze Stoffwechselwege oder Genome und viele Entwurfs- und Testzyklen. Rechtlich sind die meisten konstruierten Organismen GVO und fallen unter das Gentechnikgesetz.",
    },
  },
  {
    slug: "creating-life",
    topic: "synbio",
    q: { en: "Can scientists create life from scratch?", de: "Kann die Forschung Leben aus dem Nichts erschaffen?" },
    a: {
      en: "No. Synthetic genomes have been written and “booted up” in existing cells, and minimal cells have been made by stripping genomes down. Building a living cell entirely from lifeless parts has not been achieved.",
      de: "Nein. Synthetische Genome wurden geschrieben und in existierenden Zellen „hochgefahren“, Minimalzellen entstanden durch Verschlanken von Genomen. Eine lebende Zelle vollständig aus unbelebten Teilen zu bauen, ist bisher nicht gelungen.",
    },
  },
  {
    slug: "escape",
    topic: "safety",
    q: { en: "What happens if an engineered organism escapes from the lab?", de: "Was passiert, wenn ein konstruierter Organismus aus dem Labor entweicht?" },
    a: {
      en: "Most lab strains are weakened and do poorly outside the lab. Containment rules, safety levels and, increasingly, built-in safeguards such as nutrient dependence or kill switches add further layers. Risk is reduced, not zero, which is why work with higher-risk organisms needs permits.",
      de: "Die meisten Laborstämme sind geschwächt und kommen außerhalb des Labors schlecht zurecht. Containment-Regeln, Sicherheitsstufen und zunehmend eingebaute Schutzmechanismen wie Nährstoffabhängigkeit oder Kill-Switches bilden weitere Schichten. Das Risiko sinkt, ist aber nicht null. Deshalb braucht Arbeit mit riskanteren Organismen eine Genehmigung.",
    },
  },
  {
    slug: "who-checks",
    topic: "safety",
    q: { en: "Who checks that research is safe in Germany?", de: "Wer prüft in Deutschland, ob Forschung sicher ist?" },
    a: {
      en: "Authorities of the federal states receive notifications and grant permits for GMO work. The federal ZKBS advises on safety classifications. Each lab names a project leader and a biosafety officer with certified training.",
      de: "Die Behörden der Länder nehmen Anzeigen entgegen und genehmigen gentechnische Arbeiten. Die ZKBS des Bundes berät zur Sicherheitseinstufung. Jedes Labor benennt eine Projektleitung und Beauftragte für die Biologische Sicherheit mit anerkannter Fortbildung.",
    },
  },
  {
    slug: "diy",
    topic: "safety",
    q: { en: "Can anyone do synthetic biology at home?", de: "Kann jede:r zu Hause Synthetische Biologie betreiben?" },
    a: {
      en: "There is a community of hobby and community labs, but in Germany any work with GMOs requires a registered facility and qualified staff. DNA suppliers screen orders and verify customers.",
      de: "Es gibt eine Community von Hobby- und Gemeinschaftslaboren, aber in Deutschland erfordert jede Arbeit mit GVO eine angemeldete Anlage und qualifiziertes Personal. DNA-Anbieter prüfen Bestellungen und ihre Kundschaft.",
    },
  },
  {
    slug: "food-labels",
    topic: "synbio",
    q: { en: "Will I be able to tell if my food was made with synthetic biology?", de: "Erkenne ich, ob mein Essen mit Synthetischer Biologie hergestellt wurde?" },
    a: {
      en: "Food containing or made from GMOs must be labelled in the EU. Under the new rules, from 2028 food from category-1 gene-edited plants will not need a label, but seeds will. Products made by fermentation are assessed case by case.",
      de: "Lebensmittel, die GVO enthalten oder daraus bestehen, müssen in der EU gekennzeichnet werden. Nach den neuen Regeln brauchen Lebensmittel aus genomeditierten Pflanzen der Kategorie 1 ab 2028 keine Kennzeichnung, das Saatgut aber schon. Fermentationsprodukte werden im Einzelfall bewertet.",
    },
  },
  {
    slug: "how-to-start",
    topic: "synbio",
    q: { en: "How can I get into synthetic biology?", de: "Wie steige ich in die Synthetische Biologie ein?" },
    a: {
      en: "Join an iGEM team, look for internships in synbio labs (see our Atlas), choose a master's programme with a synbio focus, or get active in GASB, where you meet people at every career stage.",
      de: "Mach bei einem iGEM-Team mit, such dir ein Praktikum in einem SynBio-Labor (siehe unseren Atlas), wähle einen Masterstudiengang mit SynBio-Schwerpunkt oder werde aktiv bei der GASB, wo du Menschen in jeder Karrierephase triffst.",
    },
  },
];

const q = (slug: string, verdict: T.QuizItem["verdict"], en: [string, string], de: [string, string], source?: string): T.QuizItem => ({
  slug,
  verdict,
  statement: { en: en[0], de: de[0] },
  explanation: { en: en[1], de: de[1] },
  source,
});

const quiz: T.QuizItem[] = [
  q("life-from-scratch", "myth", ["Scientists have already created life from scratch.", "Researchers have written whole genomes and transplanted them into existing cells, and they have stripped cells down to minimal genomes. No one has yet built a living cell entirely from lifeless parts. Even the minimal cell has 149 genes whose function is unknown."], ["Forschende haben bereits Leben aus dem Nichts erschaffen.", "Forschende haben ganze Genome geschrieben und in existierende Zellen übertragen und Zellen auf Minimalgenome reduziert. Eine lebende Zelle vollständig aus unbelebten Teilen hat noch niemand gebaut. Selbst die Minimalzelle hat 149 Gene mit unbekannter Funktion."], "https://pubmed.ncbi.nlm.nih.gov/27013737/"),
  q("just-gm-food", "myth", ["Synthetic biology is just another name for GM food.", "Most applications today are in medicine, chemicals, materials and diagnostics, often in closed fermenters. Food is one area among many."], ["Synthetische Biologie ist nur ein anderes Wort für Gentechnik-Essen.", "Die meisten Anwendungen liegen heute in Medizin, Chemie, Materialien und Diagnostik, oft in geschlossenen Fermentern. Lebensmittel sind ein Bereich unter vielen."]),
  q("insulin-old", "fact", ["You may already have benefited from it.", "Insulin made by engineered microbes has been on the market since 1982, mRNA vaccines since 2020, and many detergent and food enzymes come from optimised microbes."], ["Vielleicht hast du schon davon profitiert.", "Insulin aus konstruierten Mikroben ist seit 1982 auf dem Markt, mRNA-Impfstoffe seit 2020, und viele Enzyme in Waschmitteln und Lebensmitteln stammen aus optimierten Mikroben."]),
  q("unregulated", "myth", ["Synthetic biology is unregulated in Germany.", "Every lab working with GMOs must notify or obtain a permit under the Genetic Engineering Act, with trained project leaders and biosafety officers. Release and sale need EU authorisation."], ["Synthetische Biologie ist in Deutschland unreguliert.", "Jedes Labor, das mit GVO arbeitet, muss nach dem Gentechnikgesetz anzeigen oder eine Genehmigung einholen, mit geschulten Projektleitungen und Beauftragten für Biologische Sicherheit. Freisetzung und Verkauf brauchen eine EU-Zulassung."], "https://www.gesetze-im-internet.de/gentg/__7.html"),
  q("ai-changes", "fact", ["AI is changing how biology is engineered.", "AI predicts protein structures, designs new proteins and suggests better DNA designs. Germany's biosafety committee named AI-based methods as the main driver of synthetic biology in 2026."], ["KI verändert, wie Biologie konstruiert wird.", "KI sagt Proteinstrukturen voraus, entwirft neue Proteine und schlägt bessere DNA-Entwürfe vor. Die ZKBS benannte 2026 KI-gestützte Methoden als wichtigsten Treiber der Synthetischen Biologie."], "https://zkbs-online.de/service/fachmeldungen/2026/4-monitoringbericht-zur-synthetischen-biologie"),
  q("lego", "nuance", ["Building with DNA works like building with Lego.", "Standard parts make design easier, which is the useful part of the comparison. But genetic parts influence each other, compete for the cell's resources and can mutate. Many designs need several rounds of testing."], ["Bauen mit DNA funktioniert wie Bauen mit Lego.", "Standardbausteine erleichtern den Entwurf, das stimmt an dem Vergleich. Aber genetische Bausteine beeinflussen sich gegenseitig, konkurrieren um die Ressourcen der Zelle und können mutieren. Viele Entwürfe brauchen mehrere Testrunden."]),
  q("escape-zero", "nuance", ["Built-in safety switches make escape impossible.", "Nutrient dependence, kill switches and genetic firewalls strongly reduce the chance that an organism survives outside the lab, but no single method is perfect. That is why they are combined with lab rules and oversight."], ["Eingebaute Sicherheitsschalter machen ein Entweichen unmöglich.", "Nährstoffabhängigkeit, Kill-Switches und genetische Firewalls senken die Chance stark, dass ein Organismus außerhalb des Labors überlebt, aber keine einzelne Methode ist perfekt. Deshalb werden sie mit Laborregeln und Aufsicht kombiniert."]),
  q("germany-strong", "fact", ["Germany is strong in synthetic biology.", "Germany has major research centres such as SYNMIKRO in Marburg and TU Darmstadt's Centre for Synthetic Biology, four member biofoundries of the global alliance and one of the best iGEM records in the world."], ["Deutschland ist stark in der Synthetischen Biologie.", "Deutschland hat große Forschungszentren wie SYNMIKRO in Marburg und das Centre for Synthetic Biology der TU Darmstadt, vier Biofoundries in der globalen Allianz und eine der besten iGEM-Bilanzen weltweit."]),
];

export const guide: T.Snapshot["guide"] = {
  chapters: [...chapters1to5, ...chapters6to10].sort((x, y) => x.order - y.order),
  glossary: glossary.sort((x, y) => x.term.en.localeCompare(y.term.en)),
  milestones,
  applications,
  faqs,
  quiz,
};
