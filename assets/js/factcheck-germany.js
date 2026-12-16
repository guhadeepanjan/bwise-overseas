/* ============================================================
   BWise Overseas — Admission Fact Check (Germany)
   All data transcribed from official university sources only
   (university admissions/fees pages, uni-assist, anabin/KMK
   rules as published by the universities themselves).
   Compiled 17 December 2026 from the BWise research files.
   Where an official source publishes no figure, the text says so —
   nothing is estimated or filled in. Fees marked fee: 0 have NO
   officially published figure (see that stream's feeNote) and must
   be excluded from any average. Extra fields (feesNote, feeNote,
   holistic) carry caveats the integrator may render.
   GERMANY FEE CONVENTION: German public universities charge per
   SEMESTER, not per year. The fee figure for each stream is the
   published per-semester charge (tuition where the Land/university
   levies it, plus the semester contribution every student pays)
   multiplied by two semesters, so it can sit beside the annual
   figures of the other country datasets. feesNote states the
   per-semester amounts in every case. Where a university charges
   NO tuition, the fee figure is the semester contribution ONLY —
   it is not a tuition fee, and feesNote says so explicitly.
   ============================================================ */
window.FC_DATA = window.FC_DATA || {};
window.FC_DATA.germany = { rate: 99.03, cur: "EUR", curSymbol: "€", unis: [

/* ================= 1. Technical University of Munich (TUM) ================= */
{
  name: "Technical University of Munich",
  short: "TUM",
  link: "https://www.tum.de/en/studies/fees/tuition",
  living: 0,
  livingNote: "TUM does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — that is a visa requirement, not a TUM cost estimate, so no living figure is used here.",
  english: "Most TUM bachelor's programmes are taught in German: proof of German at DSH-2 level, TestDaF with level 4 in every part, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. A small number of bachelor's programmes are taught in English (for example BSc Aerospace, which additionally requires German at A2 and English at B2). For English-taught programmes TUM's recognised list includes IELTS Academic 6.5, TOEFL iBT 88 and PTE Academic 65. No CBSE/ISC English-mark exemption is published.",
  scholarships: "TUM tuition-waiver scholarships for international students from third countries: merit-based and need-based waivers of the non-EU tuition fee, applied for in published windows (bachelor's, need-based: 15 May – 15 July for the winter semester). TUM also publishes one-time study grants of €500 to €1,800 per semester for international students in financial need. Deutschlandstipendium (€300 a month, merit-based, open to all nationalities) is awarded at TUM. No scholarship is automatic — each has its own application and deadline on tum.de.",
  feesNote: "TUM is the exception among large German public universities: since winter semester 2024/25 it charges tuition to newly enrolling students from non-EU/EEA countries — usually €2,000 or €3,000 PER SEMESTER for bachelor's programmes, set per programme (TUM's own tuition page). From winter semester 2027/28 the rates rise to €2,300 or €3,400 per semester. On top, every student pays the student union (semester) fee — €97 per semester at the Munich, Garching, Weihenstephan and Heilbronn campuses (summer semester 2026). Fee figures below use the €2,000 per-semester rate: (€2,000 + €97) × 2 semesters = €4,194 a year. Check the programme page on tum.de for the exact rate for your programme.",
  holistic: "No personal statement or recommendation letters. Admission is by qualification and grade: many TUM bachelor's programmes run a two-stage aptitude assessment (Eignungsverfahren) that scores the HZB grade and, for some programmes, a test or interview. Applicants with a foreign school certificate need a uni-assist VPD (preliminary review documentation) before applying in TUMonline, and applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Informatics (Computer Science)", fee: 4194, feeNote: "German-taught. Figure = two semesters at TUM's lower published non-EU bachelor's rate (€2,000 tuition + €97 student union fee per semester). TUM publishes €2,000 or €3,000 per semester depending on the programme — confirm the rate on the programme page.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry to a German bachelor's. Routes published for Indian certificates (anabin, applied by TUM via the uni-assist VPD): (1) Studienkolleg (one year) plus the Feststellungsprüfung; (2) one successfully completed year of a bachelor's at a recognised Indian university, for a related subject; (3) a pass in JEE Advanced gives direct subject-restricted entry to technical and natural-science subjects. Since winter 2026/27 routes (1) and (2) require at least 70% in Class 12. APS certificate required. German at DSH-2/TestDaF 4×4 level is required for this German-taught programme.",
      icse: "ISC Class 12 is treated exactly as CBSE in the German anabin rules: no direct entry from Class 12 alone. Same three routes (Studienkolleg + Feststellungsprüfung; one completed year of a bachelor's in India in a related subject; or JEE Advanced for technical/natural-science subjects), the 70% Class 12 threshold for the first two routes since winter 2026/27, APS certificate, uni-assist VPD, and DSH-2/TestDaF-level German for this German-taught programme.",
      ib: "The IB Diploma is a direct university entrance qualification in Germany if the KMK conditions are met: six IB subjects including two languages, Mathematics and at least one natural science, at least one of Mathematics or a science subject at Higher Level, and the diploma completed within the published subject rules. Where the conditions are only partly met, entry is subject-restricted or via Studienkolleg. TUM checks the diploma through the uni-assist VPD; German at DSH-2/TestDaF level is still required for German-taught programmes.",
      al: "Under the KMK rules applied since 2022: three A-Levels at grade C or above in academic subjects give a subject-restricted entrance qualification — for Informatics the combination must include Mathematics (and a language). Four A-Levels in the published KMK combination can give general entry. TUM publishes no A-Level grade table of its own; recognition runs through the uni-assist VPD, and DSH-2/TestDaF-level German is required for this German-taught programme."
    } },
    { n: "BSc Aerospace", fee: 4194, feeNote: "English-taught (one of the few English-taught TUM bachelor's). Figure = two semesters at TUM's lower published non-EU bachelor's rate (€2,000 tuition + €97 student union fee per semester); confirm the programme's own rate on tum.de.", req: {
      cbse: "Same German entrance rules as for every TUM bachelor's: CBSE Class 12 alone gives no direct entry — Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject (both needing at least 70% in Class 12 since winter 2026/27), or a JEE Advanced pass for direct subject-restricted entry to technical subjects. APS certificate and uni-assist VPD required. This programme is taught in English but TUM additionally requires German at A2 level and English at B2, plus an eight-week pre-study internship and the programme's aptitude assessment.",
      icse: "ISC is treated identically to CBSE under anabin: no direct entry from Class 12 alone; the Studienkolleg, first-year-of-degree or JEE Advanced routes apply, with APS certificate and uni-assist VPD. For this English-taught programme: English at B2 and German at A2 are required, plus the pre-study internship and aptitude assessment.",
      ib: "IB Diploma holders qualify directly if the KMK subject conditions are met (six subjects incl. two languages, Mathematics and a natural science, with Mathematics or a science at Higher Level). English at B2 and German at A2 are still required for this programme, plus the pre-study internship and aptitude assessment; recognition is checked through the uni-assist VPD.",
      al: "Three A-Levels at grade C or above (including Mathematics and a language) give subject-restricted entry under the KMK rules; four A-Levels in the published combination can give general entry. English at B2 and German at A2, the pre-study internship and the aptitude assessment also apply. Recognition via uni-assist VPD."
    } },
    { n: "BSc Mechanical Engineering", fee: 4194, feeNote: "German-taught. Figure = two semesters at TUM's lower published non-EU bachelor's rate (€2,000 tuition + €97 student union fee per semester); TUM publishes €2,000 or €3,000 per semester by programme — confirm on the programme page.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry. Published routes: Studienkolleg + Feststellungsprüfung, or one completed year of a bachelor's in India in a related subject (both requiring at least 70% in Class 12 since winter 2026/27), or a JEE Advanced pass for direct subject-restricted entry to technical subjects. APS certificate and uni-assist VPD required; DSH-2/TestDaF-level German required (German-taught programme); many TUM engineering programmes also require a pre-study internship — check the programme page.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; uni-assist VPD; DSH-2/TestDaF-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2/TestDaF-level German is still required for this German-taught programme; recognition via uni-assist VPD.",
      al: "Three A-Levels at grade C or above including Mathematics and a language give subject-restricted entry (KMK rules); four A-Levels in the published combination can give general entry. DSH-2/TestDaF-level German required; recognition via uni-assist VPD."
    } }
  ]
},

