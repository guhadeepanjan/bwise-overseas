/* ============================================================
   BWise Overseas — Admission Fact Check (Japan)
   All data transcribed from official university sources only
   (university admissions/course/fee pages, MEXT / JASSO rules
   as published by the universities themselves).
   Compiled 18 December 2026.
   Where an official source publishes no figure, the text says so —
   nothing is estimated or filled in. Fees marked fee: 0 have NO
   officially published figure (see that stream's feeNote) and must
   be excluded from any average. Extra fields (feesNote, feeNote,
   holistic) carry caveats the integrator may render.
   JAPAN FEE CONVENTION: Japanese universities publish tuition as
   an ANNUAL figure, and the fee figure for each stream below is
   that published annual tuition. Every university below also
   charges a one-off admission (enrolment) fee in the first year —
   ¥282,000 at the national universities in this dataset and
   ¥200,000 at Waseda and Keio. That admission fee is stated in
   each stream's feeNote and in feesNote, and is NOT inside the
   annual tuition figure, so a first-year budget is the annual
   tuition PLUS the admission fee. Private universities (Waseda,
   Keio) charge tuition per faculty, and also levy registration,
   facilities and association charges on top of tuition — the
   first-year totals including those charges are given in
   feesNote where the university publishes them.
   SOURCES: the main official page used for each university is
   named in its section comment below and in the link field.
   ============================================================ */
