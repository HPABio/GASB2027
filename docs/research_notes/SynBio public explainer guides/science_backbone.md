# Science Backbone for an Interactive "What is SynBio?" Guide

> Scope note: This file is the fact-checked scientific content backbone for an original public explainer. It deliberately does NOT catalogue other organizations' websites and does NOT cover German/EU regulation in depth (other researchers own those). Biosecurity appears only at the level of public-policy facts and standard misconception-answering.
>
> Method/accuracy note: In this cloud session, WebSearch worked but WebFetch was blocked by network settings for most primary-source hosts (genome.gov, blog.igem.org, rob-carlson's site, en.wikipedia.org, web.archive.org all failed to resolve). So many numbers below come from WebSearch's synthesized answers citing those pages, not from directly fetched pages. Where a specific figure could not be pinned to a directly-read primary source, it is flagged. For several canonical foundational milestones (1953–2000) I provide the standard primary-literature reference (author/journal/year) rather than a freshly-fetched URL, and say so. Writer should treat flagged numbers as "verify against the live primary page before publishing."

---

## Key Question 1: Core concepts and how to explain them accurately

### Takeaway
Synthetic biology applies engineering principles (standardization, abstraction, modularity, design cycles) to biology: treating DNA sequences as reusable "parts," composing them into circuits and pathways, and running a Design–Build–Test–Learn loop accelerated by cheap DNA reading/writing, automation (biofoundries) and AI. All of the subtopics below are genuine, visualizable concepts; the definitions here are written in-house.

### Cited Findings
- The field is routinely framed as "the biotechnological equivalent of Moore's law" territory — engineering biology with falling costs of DNA reading and writing — a framing anchored by the Carlson/sequencing cost curves (see Q3) — [Wikipedia: Carlson curve, via WebSearch](https://en.wikipedia.org/wiki/Carlson_curve)
- **Design–Build–Test–Learn (DBTL)** is the accepted engineering cycle for the field; minimal/synthetic-genome work (JCVI-syn3.0) was explicitly produced through iterated "design, synthesis, and testing" cycles — "Three cycles of design, synthesis, and testing, with retention of quasi-essential genes, produced JCVI-syn3.0" — [Hutchison et al., Science 2016 (abstract via PubMed)](https://pubmed.ncbi.nlm.nih.gov/27013737/)
- **Protein design by AI** is now a mainstream chassis-independent tool: RFdiffusion (RoseTTAFold Diffusion) designs de novo protein backbones for binders, symmetric oligomers, enzyme active-site scaffolding, etc.; a designed anti-influenza-haemagglutinin binder's cryo-EM structure was "nearly identical to the design model" — [Watson et al., Nature 2023, doi:10.1038/s41586-023-06415-8 (Baker lab PDF)](https://www.bakerlab.org/wp-content/uploads/2023/07/s41586-023-06415-8_reference.pdf); [IPD announcement](https://www.ipd.uw.edu/2023/07/ai-tools-are-designing-entirely-new-proteins-that-could-transform-medicine)
- **Genome language models** now sit alongside protein models: Evo 2 (Arc Institute + NVIDIA, Feb 2025 preprint) was trained on ~9.3 trillion DNA base pairs across all domains of life, comes in 7B and 40B parameter sizes with a 1-million-token context window, predicts variant effects (~90% accuracy judging BRCA1 variants) and can generate genome-scale sequences — [Arc Institute Evo 2 manuscript](https://arcinstitute.org/manuscripts/Evo2.pdf); [Arc news](https://arcinstitute.org/news/evo2); [NVIDIA blog](https://blogs.nvidia.com/?p=77883)
- **Minimal cell / chassis** reality check: the smallest autonomously replicating engineered cell, JCVI-syn3.0, has 531 kb and 473 genes — "smaller than that of any autonomously replicating cell found in nature" — and still contains 149 genes of unknown function; doubling time ~180 min (≈3× slower than syn1.0) — [Hutchison et al., Science 2016](https://pubmed.ncbi.nlm.nih.gov/27013737/); [JCVI](https://www.jcvi.org/research/first-minimal-synthetic-bacterial-cell)

### In-house explanations (write in these words; all original)
These are the concept definitions for the guide's modules. They are my own wording, grounded in the field as described by the cited sources above and in Q2.

- **Central dogma (intro level):** Cells store instructions in DNA. To use a gene, the cell first copies it into a short working message (RNA) — transcription — and then reads that message to string together amino acids into a protein — translation. Proteins do most of the cell's work. SynBio mostly works by deciding which proteins a cell makes, when, and how much. (Caveat for accuracy: the guide should say "most genes," since some genes' final product is RNA itself, and note that information can also flow RNA→DNA via reverse transcriptase — avoid the myth that the dogma is a strict one-way law with no exceptions.)
- **Genetic "parts":** A **promoter** is the on-switch/volume dial that tells the cell where and how strongly to start transcribing. A **ribosome binding site (RBS)** sets how efficiently the message is translated into protein (tunes output level). A **coding sequence (CDS)** is the gene body that specifies the protein. A **terminator** is the stop sign that ends transcription. Chaining promoter + RBS + CDS + terminator makes a working expression unit.
- **Abstraction hierarchy:** **Parts** (single functional DNA pieces) combine into **devices** (parts that together do one job, e.g., a sensor that turns a gene on in response to a chemical), devices combine into **systems** (multiple devices coordinated, e.g., a circuit that counts or oscillates), and all of it runs inside a **chassis** (the host cell or cell-free extract that supplies the machinery). The point of the hierarchy is that you can reason at one level without re-deriving the one below — like using a function without rereading its source.
- **Genetic circuits:** engineered gene networks that process information.
  - *Toggle switch* — a two-gene mutual-repression circuit that flips between two stable states and stays put (memory).
  - *Oscillator / repressilator* — genes that repress each other in a ring so expression rises and falls rhythmically (a biological clock).
  - *Logic gates* — circuits whose output gene turns on only for specific input combinations (AND, OR, NOT, NAND…).
  - *Biosensors* — a sensing part (often a responsive promoter or receptor) wired to a reporter (color, fluorescence, current) so the cell signals when a target molecule is present.
- **Chassis organisms** (hosts commonly engineered): *Escherichia coli* (workhorse bacterium, fast, best-characterized); *Bacillus subtilis* (secretes proteins well, food-grade); *Saccharomyces cerevisiae* (baker's yeast; a eukaryote good for complex pathways and proteins needing folding/modification); *Pseudomonas putida* (robust, tolerates harsh chemistry, good for environmental/chemical work); *Vibrio natriegens* (one of the fastest-growing known bacteria, emerging fast-production chassis); *CHO cells* (Chinese hamster ovary; the industry standard for making therapeutic antibodies and other human-like proteins); *plants* (whole-organism chassis for agriculture and molecular farming); *cell-free systems* (no living cell — see below).
- **DNA reading/writing/editing toolkit:** *Sequencing* = reading DNA (Sanger method, then massively parallel "next-generation" sequencing). *Synthesis* = writing DNA from scratch chemically. *Assembly* = stitching DNA pieces together — **Gibson assembly** (seamless, overlap-based, one-tube) and **Golden Gate** (uses type IIS enzymes to cut outside their recognition site, enabling scar-free modular, reusable part libraries). *Editing* = changing DNA in a living genome — **CRISPR-Cas9** (programmable cut at a site specified by a guide RNA), **base editing** (chemically converts one DNA letter to another without a double-strand break), **prime editing** (writes short new sequences using a guide that also carries the template).
- **Directed evolution:** instead of designing a protein rationally, you make many random variants, select the ones that perform best, and repeat — breeding molecules in the lab (the 2018 Chemistry Nobel; see Q2).
- **Metabolic engineering:** rewiring a cell's chemical reaction network so it over-produces a target molecule (drug, fuel, flavor) — e.g., the artemisinin and 1,4-butanediol pathways in Q4.
- **Bottom-up synthetic cells:** building cell-like systems from molecular components (membranes, DNA, enzymes) rather than modifying an existing cell — aiming to understand and recreate the minimal requirements for life.
- **Xenobiology / expanded genetic codes:** extending life's chemistry beyond the natural 4 DNA letters / 20 amino acids — e.g., unnatural base pairs or recoded genomes that free up codons to add new amino acids (see Malyshev 2014 and Syn61 in Q2). Also underpins "genetic firewalls" for biocontainment (Q5).
- **Cell-free systems:** reactions run in a cell extract or reconstituted mix containing the transcription/translation machinery but no living, dividing cell. Fast, controllable, safe, and freeze-dryable onto paper for field diagnostics.
- **Engineered living materials:** materials grown by (and sometimes kept alive within) engineered organisms — e.g., microbial spider silk, mycelium leather, living building materials.
- **DNA data storage:** encoding digital information (files) as sequences of DNA bases — extremely dense and long-lived, but currently expensive to write and slow to read.

### Inferences
- Every Q1 concept maps naturally to an interactive module: central dogma as an animated DNA→RNA→protein flow; parts as drag-and-drop blocks (promoter/RBS/CDS/terminator); abstraction hierarchy as nested zoom; circuits as toggles/oscillators the user can "run"; DBTL as a looping diagram; chassis as a comparison gallery; cost curves as sliders over time.
- The field's honest framing for a public guide is "engineering applied to biology, enabled by cheap DNA reading/writing + automation + AI," which is accurate and avoids hype.

### Gaps
- ESM/ESMFold (Meta's protein language models) could not be directly sourced this session — searches on RFdiffusion did not surface ESM. Writer should cite Lin et al., Science 2023 (ESMFold / ESM-2) separately.
- AlphaFold's role as a chassis-independent design enabler is covered in Q2, but the exact AlphaFold2 paper citation should be confirmed against Nature (Jumper et al. 2021).

---

## Key Question 2: Dated timeline of milestones with citations

### Takeaway
A defensible timeline runs from the 1953 DNA structure through the 2024 Chemistry Nobel for protein design/structure prediction and 2025 completions (synthetic yeast genome, first bespoke base-editing therapy). The recent entries (2023–2025) are freshly verified below; several classic entries (1953–2000) are given with their standard primary citations, which I did not re-fetch this session and which the writer should confirm against the journals before publishing.

### Cited Findings — freshly verified this session (2006–2025)
- **2006 — Artemisinic acid in engineered yeast.** "Production of the antimalarial drug precursor artemisinic acid in engineered yeast," Ro, D.-K. et al., *Nature* 440, 940–943 (2006); identified the P450 (CYP71AV1) that oxidizes amorphadiene — [via WebSearch summary of the paper + Springer/Nature coverage](https://link.springer.com/article/10.1038/nrmicro3240)
- **2013 — High-titer semi-synthetic artemisinin.** Paddon, C. J. et al., *Nature* (2013): reached ~25 g/L artemisinic acid in fermentation (vs ~1.6 g/L earlier) and a non-photochemical chemical conversion route; strain licensed to Sanofi, commercial production launched April 2013 — [ScienceDaily coverage](https://www.sciencedaily.com/releases/2013/04/130411075659.htm); [PATH summary](https://media.path.org/documents/DRG_ssart_pos.pdf)
- **2010 — First synthetic cell, JCVI-syn1.0.** *M. mycoides* JCVI-syn1.0: 1.08 million base pairs, 901 genes — a chemically synthesized genome booted in a recipient cell (Gibson et al., *Science* 2010) — [JCVI](https://www.jcvi.org/research/first-minimal-synthetic-bacterial-cell); [Hutchison 2016 context, PubMed](https://pubmed.ncbi.nlm.nih.gov/27013737/)
- **2016 — Minimal cell JCVI-syn3.0.** 531 kb, 473 genes, "smaller than any autonomously replicating cell found in nature," 149 genes of unknown function, doubling ~180 min — Hutchison, C. A. et al., *Science* 351 (2016) — [PubMed](https://pubmed.ncbi.nlm.nih.gov/27013737/); [Scientific American](https://www.scientificamerican.com/article/scientists-synthesize-bacteria-with-smallest-genome-yet/)
- **2019 — Fully recoded E. coli, Syn61.** "Total synthesis of Escherichia coli with a recoded genome," Fredens, J. et al., *Nature* 569, 514 (2019): recoded 18,214 codons to a 61-codon genome (replaced serine codons TCG/TCA and stop codon TAG), 4-Mb genome, cells grow slightly slower and are slightly longer; GenBank CP040347.1 — [Caltech record](https://authors.library.caltech.edu/95595); [MRC-LMB news](https://www2.mrc-lmb.cam.ac.uk/?p=14750); [ADS abstract](https://ui.adsabs.harvard.edu/abs/2019Natur.569..514F)
- **2023 (Nov 16) — First CRISPR therapy approved (UK/MHRA).** Casgevy (exagamglogene autotemcel), Vertex + CRISPR Therapeutics, for sickle cell disease and transfusion-dependent beta-thalassemia, patients ≥12; "world's first regulatory approval of a CRISPR-based gene-edited therapy." Trial results: 28/29 sickle-cell patients free of severe pain crises; 39/42 beta-thalassaemia patients transfusion-free ≥1 year — [Imperial College](https://www.imperial.ac.uk/news/249536/uk-approves-world-first-gene-editing-treatment-blood/); [Scientific American](https://www.scientificamerican.com/article/u-k-becomes-first-country-to-approve-a-crispr-disease-treatment/)
- **2023 (Dec 8) — FDA approves Casgevy and Lyfgenia for sickle cell.** Casgevy = "first FDA-approved therapy utilizing CRISPR/Cas9"; Lyfgenia (bluebird bio) uses a lentiviral vector and carries a boxed warning for blood-cancer risk; both for patients ≥12 — [ASGCT](https://asgct.org/publications/news/december-2023/fda-approves-u-s-first-crispr-edited-gene-therapy); [Pharmacy Times](https://www.pharmacytimes.com/view/fda-approves-casgevy-lyfgenia-for-the-treatment-of-sickle-cell-disease)
- **2024 (Oct 9) — Nobel Prize in Chemistry.** One half to David Baker "for computational protein design"; other half to Demis Hassabis and John Jumper "for protein structure prediction" (AlphaFold2, presented 2020, used by >2 million people in 190 countries). Prize 11 million SEK — [Nobel press release](https://www.nobelprize.org/prizes/chemistry/2024/press-release/)
- **2024 (Dec) — "Mirror life" risk warning.** A *Science* policy perspective (lead voices incl. Kate Adamala) plus a ~300-page technical report argued mirror bacteria should not be created absent evidence they are safe; concerns include immune evasion, antibiotic resistance, ecological risk; authors stress no imminent threat and large technical hurdles (likely ≥a decade away) — [Scientific American](https://www.scientificamerican.com/article/creating-mirror-life-could-be-disastrous-scientists-warn/); [The Scientist](https://www.the-scientist.com/mirror-bacteria-research-poses-significant-risks-dozens-of-scientists-warn-72419)
- **2025 (Feb) — Evo 2 genome foundation model.** Arc Institute + NVIDIA; trained on ~9.3 trillion bp across all domains of life; 7B/40B params, 1M-token context — [Arc manuscript](https://arcinstitute.org/manuscripts/Evo2.pdf); [Arc news](https://arcinstitute.org/news/evo2)
- **2025 (May 15) — First personalized in-vivo base-editing therapy ("baby KJ").** Musunuru et al., *NEJM* (doi:10.1056/NEJMoa2504747): a bespoke base editor delivered by lipid nanoparticles to the liver to correct an infant's specific CPS1 (urea-cycle) mutation; designed/manufactured within ~6 months; 3 doses by April 2025, no serious side effects, reduced nitrogen-scavenger medication and increased protein tolerance; longer follow-up still needed — [Penn Medicine](https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy); [Scientific American](https://www.scientificamerican.com/article/first-personalized-crispr-treatment-gives-baby-new-lease-on-life/)
- **2025 (Jan) — Synthetic yeast genome (Sc2.0) completed.** Final synthetic chromosome synXVI (903 kb) reported in *Nature Communications*, ~20 Jan 2025; the project redesigned all 16 chromosomes (recoded stop codons, watermarks, removed "junk" DNA, added a tRNA neochromosome), drawing on 200+ researchers across 10+ institutions; CRISPR-based debugging fixed growth defects — [ScienceDaily](https://sciencedaily.com/releases/2025/01/250122125522.htm); [EurekAlert](https://www.eurekalert.org/news-releases/1071287); [Technology Networks](https://www.technologynetworks.com/genomics/news/scientists-complete-the-worlds-first-synthetic-yeast-genome-395294)
- **2025 (Dec) — Sc2.0 "lessons" paper.** "Building synthetic chromosomes one yeast at a time," *Nature Biotechnology*, published 11 Dec 2025 — [Macquarie Lighthouse](https://lighthouse.mq.edu.au/article/december-2025/hitchhikers-guide-to-building-life-from-the-genome-up)
- **2023 — RFdiffusion** de novo protein design method published (Watson et al., *Nature* 2023) — [Baker lab PDF](https://www.bakerlab.org/wp-content/uploads/2023/07/s41586-023-06415-8_reference.pdf) (listed here because it belongs on the timeline alongside AlphaFold2)

### Cited Findings — classic milestones (standard primary citations; NOT re-fetched this session — verify URLs/DOIs against the journals before publishing)
These are well-established canonical references. I did not open the original papers this session (WebFetch was blocked), so I give the reference rather than a fetched URL. The writer should confirm each.
- **1953 — Structure of DNA.** Watson J.D. & Crick F.H.C., *Nature* 171, 737–738 (1953). *(standard reference; not re-fetched)*
- **1961 — lac operon / gene regulation.** Jacob F. & Monod J., *J. Mol. Biol.* 3, 318–356 (1961). *(standard reference; not re-fetched)*
- **1973 — Recombinant DNA.** Cohen, Chang, Boyer & Helling, *PNAS* 70, 3240–3244 (1973). *(standard reference; not re-fetched)*
- **1977 — Sanger sequencing.** Sanger, Nicklen & Coulson, *PNAS* 74, 5463 (1977). *(standard reference; not re-fetched)*
- **1978/1982 — Recombinant human insulin.** Genentech produced human insulin in *E. coli* (1978); marketed as Humulin after FDA approval in 1982. *(widely documented; not re-fetched — verify exact dates)*
- **1983 — PCR.** Conceived by Kary Mullis at Cetus (published 1985/1986; Mullis shared 1993 Chemistry Nobel). *(standard; not re-fetched — note the 1983 "conception" vs 1985 publication distinction)*
- **2000 — Toggle switch.** Gardner, Cantor & Collins, "Construction of a genetic toggle switch in Escherichia coli," *Nature* 403, 339–342 (2000). *(standard; not re-fetched)*
- **2000 — Repressilator.** Elowitz & Leibler, "A synthetic oscillatory network of transcriptional regulators," *Nature* 403, 335–338 (2000). *(standard; not re-fetched)*
- **2003 — BioBricks / Registry of Standard Biological Parts** founded at MIT (Knight, Endy et al.). *(standard; not re-fetched)*
- **2003/2004 — iGEM.** Grew out of a Jan 2003 MIT Independent Activities Period course; first intercollegiate competition in 2004 with 5 teams (see Q3 for team-count series). SB1.0, the first international synthetic biology conference, was held at MIT in 2004. *(team count verified in Q3; founding year framing standard)*
- **2008 — Synthetic M. genitalium genome.** Gibson et al. (JCVI), *Science* 2008 — chemical synthesis & assembly of the *Mycoplasma genitalium* genome. *(standard; not re-fetched)*
- **2012 — CRISPR-Cas9 as a programmable tool.** Jinek, Chylinski, Fonfara, Hauer, Doudna & Charpentier, *Science* 337, 816 (2012). *(standard; not re-fetched)*
- **2014 — Unnatural base pair in a living cell.** Malyshev et al., *Nature* 509, 385 (2014) — semi-synthetic organism stably propagating an expanded 6-letter genetic alphabet (Romesberg lab). *(standard; not re-fetched)*
- **2018 — Nobel Prize in Chemistry.** Frances Arnold (directed evolution of enzymes); George Smith & Gregory Winter (phage display of peptides/antibodies). *(standard; not re-fetched — Nobel pages are authoritative)*
- **2020 — Nobel Prize in Chemistry.** Emmanuelle Charpentier & Jennifer Doudna "for the development of a method for genome editing" (CRISPR-Cas9). *(standard; not re-fetched)*
- **2020 — mRNA COVID-19 vaccines authorized** (BioNTech/Pfizer and Moderna; first EUAs Dec 2020). *(widely documented; not re-fetched)*
- **2021 — AlphaFold2 paper.** Jumper et al., "Highly accurate protein structure prediction with AlphaFold," *Nature* 596, 583 (2021). *(standard; not re-fetched — corroborated by the 2024 Nobel release above)*
- **2023 — Sc2.0 papers** in *Cell* / *Cell Genomics* (Nov 2023) reported multiple synthetic chromosomes; project completion status is the Jan 2025 synXVI paper above. *(2023 Cell package widely reported; the 2025 completion is freshly verified above)*

### Inferences
- A clean interactive timeline can split into three eras: foundations (1953–1983), the engineering turn (2000 toggle/repressilator → 2003 BioBricks/iGEM → 2010 synthetic cell), and the AI/therapeutic era (2012 CRISPR → 2020 Nobel/mRNA → 2021 AlphaFold2 → 2023 Casgevy → 2024 Nobel → 2025 bespoke editing + synthetic yeast).
- "2003 vs 2004 iGEM" and "1983 vs 1985 PCR" are exactly the kind of date nuance the guide should present carefully (conception vs first competition / publication).

### Gaps
- Could not re-fetch the original journal pages for the 1953–2021 classics this session (WebFetch blocked). The references are standard, but the writer should confirm each DOI/URL and exact dates (especially insulin 1978/1982, PCR 1983/1985, and the 2023 Cell/Cell Genomics Sc2.0 author lists).
- Exact AlphaFold2 citation corroborated only indirectly (via the 2024 Nobel release); confirm Jumper et al. 2021 directly.

---

## Key Question 3: Quantitative "wow" facts for data visualization

### Takeaway
The strongest visual is the genome-sequencing cost crash (~$100M in 2001 → ~$1,000 by ~2022), which outpaced Moore's law; iGEM team growth (5 in 2004 → 400+ in 2024/2025) is a clean adoption curve; the McKinsey "up to 60% of physical inputs" figure is the headline bioeconomy stat. Exact per-year dollar values from NHGRI and current per-base synthesis prices from Carlson could not be directly fetched this session and must be pulled from the live pages before charting.

### Cited Findings
- **Sequencing cost per (human-sized) genome:** starts at "roughly 100 million USD per genome" in ~Aug 2001 and "descends from $100 million to $1000 from 2001–2022," with an exponential drop until ~2012 then slower declines; NHGRI assumes a 3,000-Mb genome and counts production costs (labor, reagents, data submission) but excludes downstream analysis — [NHGRI DNA Sequencing Costs, via WebSearch](https://www.genome.gov/about-genomics/fact-sheets/dna-sequencing-costs-data)
- **First human genome cost (one-off, historical):** NHGRI estimates ~$300 million worldwide for the initial draft (NIH ~50–60% of that), plus ~$150 million to go from draft to finished sequence — [NHGRI, via WebSearch](https://www.genome.gov/about-genomics/fact-sheets/sequencing-human-genome-cost)
- **NHGRI caveat (important for honesty in the viz):** NHGRI says no single cost figure means the same thing to everyone, because institutions account for costs differently, and the data "do not capture all of the costs" of the program — [NHGRI, via WebSearch](https://www.genome.gov/about-genomics/fact-sheets/dna-sequencing-costs-data)
- **DNA synthesis cost (Carlson curves):** historically the price per base of synthetic DNA fell about as fast as demand grew; a 2014 GenScript IPO data point put gene synthesis at ~$0.34/bp (Carlson estimated ~$0.17/base linear if duplex); longer gBlock fragments quoted as low as ~$0.15/base; oligo cost is now largely independent of length; synthesis *productivity* data effectively stops ~2008 (no new instruments released) — [SynBioBeta, via WebSearch](https://www.synbiobeta.com/read/time-for-new-dna-synthesis-and-sequencing-cost-curves); [synthesis.cc](https://synthesis.cc/synthesis/2022/10/dna-synthesis-cost-data)
- **iGEM team counts (adoption curve):** 2004 = 5 teams (31 participants); 2005 = 13; 2006 = 32; 2007 = 54; 2008 = 84 (one source 88); 2009 = 112–113; 2010 = 128–130; 2014 = 245; 2016 = 272–300 (sources differ); 2019 = 353; 2021 = ~350; 2024 = 400+ — [old.igem.org Previous Competitions + 2010 archive + iGEM blog, via WebSearch](https://old.igem.org/Previous_Competitions)
- **iGEM 2025 (Grand Jamboree, Paris, Oct 28–31):** "more than 400 teams" (Univ. Ottawa; Canadian biosecurity centre), Univ. Oslo says "more than 420 teams registered" and ~5,000 onsite attendees — [Univ. Ottawa](https://www.uottawa.ca/en/news-all/igem-uottawa-wins-big-2025-grand-jamboree-paris); [Univ. Oslo](https://www.mn.uio.no/ibv/english/about/news-and-events/news/2025/igem-gold.html)
- **Bioeconomy headline (McKinsey "Bio Revolution," May 2020):** "as much as 60 percent of the physical inputs to the global economy could, in principle, be produced biologically"; ~400 use cases with direct economic impact of up to $4 trillion/year over the next 10–20 years, most outside human health; ~70% of potential impact hinges on public attitudes and governance — [McKinsey Global Institute](https://www.mckinsey.com/industries/life-sciences/our-insights/the-bio-revolution-innovations-transforming-economies-societies-and-our-lives)
- **Minimal-genome size facts (good for a "how small can life be" viz):** syn1.0 = 1.08 Mb / 901 genes; syn3.0 = 531 kb / 473 genes — [JCVI](https://www.jcvi.org/research/first-minimal-synthetic-bacterial-cell); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27013737/)
- **Length of synthesized genomes over time (viz series):** M. genitalium ~580 kb (2008) → M. mycoides syn1.0 1.08 Mb (2010) → E. coli Syn61 4 Mb (2019) → S. cerevisiae ~12 Mb across 16 synthetic chromosomes (Sc2.0, completed 2025) — [Fredens 2019](https://authors.library.caltech.edu/95595); [Sc2.0 coverage](https://www.technologynetworks.com/genomics/news/scientists-complete-the-worlds-first-synthetic-yeast-genome-395294)

### Inferences
- Best "wow" chart: log-scale sequencing cost 2001→present with the Moore's-law line overlaid — the gap below Moore's law is the punchline.
- A second strong chart: synthesized-genome length over time (0.58 → 1.08 → 4 → ~12 Mb) as a stepped timeline tied to Q2 milestones.
- iGEM team growth pairs naturally with a world map (geographic spread) since 2025 drew teams globally with ~5,000 attendees.

### Gaps
- **Exact NHGRI per-year dollar values** (e.g., the commonly-cited ~$14M in 2006, ~$1,500 in 2015, ~$500–600 in 2021/2022, and sub-$200 "claims") could NOT be confirmed from a directly-fetched NHGRI table this session — genome.gov did not resolve. The "$100M→$1,000, 2001–2022" range is confirmed; the intermediate points and any "$100–200" claim must be read off the live NHGRI data table/figure before charting. Note the "$100 genome" and "$200 genome" marketing claims (e.g., from sequencing-company announcements ~2022–2023) are vendor list-price claims, not NHGRI production costs — keep them clearly separate.
- **Carlson's 2025 updated per-base numbers** could not be fetched (host blocked). Use his live 2025 page for current figures; treat the 2014 $0.34/bp point as dated.
- iGEM counts for 2008–2010 and 2016 conflict between sources (archive vs Wikipedia); use old.igem.org/iGEM's official figures and footnote the discrepancy.
- Number of *approved* synbio/engineering-biology products: no single authoritative count found this session; suggest enumerating concrete approvals (insulin; Casgevy; Lyfgenia; artemisinin; soy leghemoglobin) rather than citing a total.

---

## Key Question 4: Applications with concrete real examples (with maturity level)

### Takeaway
There are solid, citable examples in every sector, several of them European/German, spanning research → pilot → commercial. Medicine and precision fermentation have genuine commercial products; chemicals/materials/environment have a mix of commercial and pilot/under-construction plants (important to label honestly, since several high-profile plants have slipped their timelines).

### Cited Findings — Medicine
- **mRNA vaccines — BioNTech (Mainz, Germany):** BioNTech/Pfizer COVID-19 mRNA vaccine authorized Dec 2020. *(commercial; widely documented — see Q2; BioNTech HQ Mainz is the German hook)* — flagged for direct citation by writer.
- **CRISPR cell therapy — Casgevy:** approved UK Nov 2023, US Dec 2023 for sickle cell / beta-thalassemia; **Lyfgenia** (lentiviral) approved US Dec 2023 — **commercial** — [ASGCT](https://asgct.org/publications/news/december-2023/fda-approves-u-s-first-crispr-edited-gene-therapy)
- **Personalized in-vivo base editing — "baby KJ":** bespoke liver base-editing therapy for a one-off CPS1 mutation, 2025 — **research / first-in-human** (not a marketed product) — [Penn Medicine](https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy)
- **Recombinant insulin:** the original blockbuster synbio-adjacent product (1982) — **commercial, decades old** *(see Q2)*
- **CAR-T cells & engineered phages:** CAR-T is commercial (multiple approved products); engineered/phage therapy is largely compassionate-use/clinical-trial stage — **mixed** *(writer to add specific citations; not freshly sourced this session)*

### Cited Findings — Food & Agriculture
- **Precision fermentation — heme for Impossible Burger (soy leghemoglobin):** produced in genetically engineered *Pichia pastoris* (Komagataella phaffii) whose heme pathway was also boosted; US FDA GRAS "no questions" + color-additive approval July 31, 2019; EFSA found no safety concern at proposed use (EU still needed GMO approval) — **commercial** — [FDA brief](https://www.fda.gov/news-events/fda-brief/fda-brief-fda-approves-soy-leghemoglobin-color-additive); [Health Canada](https://www.canada.ca/en/health-canada/services/food-nutrition/genetically-modified-foods-other-novel-foods/approved-products/soy-leghemoglobin/document.html)
- **Animal-free dairy proteins (precision fermentation):** e.g., Perfect Day whey protein made by engineered fungi — **commercial (US)** *(writer to add a direct Perfect Day/GRAS citation; not freshly sourced this session)*
- **Nitrogen-fixing microbes & NGT (new genomic technique) crops:** active application areas — **pilot/commercial depending on region** *(not freshly sourced this session; flag for citation)*

### Cited Findings — Materials
- **Spider silk — AMSilk (Planegg/Munich area, Germany):** industrial supplier of recombinant silk biopolymers made by engineered bacteria via precision fermentation + AI protein design; products = fibers, yarns, hydrogels, powders; brand partners cited incl. Mercedes-Benz, Airbus; fermentation "uses 97% less water" and claims "up to 90%" CO2 cut (company figures); scale-up via Evonik supply deal (2023) and 21st.BIO partnership (Jan 2024) to move from kilos to tonnes — **pilot → early commercial** — [Evonik Elements](https://elements.evonik.com/en/articles/1_2026/amsilk.html); [just-style](https://www.just-style.com/news/amsilk-21st-bio-to-push-spider-silk-production-to-industrial-heights/)
  - ⚠️ One CB Insights page claims an April 2026 Gilead acquisition of AMSilk for up to $5B — appears in only one, internally-inconsistent source; **do not use without independent confirmation.**
- **Mycelium materials, bio-based nylon precursors:** established application categories — **mixed maturity** *(not freshly sourced this session; flag for citation)*

### Cited Findings — Chemicals & Energy
- **Bio-based 1,4-butanediol (BDO) — Genomatica / "Geno":** single-step fermentation of plant sugars to BDO; tech licensed to Qore (Cargill + HELM JV), sold as QIRA; **world's largest Geno Bio-BDO plant started operations in Eddyville, Iowa, July 2025** ($300M Qore investment); earlier commercial milestones incl. Novamont's first commercial-scale plant; BDO is a ~1.8 billion kg/yr chemical (spandex/PTMEG, PBT, polyurethanes) — **commercial** — [Chemical Online, July 2025](https://www.chemicalonline.com/doc/world-s-largest-geno-bio-bdo-plant-commences-operations-in-iowa-0001); [GlobeNewswire 2021](https://www.globenewswire.com/news-release/2021/06/10/2245284/17500/en/Second-Commercial-Plant-Set-to-be-Powered-by-Genomatica-Technology-for-More-Sustainable-Everyday-Products.html)
- **CO2/gas fermentation — LanzaTech:** engineered microbes ferment waste/industrial gases (not sugar) to ethanol; EU Commission counts six commercial facilities (four China, one India, one Belgium); ArcelorMittal "Steelanol" at Ghent began converting blast-furnace gas in 2023 (EU lists 64,000 t ethanol/yr; ArcelorMittal says 80 million L/yr — sources differ); Porsgrunn, Norway project (24 kt/yr) expected ~2028 — **commercial** (with company-reported emissions claims of 50–70% lower GHG vs conventional fuels) — [CORDIS/EU](https://cordis.europa.eu/article/id/443174-microorganisms-transform-pollution-into-sustainable-fuel); [ArcelorMittal Steelanol](https://belgium.arcelormittal.com/en/steelanol-current-status/)

### Cited Findings — Environment & Diagnostics
- **Plastic-degrading enzymes — Carbios (France):** engineered enzyme (PETase-type) depolymerizes PET; Longlaville plant designed for 50,000 t/yr post-consumer PET, with ~50% of capacity pre-contracted; **timeline repeatedly slipped** — as of Dec 18, 2025, commissioning expected H1 2028 if financing closes by end Q1 2026 (was H2 2027 in Sept 2025); €230M cost, €42.5M public funds secured; offtake deals with Indorama/Michelin (tires) and a Wankai Asia deal (Dec 2025) — **pilot/demonstration; first industrial plant under construction (delayed)** — [Euronext/Carbios Dec 2025](https://live.euronext.com/en/products/equities/company-news/2025-12-18-carbios-maintains-its-commitment-build-longlaville-plant); [Packaging Gateway](https://www.packaging-gateway.com/projects/carbios-pet-biorecycling-plant-longlaville-france/)
- **Biosensors for arsenic; paper-based cell-free sensors; SHERLOCK/DETECTR nucleic-acid diagnostics; DNA data storage:** all genuine application areas suited to interactive modules — **research → early pilot** for most; SHERLOCK/DETECTR reached clinical/EUA use during COVID *(writer to add direct citations; cell-free freeze-dried sensors are the strong "visualizable" diagnostic example)*

### Inferences
- A sector grid (Medicine / Food & Ag / Materials / Chemicals & Energy / Environment & Diagnostics / Data) with a maturity badge (Research · Pilot · Commercial) per example is directly supported by the sourced items above and is honest about status.
- The German/European anchors for the guide are strong: BioNTech (Mainz), AMSilk (Munich area), LanzaTech-ArcelorMittal (Ghent, Belgium), Carbios (France), Genomatica/Qore-Novamont (EU plant).
- Honest labeling matters: Carbios and parts of LanzaTech/AMSilk rely on company-reported figures and have slipped timelines — the guide should mark "company figures" and "under construction."

### Gaps
- Perfect Day (animal-free whey), nitrogen-fixing microbes, mycelium, CAR-T specifics, engineered phages, SHERLOCK/DETECTR, arsenic biosensors: real and well-documented but NOT freshly sourced this session — writer should add one primary citation each.
- Current real-world output of the Ghent Steelanol and Eddyville BDO plants is not independently confirmed (2023/2025 company-era sources) — verify before stating capacities as achieved.

---

## Key Question 5: Common misconceptions & FAQ material (public-policy level)

### Takeaway
The guide can address the standard public questions accurately and calmly. The defensible, sourced points are: synbio overlaps with but is broader than classic GMO; biocontainment strategies (auxotrophy, kill switches, genetic firewalls/recoded genomes) are real and demonstrated; "creating life" is overstated (even the minimal cell has unknown genes and was not built atom-up); and DNA-synthesis screening is a real, active governance mechanism.

### Cited Findings
- **"Is it creating life?" — reality check:** The most-cited "synthetic cell" (syn1.0) largely re-created a natural genome; the minimal cell syn3.0 still has 149 genes of unknown function — i.e., we can build and boot a genome but do not fully understand even a minimal one, so "creating life from scratch" is an overstatement — [PubMed/Science 2016](https://pubmed.ncbi.nlm.nih.gov/27013737/); [JCVI](https://www.jcvi.org/research/first-minimal-synthetic-bacterial-cell)
- **Genetic firewalls (biocontainment via recoded genomes):** recoding an organism's genetic code (as in Syn61) is a real route to organisms that can't easily exchange genes with nature and can be made dependent on synthetic amino acids — the scientific basis for "firewall" containment — [Fredens et al., Nature 2019](https://authors.library.caltech.edu/95595); [MRC-LMB](https://www2.mrc-lmb.cam.ac.uk/?p=14750)
- **"Dangerous if they escape?" — the mirror-life example shows how the field self-governs:** when a speculative hazard (mirror bacteria that could evade immune systems/antibiotics) was identified, ~38 scientists publicly argued the organisms should not be created and the small relevant community largely agreed to pause — an example for the "who decides / precaution" FAQ — [Scientific American](https://www.scientificamerican.com/article/creating-mirror-life-could-be-disastrous-scientists-warn/); [The Scientist](https://www.the-scientist.com/mirror-bacteria-research-poses-significant-risks-dozens-of-scientists-warn-72419)
- **"Who regulates the raw materials?" — DNA synthesis screening:** The International Gene Synthesis Consortium (IGSC) requires member companies to follow its Harmonized Screening Protocol (screen orders against sequences of concern and verify customers). In the US, the White House OSTP released a *Framework for Nucleic Acid Synthesis Screening* on April 29, 2024, tying federal research funding to buying from compliant providers (grace period extended to April 2025), building on HHS baseline guidance from Oct 2023; under Executive Order 14292 (May 5, 2025) agencies were directed to revise/replace the 2024 framework, and a 2026 national policy was in progress — [RAND overview of IGSC](https://www.rand.org/pubs/periodicals/health-quarterly/issues/v12/n1/04.html); [OSTP 2024 framework](https://bidenwhitehouse.archives.gov/ostp/news-updates/2024/04/29/framework-for-nucleic-acid-synthesis-screening); [HHS SynNA guidance 2023](https://aspr.hhs.gov/legal/synna/Documents/SynNA-Guidance-2023.pdf)
- **"Is it the same as GMO?"** — Accurate framing (in-house, grounded in the field): classic genetic modification usually moves one or a few genes between organisms; synthetic biology adds the engineering layer — designing/standardizing parts, writing whole pathways or genomes, and iterating with DBTL. So synbio products are often GMOs in the regulatory sense, but the toolkit and ambition are broader. *(framing; the regulatory specifics are owned by another researcher)*

### Biocontainment strategies to explain (in-house wording, grounded in sourced facts above)
- **Auxotrophy:** engineer the organism so it cannot make a nutrient it needs; it survives only where that nutrient is supplied, so it dies outside the lab/reactor.
- **Kill switches:** genetic circuits that trigger cell death under defined conditions (e.g., absence of a signal, presence of an environmental cue).
- **Genetic firewalls / recoded genomes:** reassign codons or require synthetic (non-natural) amino acids so the organism depends on lab-supplied building blocks and cannot readily share engineered genes with wild organisms (Syn61 is the demonstrated basis).

### Inferences
- The FAQ module can be built as honest Q→A cards: each answer pairs a plain-language reassurance with a concrete, sourced example (minimal cell's unknown genes; recoded-genome firewalls; mirror-life self-restraint; DNA-synthesis screening).
- "DIY bio / can anyone do it?" is best answered by pointing at (a) the real community-lab movement and (b) the screening/biosafety governance that constrains access to synthesis — kept at the factual governance level, not operational detail.

### Gaps
- No single authoritative source was pulled this session for the DIY-bio / community-lab movement or for a clean "GMO vs synbio" regulatory definition (regulation is out of scope by instruction). Writer should add one neutral citation for DIY bio if that card is included.
- Specific kill-switch/auxotrophy demonstration papers (e.g., engineered auxotrophy or "deadman/passcode" kill switches) were not freshly sourced; writer may add a primary citation for one concrete demonstration.

---

## Key Question 6: Glossary (40–60 terms, one-line, in-house definitions)

### Takeaway
Below are 56 terms with original one-line definitions written for a lay-to-curious audience. These are my own wording, consistent with the usage in the sourced material above; they are definitions, not quotations, so no per-line citation is needed (the underlying concepts are supported throughout Q1–Q5).

### Glossary
1. **Synthetic biology** — Designing and building new biological parts, circuits or whole organisms by applying engineering principles to living systems.
2. **Engineering biology** — A near-synonym emphasizing the systematic, iterative design-and-build approach to biology.
3. **DNA** — The molecule that stores a cell's instructions as a sequence of four chemical letters (A, T, G, C).
4. **RNA** — A short-lived working copy of genetic instructions; also a functional molecule in its own right.
5. **Gene** — A stretch of DNA that encodes a product, usually a protein.
6. **Protein** — A molecular machine or building block made by stringing together amino acids according to a gene.
7. **Central dogma** — The usual flow of genetic information: DNA is transcribed to RNA, which is translated to protein.
8. **Transcription** — Copying a gene's DNA into an RNA message.
9. **Translation** — Reading an RNA message to assemble a protein.
10. **Codon** — A group of three DNA/RNA letters that specifies one amino acid or a stop signal.
11. **Genetic code** — The lookup table mapping codons to amino acids, nearly universal across life.
12. **Promoter** — The DNA "on-switch" that sets where and how strongly a gene is transcribed.
13. **Ribosome binding site (RBS)** — The DNA element that tunes how efficiently a message is translated into protein.
14. **Coding sequence (CDS)** — The part of a gene that actually specifies the protein's amino acids.
15. **Terminator** — The DNA "stop sign" that ends transcription.
16. **Part (BioBrick)** — A standardized, reusable piece of DNA with a defined function.
17. **Device** — Several parts combined to perform one task, such as a sensor.
18. **System** — Multiple devices working together to carry out a coordinated behavior.
19. **Chassis** — The host cell or cell-free extract that runs engineered genetic programs.
20. **Abstraction hierarchy** — Organizing biology as parts → devices → systems so engineers can work at one level at a time.
21. **Genetic circuit** — An engineered network of genes that senses inputs and produces defined outputs.
22. **Toggle switch** — A two-gene circuit that locks into one of two stable states, giving cells memory.
23. **Repressilator** — A ring of mutually repressing genes that makes expression oscillate like a clock.
24. **Logic gate (genetic)** — A circuit that turns a gene on only for specific combinations of inputs (AND, OR, NOT).
25. **Biosensor** — An engineered cell or molecule that produces a readable signal when it detects a target substance.
26. **Reporter** — An easily measured output (color, fluorescence, light, current) used to read a circuit's state.
27. **Design–Build–Test–Learn (DBTL)** — The iterative engineering loop at the heart of the field.
28. **Biofoundry** — An automated, robot-driven lab that runs DBTL cycles at high throughput.
29. **DNA sequencing** — Reading the letter order of a DNA molecule.
30. **DNA synthesis** — Chemically writing new DNA from scratch.
31. **DNA assembly** — Stitching DNA fragments together into larger constructs.
32. **Gibson assembly** — A one-tube method that joins DNA pieces seamlessly using overlapping ends.
33. **Golden Gate assembly** — A modular method using special cutting enzymes to build scar-free, reusable part libraries.
34. **CRISPR-Cas9** — A programmable system that cuts DNA at a site chosen by a guide RNA, enabling precise edits.
35. **Guide RNA** — The short RNA that tells a CRISPR protein which DNA sequence to target.
36. **Base editing** — Chemically changing one DNA letter into another without cutting both strands.
37. **Prime editing** — Writing short new DNA sequences at a target site using a guide that carries the template.
38. **Directed evolution** — Breeding molecules by making many variants, selecting the best, and repeating.
39. **Metabolic engineering** — Rewiring a cell's chemistry so it overproduces a desired molecule.
40. **Pathway** — A linked series of enzyme reactions that converts a starting material into a product.
41. **Titer** — How much product a cell culture makes per unit volume (e.g., grams per liter).
42. **Precision fermentation** — Using engineered microbes in fermenters to make specific high-value molecules like proteins.
43. **Protein design** — Creating new proteins computationally rather than copying natural ones.
44. **AlphaFold** — An AI system that predicts a protein's 3-D shape from its amino-acid sequence.
45. **RFdiffusion** — An AI tool that generates brand-new protein shapes to order.
46. **Protein language model (e.g., ESM)** — AI trained on protein sequences that can predict structure and function.
47. **Genome language model (e.g., Evo)** — AI trained on DNA across many species that can read and design genetic sequences.
48. **Minimal cell** — A cell stripped to close to the smallest gene set that still supports independent life.
49. **Synthetic genome** — A genome built from chemically synthesized DNA rather than inherited intact.
50. **Recoded genome** — A genome rewritten to use fewer codons, freeing up genetic "space" for new functions or safety.
51. **Xenobiology** — Biology that uses non-natural building blocks, such as extra DNA letters or amino acids.
52. **Unnatural base pair** — A lab-made DNA letter pair that expands the genetic alphabet beyond A-T and G-C.
53. **Cell-free system** — Biochemical reactions run in a cell extract with no living, dividing cell.
54. **Engineered living material** — A material grown or maintained by engineered organisms, such as microbial silk.
55. **Biocontainment** — Safeguards (auxotrophy, kill switches, genetic firewalls) that stop engineered organisms surviving or spreading outside their intended setting.
56. **DNA synthesis screening** — Checking DNA-synthesis orders against sequences of concern and verifying customers, as a biosecurity measure.

### Inferences
- These 56 terms cover every concept used in Q1–Q5 and can double as hover-tooltips in the interactive guide.

### Gaps
- None material. If the guide needs more, candidates to add later: plasmid, operon, transformation, conjugation, lipid nanoparticle, bioreactor, GRAS, iGEM, bioeconomy.