/* ================= 2. LMU Munich ================= */
{
  name: "Ludwig Maximilian University of Munich",
  short: "LMU Munich",
  link: "https://www.lmu.de/en/study/degree-students/applications-for-admission/index.html",
  living: 0,
  livingNote: "LMU does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — a visa requirement, not an LMU estimate, so no living figure is used here.",
  english: "All LMU bachelor's programmes are taught in German. Proof of German is required for every bachelor's: DSH-2, TestDaF level 4 in all sections, telc Deutsch C1 Hochschule, DSD II, Goethe-Zertifikat C2 or ÖSD C2 (LMU's own published list). Non-EU applicants to subjects without admission restriction may apply with at least B2 (recent intensive-course certificate) and must reach DSH-2 or equivalent before registration. English tests play no part in LMU bachelor's admission; no CBSE/ISC English exemption is published.",
  scholarships: "LMU publishes no tuition-waiver scheme because it charges no tuition. LMU takes part in the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities). Beyond that, LMU's own pages list only small faculty and foundation awards, mostly for enrolled students; no named undergraduate scholarship for international applicants with a published amount was found on LMU's pages as checked.",
  feesNote: "LMU charges NO tuition fees — its own fees page states no tuition has been charged since winter semester 2013/14, for any nationality. The only mandatory charge is the Studierendenwerk (student union) contribution of €97 per semester (summer semester 2026), which since winter 2023/24 no longer includes a transport ticket. The fee figure below is that contribution for two semesters (€194 a year) — it is NOT a tuition fee.",
  holistic: "No personal statement, essays or recommendation letters — LMU states expressly that expert reports and letters of recommendation are not required. Selection for restricted programmes (numerus clausus) is by the grade of the entrance qualification. International bachelor's applicants apply to the International Office (from summer semester 2027 with a uni-assist VPD, which LMU says can take about eight weeks); applicants with certificates from India must submit an APS certificate. Deadlines: 15 July (winter semester) and 15 January (summer semester).",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 194, feeNote: "NO tuition. Figure = the €97 per-semester Studierendenwerk contribution × 2 semesters. German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry to a German bachelor's. LMU directs applicants to check their certificate in anabin or the DAAD database: the published routes for Indian certificates are Studienkolleg (one year, applied for through LMU, entrance exam in German and Mathematics; B2 German needed) ending in the Feststellungsprüfung, or one successfully completed year of a bachelor's in India for a related subject, or a JEE Advanced pass for technical/natural-science subjects. APS certificate required. German at DSH-2 level is required for the degree itself.",
      icse: "ISC is treated identically to CBSE in the anabin rules LMU applies: no direct entry from Class 12 alone; Studienkolleg, first-year-of-degree or JEE Advanced routes; APS certificate; DSH-2-level German for the programme.",
      ib: "The IB Diploma is recognised for direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). IB holders who have not yet received the final certificate need a recognition letter from the Bavarian Zeugnisanerkennungsstelle (ZASt), per LMU's application page. DSH-2-level German is still required — all LMU bachelor's are German-taught.",
      al: "Three A-Levels at grade C or above in academic subjects (including a language and Mathematics or a natural science for science subjects) give subject-restricted entry under the KMK rules; four A-Levels in the published combination can give general entry. LMU publishes no A-Level table of its own — check anabin. DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 194, feeNote: "NO tuition. Figure = the €97 per-semester Studierendenwerk contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone (anabin rules, which LMU applies): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for science/technical subjects. APS certificate required; DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK subject conditions are met; a ZASt recognition letter is needed if the final IB certificate has not yet been issued (LMU's application page). DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; four in the KMK combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Psychology", fee: 194, feeNote: "NO tuition. Figure = the €97 per-semester Studierendenwerk contribution × 2 semesters. German-taught; admission-restricted (numerus clausus).", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject (JEE Advanced does not open Psychology). APS certificate required. Psychology is admission-restricted, so the converted grade decides; DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; grade-based selection (NC programme); DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met; grade-based selection applies (NC programme); ZASt recognition letter if the final certificate is not yet issued; DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; grade-based selection (NC); DSH-2-level German required."
    } }
  ]
},