window.FC_DATA = window.FC_DATA || {};
window.FC_DATA.japan = { rate: 0.5684, cur: "JPY", curSymbol: "¥", unis: [

/* ================= 1. The University of Tokyo =================
   Main sources: UTokyo "Admission Fee and Tuition"
   (u-tokyo.ac.jp/en/prospective-students/tuition_fees.html);
   PEAK Application Guidelines for September 2026 Enrollment and
   PEAK Fees page (peak.c.u-tokyo.ac.jp). */
{
  name: "The University of Tokyo",
  short: "UTokyo",
  link: "https://www.u-tokyo.ac.jp/en/prospective-students/tuition_fees.html",
  living: 1608000,
  livingNote: "UTokyo's own PEAK fees page estimates monthly living expenses at ¥129,000–¥139,000 in total (accommodation ¥70,000–¥80,000 plus other expenses of ¥59,000, the latter sourced by UTokyo to JASSO). Figure used is the midpoint of UTokyo's published range, ¥134,000 a month = ¥1,608,000 a year.",
  english: "PEAK (English-taught): TOEFL iBT, IELTS Academic or Cambridge C1 Advanced / C2 Proficiency. UTokyo publishes no hard cut-off; it states that incoming PEAK students typically have TOEFL iBT around 100 or above, IELTS 7.0 or above, or Cambridge 185 or above. Only TOEFL scores from a single test date are accepted (MyBest scores are not). Applicants whose schooling meets PEAK's language-of-education requirement (at least nine of twelve school years, and at least five of the last six, taught in a language other than Japanese) may be exempt from submitting a test score. Japanese-taught undergraduate admission requires Japanese — selection is through the EJU and the university's own examinations, taken in Japanese. No CBSE/ISC English-mark exemption is published.",
  scholarships: "MEXT (Japanese Government) scholarships — by Embassy Recommendation or University Recommendation — cover the admission fee and tuition in full (UTokyo's fee page states that MEXT scholarship students do not pay tuition and certain other fees) plus a monthly stipend at the rate MEXT publishes. UTokyo also operates a tuition exemption system under which students in financial difficulty may be exempted from all or part of tuition, on application and screening. No automatic undergraduate scholarship for privately financed international applicants with a published amount was found on UTokyo's pages as checked.",
  feesNote: "UTokyo RAISED undergraduate tuition for students enrolling in or after April 2025: the university's own fee table gives annual undergraduate tuition of ¥642,960 for those entrants (¥535,800 for students who enrolled in or before 2024). The admission fee is ¥282,000, paid once at admission. The fee figures below are the current ¥642,960 rate. Tuition is paid in two half-year instalments (May and November).",
  holistic: "PEAK selection is by document screening (transcripts, a standardised examination result, an essay and evaluations/recommendations) followed by an online interview; Environmental Sciences applicants also sit an online mathematics examination. Japanese-taught admission has no personal statement route: it is decided by the EJU, UTokyo's own examinations and interview under the published special-selection guidelines. Note the published position on PEAK itself: the September 2026 enrolment is PEAK's FINAL intake — students admitted continue to graduation, but no later PEAK intake is published.",
  streams: [
    { n: "PEAK — Japan in East Asia (BA, English-taught)", fee: 642960, feeNote: "Annual tuition ¥642,960 (rate for students enrolling in or after April 2025). PLUS the one-off admission fee of ¥282,000 in the first year, which is not inside this figure. PEAK application fee ¥5,000. Final PEAK intake: September 2026 enrolment.", req: {
      cbse: "UTokyo publishes NO CBSE percentage or grade pattern for PEAK. A CBSE Class XII applicant applies on the 12-year schooling route (Requirement 1: twelve years of formal schooling at a recognised school) and must ALSO submit a result from one of PEAK's accepted standardised examinations listed in the guidelines appendix — CBSE Class XII results alone are not one of the listed standardised examinations, so a CBSE applicant needs, for example, SAT, ACT, IB or A-Level results as well. At least three subject scores are required for Japan in East Asia. Document screening, then interview.",
      icse: "ISC Class XII is treated the same way as CBSE: it satisfies the 12-year schooling requirement, but UTokyo publishes no ISC pattern or percentage, and Class XII results alone are not a listed PEAK standardised examination — an accepted standardised test result (for example SAT, ACT, IB or A-Levels) must be submitted as well, with at least three subject scores for this programme.",
      ib: "The IB Diploma is an accepted qualification for PEAK eligibility in its own right. PEAK's published minimum in its guidelines appendix is at least 38 points out of 42 across the six subjects plus at least 2 points from TOK/EE combined. Document screening, then interview.",
      al: "GCE A-Level and International A-Level are accepted qualifications for PEAK eligibility. PEAK's published minimum is at least three A grades at A-Level, with at least three subject scores submitted for Japan in East Asia. Document screening, then interview."
    } },
    { n: "PEAK — Environmental Sciences (BSc, English-taught)", fee: 642960, feeNote: "Annual tuition ¥642,960 (rate for students enrolling in or after April 2025). PLUS the one-off admission fee of ¥282,000 in the first year. PEAK application fee ¥5,000. Final PEAK intake: September 2026 enrolment.", req: {
      cbse: "No CBSE pattern is published. CBSE Class XII meets the 12-year schooling requirement only; a result from one of PEAK's listed standardised examinations must also be submitted (CBSE alone is not listed). For Environmental Sciences the standardised result must cover Mathematics at the level PEAK specifies, and science subjects are expected. Document screening, an online mathematics examination, then interview.",
      icse: "Treated identically to CBSE: ISC meets the schooling requirement, no ISC percentage is published, and an accepted standardised examination result (with Mathematics at the specified level) must be submitted in addition. Online mathematics examination and interview follow document screening.",
      ib: "IB Diploma holders are eligible in their own right. Published PEAK minimum: at least 38 points out of 42 across six subjects plus at least 2 TOK/EE points; for Environmental Sciences, Mathematics (Analysis and Approaches HL 6, or AA SL 6 / HL 5) and two Higher Level science subjects are the published expectation. Online mathematics examination, then interview.",
      al: "A-Level holders are eligible in their own right. Published PEAK minimum: at least three A grades at A-Level, and for Environmental Sciences the Mathematics result must meet the programme's stated level. Online mathematics examination, then interview."
    } },
    { n: "Undergraduate faculties — Japanese-taught (special selection for international students)", fee: 642960, feeNote: "Annual tuition ¥642,960 (rate for students enrolling in or after April 2025). PLUS the one-off admission fee of ¥282,000 in the first year. Undergraduate examination fee is charged in two stages (¥4,000 first stage, ¥13,000 second stage) under the general route.", req: {
      cbse: "This is a Japanese-taught route: there is no English-medium application. UTokyo publishes no CBSE percentage for it. International applicants are selected under the published special-selection guidelines, principally on the EJU (Examination for Japanese University Admission for International Students — Japanese as a Foreign Language, plus Science or Japan and the World, and Mathematics, in the subjects the faculty designates), UTokyo's own examinations and interview. CBSE Class XII establishes the 12-year schooling background; it does not replace the EJU.",
      icse: "Treated identically to CBSE: no ISC figure is published, and ISC alone does not open this route — the EJU in the faculty's designated subjects, UTokyo's own examinations and interview decide, all in Japanese.",
      ib: "The IB Diploma is a recognised university-entrance qualification in Japan, but for this Japanese-taught selection the EJU and UTokyo's own examinations still apply as published in the guidelines — the Diploma does not by itself secure a place. Japanese proficiency at degree level is essential.",
      al: "A-Levels are a recognised entrance qualification, but this selection still runs on the EJU (in the faculty's designated subjects) plus UTokyo's own examinations and interview, in Japanese. No A-Level grade table is published by UTokyo for this route."
    } }
  ]
},

/* ================= 2. Kyoto University =================
   Main sources: Kyoto University "Tuition and fees"
   (kyoto-u.ac.jp/en/current/how-to/tuition/tuition-and-fees);
   Kyoto iUP Application Guidelines for October 2026 Enrollment
   (iup.kyoto-u.ac.jp). */
{
  name: "Kyoto University",
  short: "Kyoto",
  link: "https://www.kyoto-u.ac.jp/en/current/how-to/tuition/tuition-and-fees",
  living: 0,
  livingNote: "Kyoto University does not publish a single living-cost estimate on the pages checked, so no living figure is used here. For context only, JASSO's 2023 Lifestyle Survey of Privately-Financed International Students puts average living costs excluding tuition at about ¥101,000 a month in the Kinki region (which includes Kyoto) — that is a JASSO survey figure, not a Kyoto University estimate.",
  english: "Kyoto iUP: no Japanese is required at application. English is shown by TOEFL iBT or IELTS Academic — Kyoto iUP publishes NO minimum score, but gives the typical scores of successful candidates as TOEFL iBT 90 and IELTS 6.5; MyBest and TOEFL ITP results are not accepted, and IELTS One Skill Retake is accepted. Applicants who are native English speakers, or who completed at least five years of secondary education taught in English, may submit the programme's Form C instead of a test score. The separate English-taught Civil Engineering undergraduate course and all Japanese-taught faculties require the EJU route (below); Japanese-taught study requires degree-level Japanese.",
  scholarships: "Kyoto iUP students are considered for full or half exemption of tuition under the programme's published arrangements, and iUP preparatory-course students receive a monthly allowance of up to ¥120,000 during the preparatory course, as published in the iUP guidelines. More generally, Kyoto's own fees page states that regular undergraduate and graduate students of excellent academic standing who face financial difficulty may be eligible for exemption of all or half of the tuition fee. MEXT scholarships (Embassy or University Recommendation) cover admission fee and tuition plus a stipend at MEXT's published rate. No other automatic undergraduate award is published.",
  feesNote: "Kyoto's own fee table (students admitted in or after the 1999 academic year): undergraduate tuition ¥535,800 a year (¥267,900 per half year), admission fee ¥282,000, undergraduate entrance examination fee ¥17,000. Tuition is paid in two instalments, in May and November. The fee figures below are that annual tuition; the ¥282,000 admission fee is extra in the first year.",
  holistic: "Kyoto iUP selection is a document review (transcripts, school evaluation Form B, essay Form D, English evidence and at least one accepted standardised test result) followed by an online interview — there is no written entrance examination in Japan. Japanese-taught admission for privately financed international students is by the EJU plus each faculty's own screening as published in its guidelines; there is no personal-statement route.",
  streams: [
    { n: "Kyoto iUP — International Undergraduate Program (English-medium entry, then Japanese)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off admission fee of ¥282,000 in the first year of the undergraduate course. iUP application fee ¥9,800. iUP begins with a six-month preparatory course (its own published charges apply to that course) before the four-year undergraduate course; full or half tuition exemption is available under the programme (see scholarships).", req: {
      cbse: "Kyoto iUP publishes NO CBSE percentage. Eligibility is completion (or expected completion) of twelve years of schooling outside Japan. A CBSE applicant must submit transcripts, the school evaluation and essay forms, English evidence, and at least one result from the standardised tests listed in Appendix 1 of the iUP guidelines (which include SAT, ACT, EJU, IB and A-Level results, and national examinations) — check the current appendix for whether and how a CBSE Class XII result is treated before relying on it. No Japanese is needed to apply, but iUP students must be strongly motivated to learn Japanese: after the preparatory course, most classes are taught in Japanese.",
      icse: "Treated the same way as CBSE: ISC Class XII satisfies the twelve-year schooling condition, no ISC percentage or pattern is published, and at least one accepted standardised test result from the guidelines appendix must be submitted with transcripts, the evaluation form and the essay. Japanese is not required at application but is required, after the preparatory course, for the degree itself.",
      ib: "The IB Diploma is among the qualifications and standardised results the iUP guidelines accept. No IB point minimum is published in the guidelines — selection is by document review and interview, with subject conditions by faculty (for example, science and engineering faculties require Mathematics and science subjects).",
      al: "GCE / International A-Levels are among the accepted standardised results in the iUP guidelines appendix. No A-Level grade minimum is published; faculty subject conditions apply (Mathematics and sciences for science-based faculties; Mathematics for Economics and Integrated Human Studies)."
    } },
    { n: "Undergraduate International Course Program of Civil Engineering (BEng, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off admission fee of ¥282,000 in the first year. Application fee ¥17,000, per the course's own published tuition and fees page.", req: {
      cbse: "Kyoto publishes no CBSE percentage for this course. Applicants apply under the course's own published guidelines with their school record and the examinations the course specifies (the course is administered through the Graduate School of Engineering's international course pages — check the current guidelines for the test list and any EJU or standardised-test requirement before applying). The degree is taught in English.",
      icse: "Treated the same way as CBSE: no ISC figure is published; apply under the course's own guidelines with transcripts and the specified examinations. Taught in English.",
      ib: "The IB Diploma is a recognised entrance qualification for this English-taught course; no IB point minimum was published on the course pages checked — confirm the current guidelines, including any subject conditions in Mathematics and sciences.",
      al: "A-Levels are a recognised entrance qualification for this course; no grade minimum was published on the pages checked — confirm subject conditions (Mathematics and sciences) in the current course guidelines."
    } },
    { n: "Undergraduate faculties — Japanese-taught (privately financed international student selection)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off admission fee of ¥282,000 in the first year. Undergraduate entrance examination fee ¥17,000.", req: {
      cbse: "Japanese-taught route. Kyoto publishes no CBSE percentage. Privately financed international applicants are selected faculty by faculty, principally on the EJU (Japanese as a Foreign Language plus the subjects each faculty designates — for example the Faculty of Engineering route requires the EJU taken in Japanese, together with an English test such as TOEFL iBT or IELTS) and the faculty's own screening. CBSE Class XII provides the twelve-year schooling background only.",
      icse: "Treated identically to CBSE: no ISC figure is published; the EJU in the faculty's designated subjects (in Japanese for most faculties) plus the faculty's own screening decide. Degree-level Japanese is essential.",
      ib: "The IB Diploma is a recognised entrance qualification, but this selection still runs on the EJU and faculty screening as published — the Diploma does not replace them. Japanese-taught throughout.",
      al: "A-Levels are a recognised entrance qualification, but the EJU and faculty screening still apply for this route. No A-Level grade table is published by Kyoto for it."
    } }
  ]
},

/* ================= 3. Institute of Science Tokyo (Science Tokyo) =================
   Main sources: Science Tokyo admissions pages for the Global
   Scientists and Engineers Program (GSEP)
   (admissions.isct.ac.jp/en/013/undergraduate/programs/gsep)
   and the university's published tuition table for science and
   engineering. Formed October 2024 by the merger of Tokyo Tech
   and Tokyo Medical and Dental University. */
{
  name: "Institute of Science Tokyo (Science Tokyo)",
  short: "Science Tokyo",
  link: "https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep",
  living: 0,
  livingNote: "Science Tokyo does not publish a single living-cost estimate on the pages checked, so no living figure is used here. For context only, JASSO's 2023 Lifestyle Survey puts average living costs excluding tuition at about ¥130,000 a month in Tokyo — a JASSO survey figure, not a Science Tokyo estimate.",
  english: "GSEP (English-taught): an English test score is required — TOEFL iBT, TOEIC Listening & Reading or IELTS Academic are the tests named in the GSEP application guide; no minimum score was published in the guide material checked. MEXT scholarship students under GSEP pay no enrolment fee or tuition. All other Science Tokyo bachelor's programmes are taught in Japanese: admission for international students runs through the EJU, and degree-level Japanese is required. No CBSE/ISC English exemption is published.",
  scholarships: "GSEP carries MEXT scholarship places: Science Tokyo recommends eight GSEP entrants a year for the Japanese Government (MEXT) scholarship — recipients pay no enrolment fee or tuition and receive a monthly stipend (¥120,000 a month as published for the GSEP MEXT places) for four years, subject to MEXT's conditions and annual review. The remaining GSEP places (ten a year) are privately financed. Science Tokyo also operates tuition exemption arrangements for enrolled students in financial difficulty, on application and screening.",
  feesNote: "Science Tokyo charges MORE than the standard national rate in science and engineering: its published table for bachelor's students starting in April 2019 or later gives tuition of ¥635,400 a year (¥317,700 per semester) and an enrolment (admission) fee of ¥282,000, with an application fee of ¥17,000. Medicine and dentistry (the former TMDU side) publish a different annual tuition (¥642,960); the streams below are all science and engineering, so ¥635,400 is used throughout. Fees are stated by the university to be subject to change.",
  holistic: "GSEP selection is in two stages: a preliminary document screening (transcripts, English test score, and an evaluation and recommendation form completed by the school principal or a teacher), then a secondary screening with a written examination in high-school Mathematics, Physics and Chemistry and an interview, held online in principle. Science Tokyo has announced that the GSEP selection method changes from the AY2028 enrolment cycle. Japanese-taught programmes have no personal-statement route: the EJU and the university's own examinations decide.",
  streams: [
    { n: "GSEP — Global Scientists and Engineers Program (BEng, Transdisciplinary Science and Engineering, English-taught)", fee: 635400, feeNote: "Annual tuition ¥635,400. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Application fee ¥17,000. MEXT scholarship students under GSEP pay neither the enrolment fee nor tuition.", req: {
      cbse: "Science Tokyo publishes NO CBSE percentage for GSEP. Eligibility is twelve years of schooling (or an equivalent qualification) completed outside Japan. A CBSE applicant applies with transcripts, an English test score (TOEFL iBT, TOEIC L&R or IELTS Academic) and the school's evaluation/recommendation form, and is then examined in the secondary screening — a written test in high-school Mathematics, Physics and Chemistry plus an interview. CBSE results alone do not decide admission, and no board minimum is published.",
      icse: "Treated the same way as CBSE: ISC Class XII satisfies the schooling condition, no ISC figure is published, and selection is by document screening (transcripts, English score, school recommendation form) followed by the Mathematics, Physics and Chemistry written examination and interview.",
      ib: "The IB Diploma is an accepted entrance qualification for GSEP. No IB point minimum is published in the current guide material checked — selection still includes the secondary screening (written Mathematics, Physics and Chemistry, and interview). Note the announced change from AY2028, under which standardised results including the IB are given a formal role in the first screening.",
      al: "A-Levels are an accepted entrance qualification for GSEP. No A-Level grade minimum is published in the current guide material checked; the secondary screening (written Mathematics, Physics and Chemistry, and interview) still applies. From AY2028 the first screening is announced to use standardised results including A-Levels."
    } },
    { n: "School of Engineering (BEng, Japanese-taught)", fee: 635400, feeNote: "Annual tuition ¥635,400. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Application fee ¥17,000.", req: {
      cbse: "Japanese-taught route. Science Tokyo publishes no CBSE percentage. International applicants are selected principally on the EJU (Japanese as a Foreign Language, Science and Mathematics Course 2, in the combination the school designates) together with the university's own examinations. CBSE Class XII provides the twelve-year schooling background only; degree-level Japanese is required.",
      icse: "Treated identically to CBSE: no ISC figure is published; the EJU in the designated subjects plus the university's own examinations decide, in Japanese.",
      ib: "The IB Diploma is a recognised entrance qualification, but this Japanese-taught selection still runs on the EJU and the university's own examinations as published. Japanese-taught throughout.",
      al: "A-Levels are a recognised entrance qualification, but the EJU and the university's own examinations still apply for this route. No A-Level grade table is published."
    } },
    { n: "School of Computing (BSc, Japanese-taught)", fee: 635400, feeNote: "Annual tuition ¥635,400. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Application fee ¥17,000.", req: {
      cbse: "Japanese-taught route, as for the School of Engineering: no CBSE percentage is published; selection is principally on the EJU (Japanese as a Foreign Language, Science and Mathematics Course 2 as designated) plus the university's own examinations. Degree-level Japanese required.",
      icse: "Treated identically to CBSE: no ISC figure is published; EJU plus the university's own examinations, in Japanese.",
      ib: "IB Diploma is a recognised qualification, but the EJU-based selection for this Japanese-taught school still applies as published.",
      al: "A-Levels are a recognised qualification, but the EJU-based selection still applies. No grade table is published."
    } }
  ]
},

/* ================= 4. Osaka University (The University of Osaka) =================
   Main sources: The University of Osaka "Tuition / Enrollment
   Fees" (osaka-u.ac.jp/en/campus/tuition/tuition.html); Human
   Sciences International Undergraduate Degree Program
   application guidelines (iudp.hus.osaka-u.ac.jp); International
   Undergraduate Program in Science (sci.osaka-u.ac.jp/en/iups).
   The university's official English name changed to The
   University of Osaka in April 2025; the domain is unchanged. */
{
  name: "Osaka University",
  short: "Osaka",
  link: "https://www.osaka-u.ac.jp/en/campus/tuition/tuition.html",
  living: 1320000,
  livingNote: "The University of Osaka's own International Undergraduate Program in Science pages estimate monthly living costs at around ¥100,000–¥120,000 a month in total. Figure used is the midpoint of that published range, ¥110,000 a month = ¥1,320,000 a year.",
  english: "Human Sciences (HUS, English-taught): TOEFL iBT at least 85 (tests taken on or before 20 January 2026; at least 4.5 on the revised scale for later tests), IELTS Academic 6.5 (generally no component below 6.0), or Cambridge C1 Advanced at grade C or above; TOEFL ITP and MyBest scores are not accepted, and English-medium schooling and certain IB/GCE English qualifications are accepted instead under the guidelines. International Undergraduate Program in Science (IUPS): TOEFL iBT 80 or IELTS Academic 6.0, PLUS Japanese at JLPT N3 (N2 for Biology), because IUPS students first complete six months of preliminary coursework in Japanese. Japanese-taught admission requires the EJU and degree-level Japanese. No CBSE/ISC English exemption is published.",
  scholarships: "The university's fees page states that applicants who pass its screening can receive full or partial exemption of tuition and/or the enrolment fee. The Monbukagakusho Honors Scholarship for Privately Financed International Students (the JASSO honours scholarship, ¥48,000 a month) is among the schemes the university's programme pages list for international students, alongside private-foundation scholarships applied for after enrolment. MEXT scholarships (Embassy or University Recommendation) cover the admission fee and tuition plus a stipend at MEXT's published rate. No automatic full undergraduate scholarship for new privately financed entrants is published.",
  feesNote: "The university's own fee table: undergraduate tuition ¥535,800 a year (¥267,900 per half year), enrolment (admission) fee ¥282,000, entrance examination fee ¥17,000. Tuition is paid in two instalments (May and November). The fee figures below are that annual tuition; the ¥282,000 enrolment fee is extra in the first year. IUPS students additionally pay for the six-month preliminary coursework before the degree: enrolment fee ¥84,600 and tuition ¥173,400 for the six months (see that stream's feeNote).",
  holistic: "Human Sciences selection is by documents (transcripts, a personal statement of about 700 words, two recommendation letters from teachers, English evidence and any standardised test results) — there is no written entrance examination in Japan for HUS. IUPS selection is by documents and the programme's published screening, with Japanese and English conditions. Japanese-taught special screening for privately financed international students is decided by the EJU, an English test and each faculty's own examinations; there is no personal-statement route.",
  streams: [
    { n: "Human Sciences International Undergraduate Degree Program (BA, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Application fee ¥17,000. October entry.", req: {
      cbse: "Osaka publishes NO CBSE percentage for HUS. Eligibility is twelve years of schooling outside Japan (Criteria in the guidelines), which CBSE Class XII satisfies. Applicants submit transcripts, a certificate of (expected) graduation, a personal statement and two teacher recommendations, plus English evidence at the published level. Standardised results (SAT, ACT, AP, IB, A-Levels) may be submitted as proof of upper-secondary completion/academic ability; no minimum score is published for them. Selection is on documents.",
      icse: "Treated the same way as CBSE: ISC Class XII satisfies the twelve-year schooling criterion, no ISC figure is published, and the application is transcripts, statement, two recommendations and English evidence at the published level (IELTS 6.5 / TOEFL iBT 85 or equivalent route).",
      ib: "The IB Diploma is one of the qualifications accepted for HUS eligibility, and IB English can serve as English evidence under the guidelines (English A at grade 4 or above; English B at Higher Level grade 4 or above). No IB total minimum is published.",
      al: "GCE A-Level is accepted for HUS eligibility — a minimum of three subjects at Advanced Level is required. No grade minimum is published. English evidence at the published level (or an accepted GCE/IB English route) is still required."
    } },
    { n: "International Undergraduate Program in Science (IUPS) (BSc, English and Japanese)", fee: 535800, feeNote: "Degree annual tuition ¥535,800. PLUS the one-off enrolment (admission) fee of ¥282,000 on entering the undergraduate programme. BEFORE the degree, students complete six months of preliminary coursework: enrolment fee ¥84,600 plus tuition ¥173,400 for the six months — those preliminary charges are not inside the annual figure. IUPS application fee ¥26,800.", req: {
      cbse: "Osaka publishes NO CBSE percentage for IUPS. The published academic route is a strong science record examined through the qualifications the programme lists (IB, GCE A-Level or the EJU — Chemistry and Physics, and Mathematics Course 2 — are the named routes in the programme's published requirements), together with TOEFL iBT 80 / IELTS 6.0 and Japanese at JLPT N3 (N2 for Biology). A CBSE applicant should confirm with the programme office which listed route their Class XII record can support before applying — CBSE marks alone are not a named route.",
      icse: "Treated the same way as CBSE: no ISC figure is published, and ISC marks alone are not a named IUPS route — the published routes are IB, A-Level or EJU-based, with TOEFL iBT 80 / IELTS 6.0 and JLPT N3 (N2 for Biology). Confirm eligibility with the programme office first.",
      ib: "The IB Diploma is a named IUPS route: the published expectation is Mathematics, Physics and Chemistry at Higher Level. English at TOEFL iBT 80 / IELTS 6.0 and Japanese at JLPT N3 (N2 for Biology) are also required, because the preliminary coursework and part of the degree are in Japanese.",
      al: "GCE A-Level is a named IUPS route (science subjects, with Mathematics). English at TOEFL iBT 80 / IELTS 6.0 and Japanese at JLPT N3 (N2 for Biology) are also required."
    } },
    { n: "Undergraduate faculties — Japanese-taught (special screening for privately financed international students)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Entrance examination fee ¥17,000.", req: {
      cbse: "Japanese-taught route. Osaka publishes no CBSE percentage. Applicants need EJU results and a TOEFL score when they apply (TOEFL is not required for Foreign Studies, Health Sciences and Dentistry); selection uses the EJU and English results set by each faculty plus the faculty's own written examinations and other tests. CBSE Class XII provides the schooling background only; degree-level Japanese is required.",
      icse: "Treated identically to CBSE: no ISC figure is published; EJU results plus an English test (faculty exceptions as noted) and the faculty's own examinations decide, in Japanese.",
      ib: "The IB Diploma is a recognised entrance qualification, but this selection still runs on the EJU and faculty examinations as published. Japanese-taught throughout.",
      al: "A-Levels are a recognised entrance qualification, but the EJU and faculty examinations still apply for this route. No A-Level grade table is published."
    } }
  ]
},

/* ================= 5. Tohoku University =================
   Main sources: Tohoku University "Fees & Expenses"
   (tohoku.ac.jp/en/admissions/tuition_fees.html); Future Global
   Leadership (FGL) programme pages and application guide
   (insc.tohoku.ac.jp). */
{
  name: "Tohoku University",
  short: "Tohoku",
  link: "https://www.tohoku.ac.jp/en/admissions/tuition_fees.html",
  living: 1320000,
  livingNote: "Tohoku's own Fees & Expenses material puts monthly living expenses in Sendai at around ¥110,000 a month. Figure used is that published monthly figure annualised: ¥110,000 × 12 = ¥1,320,000 a year.",
  english: "FGL (English-taught): TOEFL iBT (including Home Edition) 79 or above, or IELTS Academic 6.0 or above; MyBest scores are not accepted, and the score must be from a test dated October 2023 or later for the cycle checked. Applicants who attended middle/high school taught mainly in English for four years or more in the listed countries (which do NOT include India) may substitute a school letter — an Indian applicant should plan to submit a test score. No Japanese is required for the FGL entrance examination. Japanese-taught admission requires the EJU and degree-level Japanese.",
  scholarships: "Tohoku's fees page states that students who find it difficult to pay for economic reasons may be granted a waiver of one half or the whole of the entrance fee and/or one third, one half or the whole of the tuition fee, on application and screening. Tohoku has also announced a scholarship covering half or all of the new international tuition for roughly one third of international students from 2027 — check the current published terms before relying on it. MEXT scholarships (Embassy or University Recommendation) cover the admission fee and tuition plus a stipend at MEXT's published rate.",
  feesNote: "Tohoku's own Fees & Expenses table: undergraduate application fee ¥17,000, admission fee ¥282,000, tuition ¥535,800 a year — the figures used below. ⚠️ Change announced: Tohoku's published material for 2027 entry (including the new Gateway College guide, which succeeds the FGL undergraduate programme from 2027) gives tuition of ¥900,000 a year for international students — defined as students who need a student visa — enrolling from April 2027, described as a planned amount subject to change, while the general fees page still shows ¥535,800 without that distinction. Confirm which rate applies to your intake with the admissions office before budgeting; the ¥282,000 admission fee applies either way.",
  holistic: "FGL selection is on documents — standardised examination scores in the designated subjects, the English test score and school records — under the FGL application guide; there is no personal-statement or recommendation-letter route of the UK/US kind. Japanese-taught admission is by the EJU and faculty screening. The FGL undergraduate courses are being succeeded by Tohoku's Gateway College from 2027 — check the current guide for the intake you are applying to.",
  streams: [
    { n: "FGL — Advanced Molecular Chemistry (AMC) (BSc, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 on the university's general fees page. PLUS the one-off admission fee of ¥282,000 in the first year. FGL application fee ¥5,000. ⚠️ For international students enrolling from 2027, Tohoku's published programme material gives a planned tuition of ¥900,000 a year (see feesNote) — confirm the rate for your intake.", req: {
      cbse: "Tohoku publishes NO CBSE percentage for FGL. Eligibility is twelve years of education in a non-Japanese system. The academic requirement is standardised examination scores in Mathematics, Physics and Chemistry, chosen from GCE A-Levels, IB, ACT, AP, the EJU or other national standardised examinations (scores from more than one test may be combined). CBSE Class XII results alone are not one of the named routes — a CBSE applicant needs one of the named examinations (the EJU is the most direct) covering those three subjects, plus TOEFL iBT 79+ or IELTS 6.0+.",
      icse: "Treated the same way as CBSE: ISC satisfies the twelve-year condition, no ISC figure is published, and standardised scores in Mathematics, Physics and Chemistry from a named examination (A-Levels, IB, ACT, AP or EJU) plus TOEFL iBT 79+ or IELTS 6.0+ are required.",
      ib: "The IB Diploma is one of the named standardised routes for FGL: scores in Mathematics, Physics and Chemistry are required. No IB total minimum is published in the FGL guide material checked. TOEFL iBT 79+ or IELTS 6.0+ also required.",
      al: "GCE A-Levels are one of the named standardised routes: Mathematics, Physics and Chemistry scores are required for AMC. No grade minimum is published in the FGL guide material checked. TOEFL iBT 79+ or IELTS 6.0+ also required."
    } },
    { n: "FGL — International Mechanical and Aerospace Engineering (IMAC-U) (BEng, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 on the university's general fees page. PLUS the one-off admission fee of ¥282,000 in the first year. FGL application fee ¥5,000. ⚠️ Planned ¥900,000 a year for international students enrolling from 2027 (see feesNote) — confirm for your intake.", req: {
      cbse: "No CBSE percentage is published. As for AMC: twelve years of non-Japanese schooling, plus standardised examination scores in Mathematics, Physics and Chemistry from a named examination (GCE A-Levels, IB, ACT, AP, EJU or another national standardised examination; combinations across tests are accepted), plus TOEFL iBT 79+ or IELTS 6.0+. CBSE marks alone are not a named route.",
      icse: "Treated the same way as CBSE: no ISC figure is published; named-examination scores in Mathematics, Physics and Chemistry plus the English test at the published level are required.",
      ib: "IB is a named route: Mathematics, Physics and Chemistry scores required; no IB total minimum published in the guide material checked. English test at TOEFL iBT 79+ or IELTS 6.0+ also required.",
      al: "A-Levels are a named route: Mathematics, Physics and Chemistry required; no grade minimum published in the guide material checked. English test at the published level also required."
    } },
    { n: "FGL — Applied Marine Biology (AMB) (BSc, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 on the university's general fees page. PLUS the one-off admission fee of ¥282,000 in the first year. FGL application fee ¥5,000. ⚠️ Planned ¥900,000 a year for international students enrolling from 2027 (see feesNote) — confirm for your intake.", req: {
      cbse: "No CBSE percentage is published. Requirement: twelve years of non-Japanese schooling, plus standardised examination scores in Mathematics and any two of Physics, Chemistry or Biology from a named examination (GCE A-Levels, IB, ACT, AP, EJU or another national standardised examination), plus TOEFL iBT 79+ or IELTS 6.0+. CBSE marks alone are not a named route.",
      icse: "Treated the same way as CBSE: no ISC figure is published; named-examination scores in Mathematics plus two sciences, and the English test at the published level, are required.",
      ib: "IB is a named route: Mathematics plus two of Physics, Chemistry or Biology required; no IB total minimum published in the guide material checked. English test also required.",
      al: "A-Levels are a named route: Mathematics plus two of Physics, Chemistry or Biology required; no grade minimum published in the guide material checked. English test also required."
    } }
  ]
},

/* ================= 6. Nagoya University =================
   Main sources: Nagoya University tuition and living-cost pages
   (en.nagoya-u.ac.jp/admissions/financial/costs); G30 Admission
   Requirements for Undergraduate Students, Academic Year 2027
   (admissions.g30.nagoya-u.ac.jp). */
{
  name: "Nagoya University",
  short: "Nagoya",
  link: "https://en.nagoya-u.ac.jp/admissions/financial/costs/",
  living: 1158000,
  livingNote: "Nagoya's own living-costs page estimates monthly expenses at ¥86,500–¥106,500 in total (accommodation ¥30,000–¥50,000, food ¥30,000, utilities ¥10,000, telecommunications ¥5,000, insurance ¥1,500, other personal expenses ¥10,000). Figure used is the midpoint of Nagoya's published range, ¥96,500 a month = ¥1,158,000 a year.",
  english: "G30 (English-taught): IELTS Academic 6.0, TOEFL iBT 80, or Duolingo English Test 110, per the AY2027 G30 admission requirements (tests must be recent — from December 2024 or later for the 2027 cycle); applicants with three or more consecutive years of English-medium secondary education including the final year are exempt on a certificate from their school. Japanese-taught admission for privately financed international students requires the EJU (with published minimum scores by school) plus TOEFL iBT or IELTS, and degree-level Japanese. No CBSE/ISC English-mark exemption as such is published — the exemption is by years of English-medium schooling, which many CBSE/ISC students will meet, evidenced by a school letter.",
  scholarships: "The Nagoya University Global 30 Undergraduate Scholarship is published for G30 entrants: full tuition for four years plus a stipend of ¥500,000 in total, awarded on the G30 application. Nagoya also operates tuition waiver arrangements, and MEXT scholarships (Embassy or University Recommendation) cover the registration fee and tuition plus a stipend at MEXT's published rate. Scholarship selection is competitive and tied to the admission application — no award is automatic.",
  feesNote: "Nagoya's own pages state that tuition is ¥535,800 a year (¥267,900 a semester) regardless of nationality — the same for international and Japanese students — plus a one-time registration (admission) fee of ¥282,000. The G30 application fee for undergraduates is ¥10,000 under the AY2027 requirements. The fee figures below are that annual tuition; the ¥282,000 registration fee is extra in the first year. Nagoya notes that if tuition is revised, the new rate applies from the date the revision takes effect.",
  holistic: "G30 selection is in two stages: document screening (transcripts, graduation or prospective-graduation certificate, English evidence, two essays — motivation and programme-specific — and at least one teacher reference, two recommended), then an interview or oral examination by video call; for science and engineering programmes the interview includes oral questions at high-school level in the relevant subjects. There is no written entrance examination in Japan for G30. Japanese-taught admission has no essay route: EJU scores and the university's own examinations decide.",
  streams: [
    { n: "G30 — Automotive Engineering (BEng, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off registration (admission) fee of ¥282,000 in the first year. G30 application fee ¥10,000.", req: {
      cbse: "Nagoya publishes NO CBSE percentage for G30, but CBSE (and CISCE) Class XII holders ARE eligible under the published categories: twelve years of schooling completed outside Japan, evidenced by stamped transcripts covering at least the last two years and a prospective-graduation certificate. Standardised tests (SAT, ACT, AP, EJU) are not compulsory for this category but are strongly recommended, and strong Mathematics and Physics results matter for Automotive Engineering — the programme's published benchmarks are around SAT Mathematics 760+ or IB 40/42 for this programme. English: test at the published level, or the English-medium schooling exemption (three or more consecutive years including the final year, certified by the school).",
      icse: "Treated together with CBSE in the G30 categories: ISC Class XII holders are eligible on the twelve-year schooling route with stamped transcripts and a prospective-graduation certificate; no ISC percentage is published. Standardised tests are recommended rather than compulsory; English by test or by the English-medium schooling exemption.",
      ib: "The IB Diploma (or predicted scores) is an eligible qualification for G30. No university-wide IB minimum is published; programme benchmarks are published as guidance — for Automotive Engineering, around IB 40/42 with strong Higher Level Mathematics and Physics. Document screening, then an interview with an oral examination in Mathematics and Physics.",
      al: "Cambridge / GCE A-Levels (or predicted grades in three or more subjects) are an eligible qualification for G30. No grade minimum is published; strong Mathematics and Physics results are expected for Automotive Engineering. Document screening, then interview/oral examination."
    } },
    { n: "G30 — Physics / Chemistry, School of Science (BSc, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off registration (admission) fee of ¥282,000 in the first year. G30 application fee ¥10,000.", req: {
      cbse: "No CBSE percentage is published. CBSE Class XII holders are eligible on the twelve-year schooling route (stamped transcripts, prospective-graduation certificate). Relevant Class 11–12 subjects are expected — Mathematics and Physics for Physics; Mathematics and Chemistry for Chemistry. Standardised tests are strongly recommended: the published guidance benchmarks for Physics are around SAT 1400+ / Mathematics 720+ or IB 38/42 with Mathematics/Physics at Higher Level 6–7. English by test (IELTS 6.0 / TOEFL iBT 80 / Duolingo 110) or the English-medium schooling exemption.",
      icse: "Treated together with CBSE: ISC eligible on the schooling route, no ISC percentage published, relevant subjects expected, standardised tests strongly recommended, English by test or exemption as for CBSE.",
      ib: "IB (final or predicted) is an eligible qualification. Published guidance benchmark for Physics: around IB 38/42 with Mathematics and Physics at Higher Level 6–7. No binding minimum is published. Interview includes an oral examination in the relevant sciences.",
      al: "A-Levels (final or predicted, three or more subjects) are an eligible qualification. No grade minimum is published; Mathematics plus Physics or Chemistry at a strong level are expected for the respective programme. Interview/oral examination follows document screening."
    } },
    { n: "G30 — Social Sciences, Law / Economics (BA, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off registration (admission) fee of ¥282,000 in the first year. G30 application fee ¥10,000.", req: {
      cbse: "No CBSE percentage is published. CBSE Class XII holders are eligible on the twelve-year schooling route with stamped transcripts and a prospective-graduation certificate. Standardised tests are optional for this category but strengthen an application. Two essays and a teacher reference are required of all G30 applicants. English by test (IELTS 6.0 / TOEFL iBT 80 / Duolingo 110) or the English-medium schooling exemption (three or more consecutive years including the final year).",
      icse: "Treated together with CBSE: ISC eligible on the schooling route, no ISC percentage published, essays and reference required, English by test or exemption.",
      ib: "IB (final or predicted) is an eligible qualification; no IB minimum is published for Social Sciences. Document screening on transcripts, essays and reference, then interview.",
      al: "A-Levels (final or predicted, three or more subjects) are an eligible qualification; no grade minimum is published for Social Sciences. Document screening, then interview."
    } }
  ]
},

/* ================= 7. Kyushu University =================
   Main sources: Kyushu University "Payment of tuition"
   (kyushu-u.ac.jp/en/admission/fees/payment) and the Application
   Instructions for the International Undergraduate Programs,
   October 2027 (kyushu-u.ac.jp). */
{
  name: "Kyushu University",
  short: "Kyushu",
  link: "https://www.kyushu-u.ac.jp/en/admission/fees/payment/",
  living: 0,
  livingNote: "Kyushu University does not publish a single living-cost estimate on the pages checked, so no living figure is used here. Its International Undergraduate Program instructions do publish a funds figure for the student-visa process — evidence of a balance of ¥1,560,000 (¥130,000 a month for twelve months) — but that is a visa funds requirement, not a Kyushu living-cost estimate. For context only, JASSO's 2023 survey puts average living costs excluding tuition at about ¥82,000 a month in the Kyushu region — a JASSO figure, not a university estimate.",
  english: "International Undergraduate Programs (English-taught): for Engineering, TOEFL iBT at least 80 on the previous 120-point scale (4.0 on the revised scale; MyBest scores not accepted) or IELTS Academic at least 6.5 (One Skill Retake not accepted), with scores dated before January 2025 not accepted — or proof of at least four years of secondary education conducted in English. Japanese-taught admission requires the EJU and degree-level Japanese. No CBSE/ISC English-mark exemption is published; the four-years-in-English route is the published alternative to a test score.",
  scholarships: "Kyushu's International Undergraduate Program instructions publish a half-tuition exemption for the first year (both semesters) for eligible privately financed entrants — students holding only a foreign nationality, qualified outside Japan, living outside Japan at application and entering on a new student visa: the first-year total falls from ¥817,800 to ¥549,900. The Kyushu University International Undergraduate Scholarship for Engineering students (¥60,000 a month) is published for later years by annual selection. ⚠️ Kyushu has announced changes to its enrolment-fee and tuition support programmes from AY2027, under which its own financial-reasons exemption is not available to international students — read the current announcement before relying on any exemption. MEXT scholarships cover the enrolment fee and tuition plus a stipend at MEXT's published rate.",
  feesNote: "Kyushu's own fee table: tuition ¥267,900 per semester — ¥535,800 a year — for undergraduate schools; enrolment (admission) fee ¥282,000 for undergraduate schools, with an undergraduate examination fee of ¥17,000 in the general table. The International Undergraduate Program application fee is ¥10,000 for applicants holding only a foreign nationality. The fee figures below are the annual tuition; the ¥282,000 enrolment fee is extra in the first year (first-year total before any exemption: ¥817,800). Kyushu notes that the published tuition is subject to change and that new fees apply if changed.",
  holistic: "International Undergraduate Program selection is by preliminary document screening (application form, essays, transcripts, the required standardised test score report and English evidence, sent by registered mail after online application) followed by a secondary screening with an online interview. Applicants may apply to only one programme for the October intake. Japanese-taught admission has no essay route: the EJU and faculty screening decide.",
  streams: [
    { n: "International Undergraduate Program in Engineering (BEng, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year — first-year total ¥817,800 before exemption, or ¥549,900 with the published first-year half-tuition exemption for eligible entrants. Application fee ¥10,000 (foreign nationality only).", req: {
      cbse: "Kyushu publishes NO CBSE percentage for this programme. Eligibility is twelve years of schooling outside Japan (or an accepted equivalent), completed or expected by 30 September for October entry. Every applicant must submit an official score from one of the standardised tests the programme designates (the EJU, SAT, ACT, GCE A-Level, AP and IB are the accepted set, with programme-specific subject requirements) — CBSE Class XII results alone do not meet the standardised-test requirement, so a CBSE applicant needs one of those tests as well. English: TOEFL iBT 80 (previous scale) / IELTS 6.5, or four or more years of secondary education in English.",
      icse: "Treated the same way as CBSE: ISC satisfies the twelve-year schooling condition, no ISC percentage is published, and a designated standardised test score (EJU, SAT, ACT, A-Level, AP or IB) must be submitted in addition, with English at the published level or the four-years-in-English route.",
      ib: "The IB Diploma is both an accepted entrance qualification and one of the designated standardised tests for this programme, with programme-specific subject requirements. No IB total minimum was published in the instructions checked. English evidence at the published level still applies unless the four-years-in-English condition is met.",
      al: "GCE / International A-Level is both an accepted entrance qualification and one of the designated standardised tests, with programme-specific subject requirements. No grade minimum was published in the instructions checked. English at the published level, or the four-years-in-English route."
    } },
    { n: "International Undergraduate Program in Bioresource and Bioenvironment (BSc, School of Agriculture, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year — first-year total ¥817,800 before exemption, or ¥549,900 with the published first-year half-tuition exemption for eligible entrants. Application fee ¥10,000 (foreign nationality only).", req: {
      cbse: "No CBSE percentage is published. Eligibility and the standardised-test requirement are as for the Engineering programme: twelve years of schooling outside Japan, plus an official score from one of the designated tests (EJU, SAT, ACT, GCE A-Level, AP or IB, with this programme's subject requirements — science subjects for this programme). CBSE marks alone do not meet the test requirement. This programme has two admission types (Type A and Type B) with their own published instructions — check which type you are applying under. English evidence is required of applicants in the categories the instructions specify.",
      icse: "Treated the same way as CBSE: no ISC percentage is published; twelve-year schooling plus a designated standardised test score, under the Type A / Type B instructions for this programme.",
      ib: "The IB Diploma is an accepted qualification and one of the designated standardised tests, with this programme's subject requirements. No IB total minimum was published in the instructions checked.",
      al: "GCE / International A-Level is an accepted qualification and one of the designated standardised tests, with this programme's subject requirements. No grade minimum was published in the instructions checked."
    } },
    { n: "School of Interdisciplinary Science and Innovation (BSc, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 (¥267,900 a semester). PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year. Application fee ¥10,000 (foreign nationality only).", req: {
      cbse: "No CBSE percentage is published. The school admits international students through Kyushu's International Undergraduate Program route: twelve years of schooling outside Japan, a designated standardised test score (EJU, SAT, ACT, GCE A-Level, AP or IB) with the school's subject requirements, essays and transcripts at document screening, then an online interview. CBSE marks alone do not meet the standardised-test requirement. English evidence as published in the school's current instructions.",
      icse: "Treated the same way as CBSE: no ISC percentage is published; schooling qualification plus a designated standardised test score, essays and interview, per the school's current instructions.",
      ib: "The IB Diploma is an accepted qualification and one of the designated standardised tests for this route. No IB total minimum was published in the instructions checked.",
      al: "GCE / International A-Level is an accepted qualification and one of the designated standardised tests for this route. No grade minimum was published in the instructions checked."
    } }
  ]
},

/* ================= 8. Hokkaido University =================
   Main sources: Hokkaido University "Student Fees"
   (global.hokudai.ac.jp/admissions/student-fees); ISP Fees &
   Scholarships (oia.hokudai.ac.jp/isp); MJSP programme material
   (global.hokudai.ac.jp). */
{
  name: "Hokkaido University",
  short: "Hokkaido",
  link: "https://www.global.hokudai.ac.jp/admissions/student-fees/",
  living: 1170000,
  livingNote: "Hokkaido University's own MJSP programme material publishes estimated living expenses of ¥960,000–¥1,380,000 a year in Sapporo (housing and utilities ¥420,000–¥540,000, study expenses ¥120,000–¥180,000, food ¥240,000–¥420,000, miscellaneous ¥180,000–¥240,000). Figure used is the midpoint of that published annual range, ¥1,170,000.",
  english: "ISP (English-taught): IELTS 6.0, TOEFL iBT 79 or Duolingo English Test 110, per the programme's published guidance — or English-medium schooling as the guidelines allow. MJSP (English-taught): English evidence is required under the MJSP guidelines, and Japanese is built into the programme — entrants without intermediate Japanese start with the Intensive Japanese Course before the degree; no Japanese is needed to apply for the October (intensive-course) route. Japanese-taught admission requires the EJU and degree-level Japanese. No CBSE/ISC English-mark exemption is published.",
  scholarships: "ISP Scholarship Programme: for the October 2026 intake the university waived the entire enrolment fee and the first semester's tuition for all ISP bachelor's students except MEXT scholars; after the first semester, tuition for one year or half a year is waived for selected students on annual selection — the waiver is not automatic beyond the first semester. The ISP is also a MEXT priority-placement programme (about four MEXT places for October 2027 entry were published). MJSP: for students entering in April 2028 the enrolment fee and the first year's tuition are waived in full (except MEXT scholars), with full or half tuition waivers by selection from the second year. Hokkaido also operates general entrance-fee and tuition waivers for students in financial difficulty, on application.",
  feesNote: "Hokkaido's own student-fees table: undergraduate entrance examination fee ¥17,000, entrance (admission) fee ¥282,000, tuition ¥535,800 a year, paid in two instalments (May and November). Both English-taught bachelor's programmes (ISP and MJSP) publish the same figures: enrolment fee ¥282,000 and tuition ¥535,800 a year. The fee figures below are that annual tuition; the ¥282,000 entrance fee is extra in the first year, subject to the programme waivers described under scholarships. MJSP's application fee is ¥5,000; the MJSP Intensive Japanese Course semester costs ¥181,200 with no application or enrolment fee.",
  holistic: "ISP and MJSP selection is by documents and an online interview under each programme's application guidelines — MJSP requires a personal statement (including a section on reasons for applying, 400–500 words in the published form). There is no written entrance examination in Japan for either programme. Japanese-taught admission has no statement route: the EJU and faculty screening decide.",
  streams: [
    { n: "Integrated Science Program (ISP) (BSc, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off enrolment (admission) fee of ¥282,000 in the first year — both waived as published for the October 2026 intake (enrolment fee in full, first-semester tuition waived); check the current intake's terms. October entry.", req: {
      cbse: "Hokkaido publishes NO CBSE percentage for ISP. Eligibility is twelve years of school education completed outside Japan by the September before October entry, which CBSE Class XII satisfies. Applicants submit transcripts and the documents in the ISP application guidelines, with English evidence at the published level (IELTS 6.0 / TOEFL iBT 79 / Duolingo 110, or the guidelines' English-medium schooling route). Selection is by document screening and online interview; no separate standardised test score is published as a requirement.",
      icse: "Treated the same way as CBSE: ISC Class XII satisfies the twelve-year schooling condition, no ISC figure is published, and English evidence at the published ISP level plus documents and interview decide.",
      ib: "The IB Diploma is a recognised entrance qualification for ISP. No IB point minimum is published in the programme material checked. English evidence at the published level still applies unless the guidelines' schooling route is met.",
      al: "A-Levels are a recognised entrance qualification for ISP. No grade minimum is published in the programme material checked. English evidence at the published level still applies."
    } },
    { n: "Modern Japanese Studies Program (MJSP) (BA, English-taught)", fee: 535800, feeNote: "Annual tuition ¥535,800 for the bachelor's degree. PLUS the one-off enrolment (admission) fee of ¥282,000 — waived in full, with the first year's tuition, for students entering in April 2028 as published (except MEXT scholars). MJSP application fee ¥5,000. Students starting with the Intensive Japanese Course pay ¥181,200 for that semester (no application or enrolment fee for the course).", req: {
      cbse: "Hokkaido publishes NO CBSE percentage for MJSP. Eligibility is twelve years of schooling outside Japan. Applicants register online (first call in autumn, second call in winter for the published cycle), submit transcripts, a personal statement on the programme's form and English evidence as the guidelines require, and are interviewed online. Applicants with intermediate Japanese may enter the bachelor's in April; all others enter in October via the Intensive Japanese Course and start the degree the following April.",
      icse: "Treated the same way as CBSE: ISC satisfies the schooling condition, no ISC figure is published; online registration, transcripts, personal statement and online interview, with the October intensive-course route for those without intermediate Japanese.",
      ib: "The IB Diploma is a recognised entrance qualification for MJSP. No IB point minimum is published. The April direct-entry route requires intermediate Japanese; otherwise entry is via the October Intensive Japanese Course.",
      al: "A-Levels are a recognised entrance qualification for MJSP. No grade minimum is published. Japanese condition as for IB: intermediate Japanese for April entry, otherwise the intensive-course route."
    } },
    { n: "Undergraduate faculties — Japanese-taught (privately financed international student selection)", fee: 535800, feeNote: "Annual tuition ¥535,800. PLUS the one-off entrance (admission) fee of ¥282,000 in the first year. Undergraduate entrance examination fee ¥17,000.", req: {
      cbse: "Japanese-taught route. Hokkaido publishes no CBSE percentage. Privately financed international applicants are selected faculty by faculty principally on the EJU (Japanese as a Foreign Language plus the subjects each faculty designates) and the faculty's own screening. CBSE Class XII provides the twelve-year schooling background only; degree-level Japanese is required.",
      icse: "Treated identically to CBSE: no ISC figure is published; the EJU in the faculty's designated subjects plus faculty screening decide, in Japanese.",
      ib: "The IB Diploma is a recognised entrance qualification, but this selection still runs on the EJU and faculty screening as published. Japanese-taught throughout.",
      al: "A-Levels are a recognised entrance qualification, but the EJU and faculty screening still apply for this route. No A-Level grade table is published."
    } }
  ]
},

/* ================= 9. Waseda University =================
   Main sources: Waseda application guides for September 2025
   entry — School of Political Science and Economics (AO),
   School of Social Sciences (TAISI) and School of International
   Liberal Studies (waseda.jp) — and Waseda's English-based
   undergraduate admissions brochure (admission-ebro.w.waseda.jp).
   Waseda charges tuition per school; figures below are the
   tuition portion for 2025 entry from those guides. */
{
  name: "Waseda University",
  short: "Waseda",
  link: "https://www.waseda.jp/inst/admission/undergraduate/system/international/#anc_4",
  living: 1680000,
  livingNote: "Waseda's own English-based admissions brochure estimates living expenses in Tokyo at ¥140,000 a month in total (accommodation, food and utilities, and other personal expenses). Figure used is that published monthly estimate annualised: ¥140,000 × 12 = ¥1,680,000 a year.",
  english: "Waseda's English-based undergraduate programmes require an English test score (TOEFL iBT or IELTS are the standard routes in the schools' application guides) unless the applicant's schooling qualifies under the guide's English-medium provisions; the guides checked publish no single university-wide minimum score — each school's current application guide governs, and scores must be within their validity period. Japanese is not required for the English-based programmes. Japanese-based undergraduate admission for international students runs through the EJU plus Waseda's own examinations, and requires degree-level Japanese. No CBSE/ISC English-mark exemption is published.",
  scholarships: "Waseda publishes reserved scholarships for successful international applicants, decided on admission results with no separate application — for SILS the published award is ¥500,000 a year, and a partial tuition-waiver scholarship for privately financed international students (50% of annual tuition) is published in the same material. Waseda also lists scholarships from external foundations for enrolled international students, applied for after enrolment. MEXT scholarships (Embassy or University Recommendation) cover the admission fee and tuition plus a stipend at MEXT's published rate. Awards are competitive; none is automatic for all entrants.",
  feesNote: "Waseda is private: tuition is set per school and is much higher than at the national universities. Every school below charges an admission (registration) fee of ¥200,000, paid once at enrolment — it is NOT inside the tuition figures used here. The fee figures are the published annual TUITION portion for September 2025 entry from each school's own application guide; the guides' first-year totals, including the admission fee and small charges (library/reading-room, academic association and student health fees), are: SPSE ¥1,288,000, Social Sciences ¥1,256,800, SILS ¥1,693,000. At SPSE, tuition rises from the second year (see that stream's feeNote). Waseda notes that tuition and other fees are subject to change.",
  holistic: "Waseda's English-based admissions (AO admissions) are decided on documents — school transcripts, standardised test results where the school requires or accepts them, English evidence and the school's own application materials — with interviews for shortlisted applicants in some schools. There is no written entrance examination in Japan for the English-based programmes. Japanese-based admission is by the EJU and Waseda's own faculty examinations.",
  streams: [
    { n: "School of Political Science and Economics — English-based (SPSE) (BA, English-taught)", fee: 1081000, feeNote: "Annual TUITION ¥1,081,000 in the first year (¥540,500 per semester), rising to ¥1,281,000 a year (¥640,500 per semester) from the second year, per the school's published fee table. PLUS the one-off admission fee of ¥200,000 at enrolment. First-year total including the admission fee and small charges: ¥1,288,000.", req: {
      cbse: "Waseda publishes NO CBSE percentage for SPSE. Applicants apply through the school's AO admissions with transcripts and the standardised test results the current guide specifies (the school accepts various types of standardised tests; CBSE Class XII results form part of the school record but the guide does not publish an Indian-board conversion or minimum). Check the current SPSE application guide for the test list for your entry year. English evidence per the guide; no Japanese required.",
      icse: "Treated the same way as CBSE: no ISC percentage or conversion is published; application is by transcripts, the guide's specified standardised tests and English evidence through AO admissions.",
      ib: "The IB Diploma is among the qualifications SPSE's AO admissions consider; no IB point minimum is published in the guide material checked. English evidence per the guide.",
      al: "A-Levels are among the standardised qualifications SPSE's AO admissions consider; no grade minimum is published in the guide material checked. English evidence per the guide."
    } },
    { n: "School of Social Sciences — TAISI (BA in Social Sciences, English-taught)", fee: 1051000, feeNote: "Annual TUITION ¥1,051,000 (¥525,500 per semester), per the school's published fee table for September 2025 entry. PLUS the one-off admission fee of ¥200,000 at enrolment. First-year total including the admission fee and small charges: ¥1,256,800.", req: {
      cbse: "Waseda publishes NO CBSE percentage for the School of Social Sciences. The school states that it welcomes applicants from all over the world and accepts various types of standardised tests — the current TAISI application guide lists what must be submitted; no Indian-board conversion or minimum is published. Application is by documents through the school's admissions, with English evidence per the guide; no Japanese required.",
      icse: "Treated the same way as CBSE: no ISC figure is published; documents, the guide's accepted standardised tests and English evidence decide.",
      ib: "The IB Diploma is among the qualifications the school considers under its published acceptance of various standardised tests; no IB minimum is published in the guide material checked.",
      al: "A-Levels are among the standardised qualifications the school considers; no grade minimum is published in the guide material checked."
    } },
    { n: "School of International Liberal Studies — SILS (BA, English-taught)", fee: 1490000, feeNote: "Annual TUITION ¥1,490,000 (¥745,000 per semester), per the school's published initial-year fees. PLUS the one-off admission (entrance) fee of ¥200,000 at enrolment. First-year total including the entrance fee and the student health fee: ¥1,693,000.", req: {
      cbse: "Waseda publishes NO CBSE percentage for SILS. Admission is on the application documents in the school's current guide — transcripts, English evidence and the standardised results the guide specifies — with no Indian-board conversion or minimum published. No Japanese is required for this English-taught degree (Japanese language study is available and partly required as a subject, but it is not an entry condition).",
      icse: "Treated the same way as CBSE: no ISC figure is published; documents and English evidence per the current SILS guide decide.",
      ib: "The IB Diploma is among the qualifications SILS considers; no IB point minimum is published in the guide material checked.",
      al: "A-Levels are among the qualifications SILS considers; no grade minimum is published in the guide material checked."
    } }
  ]
},

/* ================= 10. Keio University =================
   Main sources: Keio University AY2027 Academic Fees and
   Expenses for Undergraduate Faculties and the PEARL and GIGA
   (Winter AO) application guidebooks (keio.ac.jp); Keio
   International Center living-cost pages (ic.keio.ac.jp). */
{
  name: "Keio University",
  short: "Keio",
  link: "https://www.keio.ac.jp/en/",
  living: 1860000,
  livingNote: "Keio's International Center publishes monthly living costs of approximately ¥130,000–¥180,000 (housing ¥75,000–¥108,000, food ¥30,000–¥60,000, plus books, transport, insurance, phone and miscellaneous items). Figure used is the midpoint of Keio's published range, ¥155,000 a month = ¥1,860,000 a year.",
  english: "PEARL and GIGA are taught in English and selected on documents in English; applicants submit English test evidence (TOEFL iBT or IELTS) under each programme's current guidebook unless their schooling qualifies under the guidebook's provisions — no single Keio-wide minimum score is published on the pages checked, so the current PEARL/GIGA guidebook governs. Japanese is not required for PEARL or GIGA entry (Japanese classes are provided). All other Keio faculties are Japanese-taught: admission for international students is through the EJU plus Keio's own examinations, with an English test also required for most faculties, and degree-level Japanese is essential. No CBSE/ISC English-mark exemption is published.",
  scholarships: "GIGA (Winter AO) applicants can apply at application time for the programme's named scholarships — including the MEXT scholarship by university recommendation, and the Mentor Mitakai, Yoshiaki Ishii and Masatada Kobayashi scholarships, the last of which covers the first year's academic and admission fees and then pays ¥1,000,000 a year; only one such award can be held. Keio also publishes the Keio University Scholarship for undergraduates including privately financed international students (¥250,000 or ¥500,000 a year). PEARL applicants are considered under Keio's general scholarship arrangements for international students. All awards are competitive and none is automatic.",
  feesNote: "Keio is private and charges by faculty. Its AY2027 fee table for undergraduate faculties gives annual TUITION of ¥1,040,000 in Economics and ¥1,220,000 in Policy Management and in Environment and Information Studies — the figures used below. Every new student also pays a one-off admission fee of ¥200,000, which is NOT inside the tuition figures. First-year totals including the admission fee, the ¥70,000 registration fee, facilities fees and small charges are ¥1,558,350 for Economics and ¥1,841,350 for each Shonan Fujisawa faculty. Keio revises the registration, tuition and facilities fees each year on a sliding scale, so later years cost more. The application fee is ¥35,000 for both PEARL and GIGA.",
  holistic: "PEARL and GIGA are both selected on documents only — no interview and no travel to Japan is required: school records, the standardised qualification for the programme, English evidence, and the programme's own application materials (GIGA's Winter AO includes its own statements/activities record). Japanese-taught faculties have no such route: the EJU and Keio's own examinations decide.",
  streams: [
    { n: "PEARL — Program in Economics for Alliances, Research, and Leadership (BA in Economics, English-taught)", fee: 1040000, feeNote: "Annual TUITION ¥1,040,000 for 2027 entrants (Faculty of Economics), per Keio's AY2027 fee table. PLUS the one-off admission fee of ¥200,000 at enrolment. First-year total including admission, registration (¥70,000) and facilities fees: ¥1,558,350; later years were ¥1,358,250 a year at the published schedule, and Keio revises fees annually on a sliding scale. Application fee ¥35,000.", req: {
      cbse: "Keio publishes NO CBSE percentage for PEARL, and CBSE Class XII alone is NOT PEARL's published route: PEARL's application is built on the IB Diploma or the SAT (with English test evidence) — a CBSE applicant should plan on the SAT route and check the current PEARL guidebook before applying. About 100 places across three application periods for September entry. Selection is on documents only.",
      icse: "Treated the same way as CBSE: no ISC figure is published and ISC alone is not the published PEARL route — the IB Diploma or SAT route, with English evidence, per the current guidebook. Documents only.",
      ib: "The IB Diploma is one of PEARL's two published qualification routes. No IB point minimum is published in the guidebook material checked. English test evidence is submitted with the application; selection is on documents only.",
      al: "A-Levels are not one of PEARL's two published routes (IB Diploma or SAT) on the material checked — an A-Level applicant should check the current PEARL guidebook for whether their qualification can be considered, or plan on the SAT. No grade minimum is published."
    } },
    { n: "GIGA — Faculty of Policy Management (BA, English-taught, Shonan Fujisawa Campus)", fee: 1220000, feeNote: "Annual TUITION ¥1,220,000 for 2027 entrants (Faculty of Policy Management), per Keio's AY2027 fee table. PLUS the one-off admission fee of ¥200,000 at enrolment. First-year total including admission, registration (¥70,000) and facilities fees: ¥1,841,350. Application fee ¥35,000 (Winter AO).", req: {
      cbse: "Keio publishes NO CBSE percentage for GIGA. GIGA admission for international applicants is the Winter AO: a document-only selection on school records, English evidence and the programme's application materials, for September entry (or April entry in the published cycle). About 50 GIGA places a year across the two Shonan Fujisawa faculties (about 25 per faculty); applicants may apply to only one faculty in a year. Check the current Winter AO guidebook for the exact document list.",
      icse: "Treated the same way as CBSE: no ISC figure is published; Winter AO document selection on school records, English evidence and the programme's materials.",
      ib: "The IB Diploma is an accepted qualification for the GIGA Winter AO document selection. No IB point minimum is published in the guidebook material checked.",
      al: "A-Levels are an accepted qualification for the GIGA Winter AO document selection. No grade minimum is published in the guidebook material checked."
    } },
    { n: "GIGA — Faculty of Environment and Information Studies (BA, English-taught, Shonan Fujisawa Campus)", fee: 1220000, feeNote: "Annual TUITION ¥1,220,000 for 2027 entrants (Faculty of Environment and Information Studies — the same published tuition as Policy Management). PLUS the one-off admission fee of ¥200,000 at enrolment. First-year total including admission, registration (¥70,000) and facilities fees: ¥1,841,350. Application fee ¥35,000 (Winter AO).", req: {
      cbse: "No CBSE percentage is published for GIGA. As for Policy Management: the Winter AO is a document-only selection on school records, English evidence and the programme's application materials; about 25 of the roughly 50 annual GIGA places are in this faculty, and only one faculty may be applied to in a year. A strong Mathematics/information background is relevant to this faculty's subjects, but no CBSE subject minimum is published.",
      icse: "Treated the same way as CBSE: no ISC figure is published; Winter AO document selection as for Policy Management.",
      ib: "The IB Diploma is an accepted qualification for the GIGA Winter AO document selection. No IB point minimum is published in the guidebook material checked.",
      al: "A-Levels are an accepted qualification for the GIGA Winter AO document selection. No grade minimum is published in the guidebook material checked."
    } }
  ]
}

] };