/* ================= 3. Heidelberg University ================= */
{
  name: "Heidelberg University",
  short: "Heidelberg",
  link: "https://www.uni-heidelberg.de/en/study/international-studies/study-in-heidelberg/financing-your-studies",
  living: 11904,
  livingNote: "Heidelberg's own financing page states that the costs of living and studying amount to a minimum of €992 per month — €11,904 a year. Figure used is that published minimum.",
  english: "Heidelberg bachelor's programmes are taught in German: applicants need German at DSH-2 level (or TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2, DSD II). English-taught programmes at Heidelberg are at master's level. No English test substitutes for German at bachelor's level, and no CBSE/ISC English exemption is published.",
  scholarships: "Heidelberg states on its own study-financing material that there are currently NO scholarships towards the Baden-Württemberg tuition fee. Under the state fees act the university may exempt up to 5% of international students from the €1,500 fee (application by 15 July for winter, 15 January for summer), and statutory exemptions exist (for example for students with a German school-leaving certificate or certain residence statuses). Heidelberg takes part in the Deutschlandstipendium (€300 a month, merit-based, all nationalities).",
  feesNote: "Baden-Württemberg charges international students from non-EU/EEA countries with a foreign entrance qualification €1,500 tuition PER SEMESTER for bachelor's, state-examination and consecutive master's programmes (Heidelberg's own financing page; state law since winter 2017/18). Every student also pays the semester fee of €189.80 per semester (winter 2026/27: €80 administration, €95 Studierendenwerk, €10 student body, €2.30 nextbike, €2.50 theatre flat rate — no transport ticket included). Fee figure below = (€1,500 + €189.80) × 2 semesters = €3,379.60 a year. Applications are direct to Heidelberg via its heiCO portal — no uni-assist.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and, for restricted programmes, by grade. Heidelberg assesses foreign qualifications itself through its heiCO application portal; applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 3379.6, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €189.80 semester fee, per semester.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical/natural-science subjects; at least 70% in Class 12 is required for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required for this German-taught programme.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 3379.6, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €189.80 semester fee, per semester.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "Medicine (Staatsexamen)", fee: 3379.6, feeNote: "German-taught, state-examination programme. The Baden-Württemberg non-EU tuition (€1,500/semester) applies to state-examination programmes too; figure = two semesters of tuition plus the €189.80 semester fee.", req: {
      cbse: "No direct entry from CBSE Class 12 alone, and Medicine places for non-EU applicants are severely limited and allocated under a separate quota — a Studienkolleg or first-year route does not by itself open Medicine. APS certificate; German at DSH-2 level (effectively near-native for clinical study) is required. Heidelberg publishes no India-specific Medicine table — confirm the current quota rules on uni-heidelberg.de before planning around this route.",
      icse: "ISC treated identically to CBSE: no direct entry; non-EU Medicine quota applies; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives a general entrance qualification if the KMK conditions are met, but non-EU Medicine places remain quota-limited and grade competition is extreme. DSH-2-level German required.",
      al: "A-Levels can give subject-restricted or (four subjects, KMK combination) general entry, but non-EU Medicine places are quota-limited. DSH-2-level German required."
    } }
  ]
},

/* ================= 4. RWTH Aachen University ================= */
{
  name: "RWTH Aachen University",
  short: "RWTH Aachen",
  link: "https://www.asta.rwth-aachen.de/en/about-us/finance",
  living: 13200,
  livingNote: "RWTH recommends budgeting at least €1,100 per month for living costs in Aachen — €13,200 a year. Figure used is RWTH's published monthly recommendation.",
  english: "Every RWTH bachelor's programme is taught in German: German at C1 level (DSH-2, TestDaF 4 in all parts, telc Deutsch C1 Hochschule or equivalent) must be shown by enrolment. English-taught programmes at RWTH are at master's level (and in the fee-charging RWTH International Academy). No English test substitutes at bachelor's level; no CBSE/ISC English exemption is published.",
  scholarships: "RWTH charges no tuition, so there is no waiver scheme. RWTH awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities) and publishes education-fund and foundation awards for enrolled students; no named undergraduate scholarship for international applicants with a published amount was found on RWTH's pages as checked. Fee-charging RWTH International Academy programmes are separate and are not covered here.",
  feesNote: "RWTH charges NO tuition fees — its published position is that it does not charge additional tuition to students from non-EU countries either; only RWTH International Academy programmes charge fees. Every student pays the semester contribution: €375.19 for winter semester 2026/27 (€128 Studierendenwerk Aachen, €12.62 student body, €234.57 Deutschlandsemesterticket including the Zuid-Limburg add-on). The fee figure below is that contribution for two semesters (€750.38 a year) — it is NOT a tuition fee. Applications are direct via RWTHonline — no uni-assist.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade where a programme is restricted. RWTH has announced that applicants from India must include an APS certificate with master's applications from winter semester 2027/28; bachelor's applicants with Indian certificates should confirm the current APS position on rwth-aachen.de.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 750.38, feeNote: "NO tuition. Figure = the €375.19 per-semester contribution × 2 semesters (includes the Germany-wide transport ticket). German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. German at C1 (DSH-2/TestDaF) required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; C1-level German required.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). C1-level German still required — all RWTH bachelor's are German-taught.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. C1-level German required."
    } },
    { n: "BSc Mechanical Engineering", fee: 750.38, feeNote: "NO tuition. Figure = the €375.19 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for direct subject-restricted entry to technical subjects. C1-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; C1-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. C1-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; C1-level German required."
    } },
    { n: "BSc Electrical Engineering and Information Technology", fee: 750.38, feeNote: "NO tuition. Figure = the €375.19 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for technical subjects. C1-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; C1-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. C1-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; C1-level German required."
    } }
  ]
},

/* ================= 5. TU Berlin ================= */
{
  name: "Technical University of Berlin",
  short: "TU Berlin",
  link: "https://www.tu.berlin",
  living: 0,
  livingNote: "TU Berlin does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — a visa requirement, not a TU Berlin estimate, so no living figure is used here.",
  english: "TU Berlin bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. English-taught study at TU Berlin is at master's level (continuing-education master's programmes charge their own fees and are excluded here). No CBSE/ISC English exemption is published.",
  scholarships: "TU Berlin charges no tuition, so there is no waiver scheme. TU Berlin awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities). No named undergraduate scholarship for international applicants with a published amount was found on TU Berlin's pages as checked.",
  feesNote: "TU Berlin states: 'There are no tuition fees to pay at TU Berlin' (continuing-education master's programmes excepted). Every student pays the semester fee: €379.06 for winter semester 2026/27 (€50 administration fee, €14.56 student body, €85 studierendenWERK Berlin, €226.80 Deutschlandsemesterticket, €2.70 ticket social fund). The fee figure below is that fee for two semesters (€758.12 a year) — it is NOT a tuition fee. Applicants with foreign certificates apply via uni-assist.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade for restricted programmes. Foreign school certificates are pre-checked by uni-assist; applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 758.12, feeNote: "NO tuition. Figure = the €379.06 per-semester fee × 2 semesters (includes the Germany-wide transport ticket). German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required; recognition via uni-assist. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; uni-assist; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Mechanical Engineering", fee: 758.12, feeNote: "NO tuition. Figure = the €379.06 per-semester fee × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for technical subjects. APS certificate; uni-assist; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Electrical Engineering", fee: 758.12, feeNote: "NO tuition. Figure = the €379.06 per-semester fee × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for technical subjects. APS certificate; uni-assist; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
},

/* ================= 6. University of Freiburg ================= */
{
  name: "University of Freiburg",
  short: "Freiburg",
  link: "https://www.osa.uni-freiburg.de/international/freiburg/financing/",
  living: 0,
  livingNote: "Freiburg's own International Office (OSA) page estimates average total monthly costs of €1,457 for non-EU students — but that figure INCLUDES the amortised non-EU tuition (€250 a month of it), so it is not used here as a living-cost figure to avoid double counting. The same university's programme pages put living expenses at roughly €690–€930 a month excluding fees. No single living-only figure is published, so none is used.",
  english: "Freiburg bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. The English-taught bachelor's-level offer is limited to a small number of programmes (for example the BA/BSc Liberal Arts and Sciences at University College Freiburg, which has its own English requirements — check its page). No CBSE/ISC English exemption is published.",
  scholarships: "Freiburg publishes no scholarship that pays the Baden-Württemberg tuition fee for new international bachelor's students on the pages checked. Statutory exemptions from the €1,500 fee exist under the state fees act, and Freiburg awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities).",
  feesNote: "Baden-Württemberg charges non-EU/EEA international students €1,500 tuition PER SEMESTER for bachelor's, consecutive master's and state-examination programmes. Every student also pays the semester fee of €190 per semester (€103 Studierendenwerk including the regional semester-ticket base contribution, €80 administration fee, €7 student body). Fee figure below = (€1,500 + €190) × 2 semesters = €3,380 a year. Applications are direct to Freiburg via its campus portal — no uni-assist.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade for restricted programmes; Freiburg assesses foreign certificates itself. Applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 3380, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €190 semester fee, per semester.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical/natural-science subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Biology", fee: 3380, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €190 semester fee, per semester.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject (JEE Advanced opens technical/natural-science subjects). APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and a science) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 3380, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €190 semester fee, per semester.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
},

/* ================= 7. University of Bonn ================= */
{
  name: "University of Bonn",
  short: "Bonn",
  link: "https://www.uni-bonn.de/en/studying/application-admission-and-enrollment/costs",
  living: 0,
  livingNote: "Bonn's costs page cites the national student-survey (DSW/DZHW) cost data rather than a Bonn-specific monthly estimate, so no living figure is used here. The German student-visa proof of funds is €11,904 a year (federal figure since 1 January 2025).",
  english: "Bonn bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. English-taught programmes at Bonn are at master's level. No CBSE/ISC English exemption is published.",
  scholarships: "Bonn charges no tuition, so there is no waiver scheme. Bonn awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities). No named undergraduate scholarship for international applicants with a published amount was found on Bonn's pages as checked.",
  feesNote: "Bonn states on its own costs page: 'The University of Bonn is a public university, meaning that it does not charge tuition; it is also free to apply for admission.' Every student pays the social contribution (semester fee): €363.07 for winter semester 2026/27 (including €226.80 Deutschlandsemesterticket and €115 Studierendenwerk). The fee figure below is that contribution for two semesters (€726.14 a year) — it is NOT a tuition fee. Applications are direct to Bonn — no uni-assist.",
  holistic: "No personal statement or recommendation letters, and no application fee. Admission is by recognised entrance qualification and grade for restricted programmes; Bonn assesses foreign certificates itself. Applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 726.14, feeNote: "NO tuition. Figure = the €363.07 per-semester social contribution × 2 semesters (includes the Germany-wide transport ticket). German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 726.14, feeNote: "NO tuition. Figure = the €363.07 per-semester social contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Mathematics", fee: 726.14, feeNote: "NO tuition. Figure = the €363.07 per-semester social contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for mathematics/science subjects. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (Mathematics at Higher Level expected for Mathematics). DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
},

/* ================= 8. Karlsruhe Institute of Technology (KIT) ================= */
{
  name: "Karlsruhe Institute of Technology",
  short: "KIT",
  link: "https://www.sle.kit.edu/english/imstudium/703.php",
  living: 0,
  livingNote: "KIT does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — a visa requirement, not a KIT estimate, so no living figure is used here.",
  english: "KIT bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. KIT's English-taught programmes are at master's level. No CBSE/ISC English exemption is published.",
  scholarships: "KIT publishes no scholarship that pays the Baden-Württemberg tuition fee for new international bachelor's students on the pages checked; statutory exemptions under the state fees act apply (EU/EEA citizens, German Abitur holders, doctoral students and others are exempt). KIT awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities) and Baden-Württemberg-Stiftung scholarship holders are exempt from the fee.",
  feesNote: "Baden-Württemberg charges non-EU/EEA international students €1,500 tuition PER SEMESTER for bachelor's, consecutive master's and state-examination programmes. Every student also pays the semester contribution of €201.50 per semester (€80 administration, €109.50 Studierendenwerk Karlsruhe, €12 student union — the full semester ticket is NOT included; only a limited off-peak KVV base ticket is). Fee figure below = (€1,500 + €201.50) × 2 semesters = €3,403 a year. Applications are direct to KIT's International Students Office — no uni-assist; KIT checks foreign qualifications itself.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade for restricted programmes. Non-EU applicants apply earlier than German/EU applicants (15 July for the winter semester, 15 January for the summer semester in most programmes). Applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 3403, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €201.50 semester contribution, per semester.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical/natural-science subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Mechanical Engineering", fee: 3403, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €201.50 semester contribution, per semester.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for technical subjects. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Electrical Engineering and Information Technology", fee: 3403, feeNote: "German-taught. Figure = two semesters of the Baden-Württemberg non-EU tuition (€1,500) plus the €201.50 semester contribution, per semester.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or JEE Advanced for technical subjects. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. Mathematics and a language) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
},

/* ================= 9. University of Hamburg ================= */
{
  name: "University of Hamburg",
  short: "Hamburg",
  link: "https://www.uni-hamburg.de/en/campuscenter/studienorganisation/studienverlauf/beitraege-gebuehren/semesterbeitrag.html",
  living: 0,
  livingNote: "The University of Hamburg does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — a visa requirement, not a university estimate, so no living figure is used here.",
  english: "Hamburg bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. English-taught programmes are at master's level. No CBSE/ISC English exemption is published.",
  scholarships: "Hamburg charges no tuition, so there is no waiver scheme. The university awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities) and publishes merit and need-based awards for enrolled international students; no named undergraduate scholarship for international applicants with a published amount was found on Hamburg's pages as checked.",
  feesNote: "The University of Hamburg has charged NO tuition fees since winter semester 2012/13, for any nationality. Every student pays the semester contribution: €402 for winter semester 2026/27 (€19.60 student body, €226.80 semester transport pass, €4.60 transport hardship fund, €101 Studierendenwerk, €50 administration fee). The fee figure below is that contribution for two semesters (€804 a year) — it is NOT a tuition fee. Applications are direct via the STiNE portal; Hamburg offers a free recognition check of foreign certificates before applying.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade for restricted programmes. Bachelor's application periods: 1 June – 15 July (winter) and 1 December – 15 January (summer). Applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 804, feeNote: "NO tuition. Figure = the €402 per-semester contribution × 2 semesters (includes the semester transport pass). German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BSc Business Administration (Betriebswirtschaftslehre)", fee: 804, feeNote: "NO tuition. Figure = the €402 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 804, feeNote: "NO tuition. Figure = the €402 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
},

/* ================= 10. Freie Universität Berlin ================= */
{
  name: "Freie Universität Berlin",
  short: "FU Berlin",
  link: "https://www.fu-berlin.de/en/studium/studieren/studienorganisation/gebuehren/index.html",
  living: 0,
  livingNote: "FU Berlin does not publish a single living-cost estimate on the pages checked. The German student-visa proof of funds is €11,904 a year (€992 a month, federal figure since 1 January 2025) — a visa requirement, not an FU Berlin estimate, so no living figure is used here.",
  english: "FU Berlin bachelor's programmes are taught in German: German at DSH-2 level, TestDaF 4 in all parts, telc Deutsch C1 Hochschule, Goethe-Zertifikat C2 or DSD II is required. English-taught programmes are at master's level. No CBSE/ISC English exemption is published.",
  scholarships: "FU Berlin charges no tuition, so there is no waiver scheme. FU Berlin awards the Deutschlandstipendium (€300 a month, merit-based, open to all nationalities). No named undergraduate scholarship for international applicants with a published amount was found on FU Berlin's pages as checked.",
  feesNote: "FU Berlin states on its own fees page: 'Freie Universität Berlin does not charge any tuition fees (except for continuing education programs).' Every student pays the semester contribution: €376.80 for winter semester 2026/27 (€85 Studierendenwerk, €50 administration fee, €10 student government, €226.80 semester ticket, €5 social fund). The fee figure below is that contribution for two semesters (€753.60 a year) — it is NOT a tuition fee. Non-EU bachelor's applicants apply via uni-assist.",
  holistic: "No personal statement or recommendation letters. Admission is by recognised entrance qualification and grade for restricted (NC) programmes. Non-EU bachelor's applicants apply via uni-assist (winter semester window 1 June – 15 July in the last published cycle); applicants from India need an APS certificate.",
  streams: [
    { n: "BSc Computer Science (Informatik)", fee: 753.6, feeNote: "NO tuition. Figure = the €376.80 per-semester contribution × 2 semesters (includes the semester ticket). German-taught.", req: {
      cbse: "CBSE Class 12 alone gives NO direct entry (anabin rules): Studienkolleg + Feststellungsprüfung, one completed year of a bachelor's in India in a related subject, or a JEE Advanced pass for direct subject-restricted entry to technical subjects; at least 70% in Class 12 for the Studienkolleg and first-year routes since winter 2026/27. APS certificate required; application via uni-assist. DSH-2-level German required.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg, first-year or JEE Advanced routes; APS certificate; uni-assist; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met (six subjects incl. two languages, Mathematics and a natural science, Mathematics or a science at Higher Level). DSH-2-level German still required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry under KMK rules; four in the published combination can give general entry. DSH-2-level German required."
    } },
    { n: "BA Political Science (Politikwissenschaft)", fee: 753.6, feeNote: "NO tuition. Figure = the €376.80 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; uni-assist; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and one further academic subject) give subject-restricted entry; DSH-2-level German required."
    } },
    { n: "BSc Economics (Volkswirtschaftslehre)", fee: 753.6, feeNote: "NO tuition. Figure = the €376.80 per-semester contribution × 2 semesters. German-taught.", req: {
      cbse: "No direct entry from CBSE Class 12 alone: Studienkolleg + Feststellungsprüfung or one completed year of a bachelor's in India in a related subject. APS certificate; uni-assist; DSH-2-level German.",
      icse: "ISC treated identically to CBSE: no direct entry from Class 12 alone; Studienkolleg or first-year route; APS certificate; DSH-2-level German.",
      ib: "IB Diploma gives direct entry if the KMK conditions are met. DSH-2-level German required.",
      al: "Three A-Levels at grade C or above (incl. a language and Mathematics or a science) give subject-restricted entry; DSH-2-level German required."
    } }
  ]
}

]};
