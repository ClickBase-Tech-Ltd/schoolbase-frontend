export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
};

const baseResourceArticles: ResourceArticle[] = [
  {
    slug: "manage-school-fees-nigeria",
    title: "How to Manage School Fees in Nigeria",
    description: "A practical process for setting school charges, issuing bills, recording payments and following up balances with clear records.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Start with a complete, approved fee schedule",
        paragraphs: [
          "Good fee administration begins before a bill is sent. List each charge the school intends to collect, identify which pupils it applies to, state the period it covers and record who approved it. Separate tuition from other items such as transport, meals, uniforms or activity charges so a family can understand what makes up the total.",
          "For each class and term, prepare one controlled schedule with an effective date. If a charge changes after billing begins, record the reason, approval and affected accounts instead of silently editing the original amount. This keeps the school’s explanation consistent when a parent asks how a balance was calculated.",
        ],
        bullets: ["Use a stable student identifier on every bill", "Show the charge, amount, due date and payment instructions", "Keep a dated record of approved changes"],
      },
      {
        heading: "Issue statements and match every payment",
        paragraphs: [
          "Give each family a statement that shows the opening balance, new charges, payments, credits and closing balance. A simple example: if a pupil begins the term owing ₦12,000, receives a ₦95,000 term bill and pays ₦60,000, the remaining balance is ₦47,000 (₦12,000 + ₦95,000 − ₦60,000). The arithmetic is straightforward; reliable source records make it trustworthy.",
          "Record a payment when it is confirmed, not merely promised. Capture the date, amount, channel, reference and account it belongs to. For bank transfers, reconcile the statement or provider record against the school’s ledger. Issue a receipt and avoid recording the same transaction twice when a parent sends a screenshot and the bank entry arrives later.",
        ],
      },
      {
        heading: "Reconcile collections and review exceptions",
        paragraphs: [
          "At a regular interval, compare the fee ledger with cash records, bank statements and payment-provider reports. Investigate differences such as a missing reference, a reversed transaction, an overpayment or a payment assigned to the wrong child. Make corrections through an auditable adjustment rather than deleting history.",
          "A useful review shows billed amounts, amounts received, credits, refunds and balances by class and charge type. Restrict who can approve refunds or write-offs, and have another authorized person review material adjustments. Store financial records securely and give staff only the access needed for their role.",
        ],
      },
      {
        heading: "Communicate balances with care",
        paragraphs: [
          "Use a predictable reminder sequence and a respectful tone. A reminder should identify the school, pupil, term, amount outstanding, due date and a safe way to ask a question. Before sending, verify that the recipient and student account match. Avoid posting pupil names or balances in public groups or sending account details to an unverified number.",
          "If a family disputes a charge, pause repeated reminders while the school checks the statement and supporting record. Record the question, response, agreed correction or next step. A payment plan, where the school chooses to offer one, should be documented with dates and amounts so both parties share the same expectation.",
        ],
      },
      {
        heading: "Build a repeatable close-of-term routine",
        paragraphs: [
          "Before a new term, confirm the approved schedule, enrolled pupils, discounts and opening balances. During the term, review unmatched payments and overdue accounts. At close, reconcile the books, explain adjustments, carry forward verified balances and archive statements under the school’s retention rules.",
          "Fee practices and obligations can differ by school and jurisdiction. This guide is operational information, not tax, legal or accounting advice. Nigerian schools should confirm current requirements with the relevant authorities and a qualified local adviser rather than treating a software workflow as proof of compliance.",
        ],
      },
    ],
    faqs: [
      { question: "What should a school fee statement include?", answer: "Show the student and billing period, each charge, opening balance, payments and credits, closing balance, due date, and a clear support contact." },
      { question: "How often should school payments be reconciled?", answer: "Choose a cadence that fits transaction volume and internal controls. Frequent reconciliation makes unmatched items easier to investigate; record who completed and reviewed it." },
    ],
    relatedSlugs: ["manage-outstanding-school-fees", "school-financial-management-best-practices", "manage-school-financial-reports"],
  },
  {
    slug: "calculate-students-termly-results",
    title: "How to Calculate Students’ Termly Results",
    description: "A transparent method for combining assessment components, checking totals and explaining term results consistently.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Agree the assessment scheme first",
        paragraphs: [
          "A term result is only meaningful when teachers know what is being measured and how each component contributes. Before assessments begin, publish the school’s approved component names, maximum scores, weights, rounding rule and any subject-specific exceptions. Do not assume every class or subject uses the same scheme.",
          "For example, a school may choose continuous assessment out of 40 and an examination out of 60. This is an example, not a universal rule. If a pupil earns 32 out of 40 and 45 out of 60, the term score is 77 out of 100. If the components use different maxima, convert each to its agreed weighted contribution before adding.",
        ],
      },
      {
        heading: "Calculate contributions and total carefully",
        paragraphs: [
          "For a weighted component, use: contribution = (score earned ÷ maximum possible score) × component weight. Suppose a project is worth 20% and a pupil scores 18 out of 25: (18 ÷ 25) × 20 = 14.4 percentage points. Apply the same method to each component, then add the contributions. Keep intermediate precision until the final total unless the approved policy says otherwise.",
          "Check that the weights add to 100% for a percentage scheme, and confirm that every entered score is within the allowed range. A missing assessment is not automatically zero: the school should follow its documented approach for absence, exemption, late work or incomplete records.",
        ],
      },
      {
        heading: "Review the source records before publishing",
        paragraphs: [
          "Teachers should verify marks against their assessment records, and an authorized reviewer should check unusual values, missing components and calculation exceptions. Use a small test set that includes a perfect score, zero, a fractional contribution, and a pupil with an approved exemption. Compare the result with a hand calculation before using a spreadsheet or platform for the full class.",
          "Keep a correction trail: what changed, who made or approved it, when it changed, and why. If a result has already been shared, follow the school’s correction process and tell the appropriate recipients. Do not overwrite the only copy of the original record.",
        ],
      },
      {
        heading: "Use grades and comments consistently",
        paragraphs: [
          "If the school converts totals into grades, maintain one approved grade scale with clear inclusive boundaries. A scale such as A from 80 to 100 is only an illustration; schools should use their own authorized policy. Define how rounding is applied at boundaries so two pupils with equivalent marks are treated consistently.",
          "Written comments should add context to the number. Describe an observable strength and a practical next step, using language that is respectful and understandable to families. A comment should not disclose another pupil’s information or make a diagnosis that the school is not qualified to make.",
        ],
      },
      {
        heading: "Communicate what the result does and does not say",
        paragraphs: [
          "A term score summarizes performance under a particular assessment design. It is not a complete picture of a learner’s ability, effort or circumstances. Explain the components used, the reporting period and where a parent can raise a correction question. Give teachers a consistent route for resolving disagreements about source marks.",
          "Assessment rules vary across schools, curricula and examining bodies. Confirm the scheme with the school’s academic leadership and applicable education authority. SchoolBase can support calculation and review workflows, but the school remains responsible for approving its assessment policy and published records.",
        ],
      },
    ],
    faqs: [
      { question: "How do I calculate a weighted term score?", answer: "For each component, divide the score earned by its maximum, multiply by that component’s agreed weight, and add the contributions. Apply the school’s documented rounding rule." },
      { question: "Should an absent pupil automatically receive zero?", answer: "Not without checking the school’s policy. Absence, approved exemption and missing data may require different treatment." },
    ],
    relatedSlugs: ["calculate-cumulative-averages", "prepare-school-report-card", "calculate-class-positions"],
  },
  {
    slug: "prepare-school-report-card",
    title: "How to Prepare a School Report Card",
    description: "A clear report-card workflow covering verified marks, readable summaries, teacher comments, approvals and secure distribution.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Design the report around its audience",
        paragraphs: [
          "A report card should help a learner and family understand progress and what to do next. Decide which information is useful for the age group and school programme: subjects, assessment totals, grades, attendance summary, teacher comments, promotion information where applicable, and the reporting period. Use labels that families can interpret without a separate glossary.",
          "Keep the layout consistent from subject to subject. Show the maximum score or grading scale when that context matters, and distinguish a blank, exempt, pending or unavailable mark from a genuine zero. A polished design cannot compensate for unclear definitions.",
        ],
      },
      {
        heading: "Prepare and validate source information",
        paragraphs: [
          "Start from approved class lists, subject assignments and assessment records. Resolve duplicate student identities, missing marks and unapproved changes before generating reports. Check that each result belongs to the intended learner, subject and term. When a school has parallel classes or similar names, stable internal identifiers help prevent mix-ups.",
          "Review a sample report from each class or grade level. Recalculate selected totals independently, confirm grade boundaries, verify attendance counts against the source register, and check that comments match the right learner. Then have the designated academic lead approve the reporting set.",
        ],
      },
      {
        heading: "Write comments that lead to action",
        paragraphs: [
          "Useful comments are specific, constructive and based on observed work. Instead of “needs improvement,” describe an area and a next step: “Practise showing each step in fraction problems; the weekly examples in the exercise book are a good place to begin.” Recognize effort or progress where there is evidence, while avoiding promises about future performance.",
          "Use a review checklist for tone, spelling, relevance and confidentiality. Comments should not compare a child with classmates, reveal personal information, or label the learner. Where a concern needs a private conversation, invite the family to speak directly with the school rather than placing sensitive detail on a report distributed widely.",
        ],
      },
      {
        heading: "Approve, distribute and correct securely",
        paragraphs: [
          "Define who prepares, checks, approves and releases reports. Restrict draft access to the staff who need it and publish only after approval. If reports are shared digitally, verify recipient identity and follow the school’s access rules. Printed copies should be handed to the correct family and stored so other pupils’ information is not visible.",
          "Create a correction process for errors discovered after release. Record the original version, correction, approver and date, then issue the corrected report through a secure channel. Do not leave an inaccurate report in circulation merely because the term has ended.",
        ],
      },
      {
        heading: "Use a repeatable end-of-term checklist",
        paragraphs: [
          "A practical sequence is: confirm the active class list; close assessment entry; resolve missing or disputed records; calculate and independently check totals; draft comments; review and approve; generate reports; distribute; and record any corrections. Set internal deadlines that allow teachers and reviewers time to do careful work.",
          "Report-card formats and assessment rules are school-specific. Confirm requirements with school leadership and the relevant curriculum or education authority. A digital system can help organize the workflow, but it does not replace the school’s responsibility to review and authorize each report.",
        ],
      },
    ],
    faqs: [
      { question: "What information belongs on a report card?", answer: "Include the reporting period, learner identity, subjects and approved results, any necessary grading context, attendance summary if used, constructive comments and school-approved sign-off." },
      { question: "Who should approve report cards?", answer: "The school should name an authorized reviewer, such as the academic lead or head teacher, and document who may release final reports." },
    ],
    relatedSlugs: ["prepare-end-of-term-school-reports", "calculate-students-termly-results", "organize-school-examination-records"],
  },
  {
    slug: "manage-private-schools-ghana",
    title: "How to Manage Private Schools in Ghana",
    description: "A practical operating framework for Ghanaian private schools, with attention to records, finance, staffing, communication and local verification.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Build management around clear responsibilities",
        paragraphs: [
          "A private school runs through connected responsibilities: leadership, teaching, admissions, finance, safeguarding, facilities and family communication. Map who owns each recurring task, who can approve it, and who covers when that person is unavailable. Small schools may assign several roles to one person, but separation of sensitive duties still matters.",
          "Write down a short operating calendar for the academic year, including enrollment checkpoints, fee billing, staff planning, assessments, reporting and maintenance. Confirm dates against current guidance from Ghana’s education authorities and the school’s approved calendar; do not rely on an old template when dates or requirements can change.",
        ],
      },
      {
        heading: "Keep reliable pupil and staff records",
        paragraphs: [
          "Use a consistent learner record with the school-approved identifiers and fields needed for admissions, teaching, attendance and contact. Limit collection to information the school has a purpose to use, restrict access, correct errors promptly and keep a secure backup. Establish a process for transfers, withdrawals and record requests rather than leaving old accounts active indefinitely.",
          "Maintain staff files and role assignments with similar care. A current responsibility list helps leadership know who can approve marks, payments, leave or parent communications. Access to sensitive records should follow job responsibilities and be reviewed when staff change roles or leave.",
        ],
      },
      {
        heading: "Control fees, cash and spending",
        paragraphs: [
          "Prepare an approved term budget and fee schedule, issue itemized statements, provide receipts and reconcile collections against bank or payment-provider records. Track unpaid balances using verified student accounts and a private reminder process. For purchases, set approval thresholds, require supporting documentation and separate the person requesting a payment from the person who authorizes it where practicable.",
          "Review actual income and spending against the plan at regular management meetings. Investigate variances instead of simply carrying them forward. Financial and tax obligations depend on the school’s legal form, activities and current rules; obtain advice from Ghanaian professionals and confirm requirements with the responsible agencies.",
        ],
      },
      {
        heading: "Support teaching quality and family trust",
        paragraphs: [
          "Give teachers a clear term plan, subject assignments and expectations for attendance, assessment and feedback. Provide time to review results before release. Leadership should look for recurring support needs—missing materials, timetable clashes, staff workload or delayed marking—and address their causes rather than relying on last-minute reminders.",
          "Tell families how to contact the school, when they can expect updates and how to raise a concern. Share information through approved channels and avoid disclosing pupil records in public messages. A documented response process makes communication fairer and helps staff handle difficult questions consistently.",
        ],
      },
      {
        heading: "Use technology as an operating aid, not a substitute",
        paragraphs: [
          "A school platform can connect admissions, learner records, fee activity, attendance and reporting, but only if staff understand the workflow and the school governs the information. Start with one process, train its users, review whether records are accurate and expand only when the first process is stable.",
          "Ghana’s education, privacy, employment, tax and financial requirements may change and may differ by institution type. This article is general operational guidance, not a statement of Ghanaian law. Before adopting a policy, verify current official guidance and consult an appropriately qualified local adviser.",
        ],
      },
    ],
    faqs: [
      { question: "Which Ghanaian authority should a school consult?", answer: "The appropriate authority depends on the issue and school type. Confirm current responsibilities through official Ghana government and education-agency sources instead of relying on a third-party checklist." },
      { question: "Can one person handle all school finance tasks?", answer: "In a small school that may happen, but use compensating checks such as independent review of bank reconciliation, receipts and adjustments." },
    ],
    relatedSlugs: ["manage-private-schools-nigeria", "create-school-budget", "keep-accurate-student-records"],
  },
  {
    slug: "calculate-cumulative-averages",
    title: "How to Calculate Students’ Cumulative Averages",
    description: "Learn when to use a simple or weighted cumulative average and how to handle missing terms and rounding transparently.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Define what the cumulative figure represents",
        paragraphs: [
          "A cumulative average combines results across more than one reporting period. Before calculating it, decide whether each term counts equally or whether the school has approved different weights. Also decide which subjects are included, how exemptions and transfer records are handled, and whether the figure is reported as a percentage, grade point or another measure.",
          "Do not mix schemes without explanation. A percentage average, a grade-point average and a weighted subject score are different calculations. Publish the method to staff and families before using it for promotion or other consequential decisions.",
        ],
      },
      {
        heading: "Use the method that matches the policy",
        paragraphs: [
          "For equally weighted terms, add the valid term scores and divide by the number of included terms. If results are 68, 74 and 79, the average is (68 + 74 + 79) ÷ 3 = 73.67. If term weights differ, calculate a weighted mean: add each score multiplied by its weight, then divide by the sum of included weights.",
          "For example, if scores of 70 and 80 have approved weights of 40% and 60%, the weighted average is (70 × 0.40) + (80 × 0.60) = 76. This example illustrates arithmetic only; it does not prescribe a school grading policy.",
        ],
      },
      {
        heading: "Handle missing periods and subject changes deliberately",
        paragraphs: [
          "A missing term should not silently become zero or disappear from the denominator. Identify whether it represents absence, a transfer, an exemption or incomplete data, and apply the school’s documented rule. If a pupil joined during the year, report which periods are included and avoid comparing the figure as if the pupil had a complete record.",
          "When combining subjects, check that different maximum scores are normalized if the policy intends each subject to contribute equally. Adding raw marks from a subject out of 50 and one out of 100 would give the latter more influence unless that is the explicit design.",
        ],
      },
      {
        heading: "Validate and explain the final number",
        paragraphs: [
          "Test the calculation using an independent spreadsheet or hand calculation. Verify the included results, weights, denominator and rounding rule, then review edge cases such as all-zero scores, an exemption, a missing term and a score near a grade boundary. Keep a calculation note so another authorized staff member can reproduce the result.",
          "Show the reporting period and method alongside the average. A cumulative figure is a summary, not a substitute for subject-level feedback or a conversation about progress. Schools should use their approved academic policy and applicable curriculum guidance, not an unverified online formula.",
        ],
      },
    ],
    faqs: [
      { question: "Should every term have equal weight?", answer: "Only if the school’s approved policy says so. State the weights and calculation method before the results are used." },
      { question: "How many decimal places should be shown?", answer: "Choose a consistent rounding rule that fits the school’s reporting policy, keep full precision during calculation, and apply rounding at the same stage for every learner." },
    ],
    relatedSlugs: ["calculate-students-termly-results", "calculate-class-positions", "prepare-school-report-card"],
  },
  {
    slug: "create-school-budget",
    title: "How to Create a School Budget",
    description: "A step-by-step school budgeting guide for estimating income, prioritizing costs, reviewing scenarios and tracking actuals.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Set the budget period and involve the right people",
        paragraphs: [
          "Choose a budget period that matches the school’s planning cycle and cash-flow needs. Gather the head of school, finance lead and managers responsible for teaching, facilities, transport or other major activities. Give each person a clear deadline and a standard template so estimates can be compared.",
          "Start with the school’s purpose and planned activities, not last year’s totals alone. Ask what the school expects to deliver, which costs are essential, what has changed and which assumptions remain uncertain. Record those assumptions explicitly so leadership can revisit them when enrollment or prices differ from expectation.",
        ],
      },
      {
        heading: "Estimate income conservatively",
        paragraphs: [
          "List expected income by source and timing: tuition, approved ancillary charges, grants or other confirmed receipts. Distinguish confirmed income from forecasts. If projected enrollment is 300 pupils and expected collected fees average ₦120,000 for the period, the simple gross estimate is ₦36,000,000; it is not cash already received and should be adjusted for billing schedules, discounts and collection assumptions.",
          "Use scenarios rather than presenting one uncertain number as certain. A base case, a lower-enrollment case and a delayed-collection case can help leadership decide what spending can safely proceed. Avoid counting the same income twice under different labels.",
        ],
      },
      {
        heading: "Plan costs by purpose and timing",
        paragraphs: [
          "Group costs into useful categories such as staff, learning materials, utilities, maintenance, transport, technology and administration. Separate recurring operating costs from one-time purchases, and note when payments are due. A budget can appear balanced annually and still run short in a month when fee collections arrive later than supplier obligations.",
          "For major projects, document the scope, estimate, approval and responsible owner. Include a contingency only where leadership has a reasoned basis for it; label it rather than hiding a cushion inside unrelated line items. Confirm tax and procurement treatment with qualified local professionals when needed.",
        ],
      },
      {
        heading: "Approve, monitor and adjust with an audit trail",
        paragraphs: [
          "Once managers review the draft, record the approved version, approval date and any conditions. Compare actual income and spending with budget monthly or at another cadence suitable to the school. For each material variance, record the cause, expected duration and proposed action. A variance may be timing, a changed need, a price change or an error, and each calls for a different response.",
          "Do not silently replace the approved budget. Use a controlled revision with reason and authorization. Give leadership a concise view of cash available, expected obligations, commitments and forecast balance, and preserve supporting invoices, receipts and bank records.",
        ],
      },
      {
        heading: "Make the budget usable across the school",
        paragraphs: [
          "Translate the approved plan into spending authority: who may request, review and approve purchases, which documents are required, and how urgent exceptions are recorded. Tell budget owners how to check their remaining allocation before committing funds. Revisit the forecast when enrollment, collections or essential costs change substantially.",
          "Budgeting practices and legal accounting requirements vary with a school’s structure and country. This guide is a planning aid, not a substitute for accounting or tax advice. Confirm the applicable requirements with the school’s adviser and relevant authorities.",
        ],
      },
    ],
    faqs: [
      { question: "Should the school budget use billed or collected fees?", answer: "Track both. Billed income explains the receivable; collected cash supports cash-flow planning. Make the difference visible instead of treating a bill as cash in hand." },
      { question: "How often should a school revise its budget?", answer: "Review actuals regularly and revise when material assumptions change. Keep the original approved plan and document each authorized revision." },
    ],
    relatedSlugs: ["school-financial-management-best-practices", "manage-school-expenses", "manage-school-financial-reports"],
  },
  {
    slug: "school-financial-management-best-practices",
    title: "Best Practices for School Financial Management",
    description: "Practical internal controls for school income, spending, approvals, reconciliation, records and financial reporting.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Make responsibilities and approvals explicit",
        paragraphs: [
          "Write down who may request, approve, process and review financial transactions. Where staffing allows, separate these duties so one person does not initiate a payment, authorize it, record it and reconcile the account without oversight. Small schools can use compensating checks such as a head teacher reviewing the bank reconciliation and supporting documents.",
          "Set approval limits based on the school’s risk and resources. Require a documented reason and supporting evidence for purchases, refunds, discounts and write-offs. Record temporary exceptions and review them rather than letting emergency practice become an invisible permanent rule.",
        ],
      },
      {
        heading: "Protect collections and record them consistently",
        paragraphs: [
          "Use numbered or otherwise traceable receipts and record cash promptly. For electronic payments, retain the provider reference and reconcile settlement reports against the bank. Match each receipt to a student or other payer account, charge type and period. Investigate duplicates, reversals, unassigned funds and amounts that do not match the invoice.",
          "Deposit cash using a documented routine and limit access to cash and payment credentials. Never share personal bank login details among staff. A payment screenshot can help locate a transaction, but confirmation should come from an authoritative account or provider record.",
        ],
      },
      {
        heading: "Reconcile, review and preserve evidence",
        paragraphs: [
          "Reconciliation compares the school’s books with independent evidence such as bank statements, payment-provider settlements, cash counts or approved invoices. A reviewer should sign and date the reconciliation, and unresolved items should have an owner and next action. Carrying an unexplained difference forward each month does not resolve it.",
          "Keep a reliable audit trail for changes to balances and budgets. Store statements, receipts, approvals and contracts in an access-controlled location with a backup and a retention schedule. Correct errors through dated adjustments instead of deleting the underlying record.",
        ],
      },
      {
        heading: "Use reports to support decisions",
        paragraphs: [
          "A useful monthly finance pack may show budget versus actuals, fee receivables by aging period, collections by channel, upcoming obligations and cash position. Keep each report’s period and definitions clear. For example, distinguish overdue billed fees from amounts not yet due, and show whether the total includes disputed or credited accounts.",
          "Leadership should investigate important differences and decide an action, owner and review date. Numbers without follow-through create paperwork rather than control. A small dashboard can help surface exceptions, but someone still needs to verify the source records and explain the movement.",
        ],
      },
      {
        heading: "Keep policies current and locally appropriate",
        paragraphs: [
          "Review the school’s finance procedures when payment methods, staffing, ownership or applicable rules change. Train the people who collect or approve money and make a safe reporting path available for suspected errors or misuse. Communicate fee changes to families before they take effect.",
          "This guide describes general operational controls. It does not state tax, audit or statutory requirements for a particular jurisdiction. Schools should confirm current obligations with relevant local authorities and qualified accounting or legal advisers.",
        ],
      },
    ],
    faqs: [
      { question: "What is the most important school finance control?", answer: "There is no single control for every school. Reliable records, independent reconciliation, clear approvals and prompt investigation of exceptions work together." },
      { question: "Can digital tools replace finance review?", answer: "No. Tools can make records easier to trace, but authorized people still need to check transactions, reconcile accounts and approve decisions." },
    ],
    relatedSlugs: ["create-school-budget", "manage-school-fees-nigeria", "manage-school-expenses"],
  },
  {
    slug: "manage-school-admissions-online",
    title: "How to Manage School Admissions Online",
    description: "Design an online admissions process that is clear for families and manageable for school staff, from enquiry through enrollment.",
    category: "Admissions and Records",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Map the real admissions journey",
        paragraphs: [
          "Before choosing a form, list the steps families and staff actually follow: enquiry, eligibility questions, application, document review, assessment or interview if used, decision, offer and enrollment. Assign an owner and expected next step to each stage. A process map reveals where families wait without an update or staff repeatedly ask for the same information.",
          "Tell applicants what information is required, why it is needed, how it will be used, whether supporting documents are required and how to request help. Ask only for information relevant to the school’s admission decision and enrollment process.",
        ],
      },
      {
        heading: "Design an accessible, low-friction application",
        paragraphs: [
          "Use concise instructions, clear field labels and a form that works on a phone. Allow applicants to review information before submission and explain what happens next. If a family may have limited data access or needs assistance, provide an alternative route that does not disadvantage them.",
          "Validate essential fields without making families repeat the entire application because of one correction. Make uploads optional unless they are actually needed at that stage. Tell users not to submit sensitive documents through an unapproved channel and provide a legitimate school contact for questions.",
        ],
      },
      {
        heading: "Protect and process applicant information",
        paragraphs: [
          "Limit access to application records to staff responsible for admissions. Use individual accounts, review permissions when roles change and avoid downloading entire applicant lists onto personal devices. Record decisions and document requests consistently. Keep a clear separation between application information and confirmed student records.",
          "Decide how long incomplete, declined and accepted applications are retained, then follow the school’s approved retention and deletion process. Privacy obligations differ by country and circumstance; check current official guidance and obtain qualified advice rather than assuming a generic web form satisfies local requirements.",
        ],
      },
      {
        heading: "Communicate decisions and reduce duplicate work",
        paragraphs: [
          "Acknowledge receipt with a reference number and expected response window. Give families an update if review takes longer than planned. When asking for missing information, identify the specific item and a safe submission method. For an offer, explain the deadline, enrollment steps and any approved payment information clearly.",
          "Track the stage, last contact date and next owner in one controlled system. Review incomplete applications by age and reason so the school can distinguish applicant delay from an internal bottleneck. Avoid promising admission, placement or a decision date before the school has authorized it.",
        ],
      },
      {
        heading: "Measure and improve the process",
        paragraphs: [
          "Useful operational measures include time from application to first response, applications awaiting documents, time spent at each review stage, and the share of records requiring correction. Define each measure and reporting period. The point is to locate friction, not to pressure staff to rush an important decision.",
          "Test the process as a family would: on a phone, with a slow connection and with a correction request. Update instructions when recurring questions appear. SchoolBase can help organize forms and records, but admissions criteria and final decisions remain with the school.",
        ],
      },
    ],
    faqs: [
      { question: "What should an online application collect?", answer: "Collect only the details needed for the stage and decision, explain why they are requested, and defer unnecessary information until enrollment." },
      { question: "How can a school avoid duplicate applicant records?", answer: "Use a consistent application reference, search before creating a new record, and define a careful merge process for confirmed duplicates." },
    ],
    relatedSlugs: ["manage-student-admissions-west-africa", "keep-accurate-student-records", "digitize-school-records"],
  },
  {
    slug: "prepare-school-timetable",
    title: "How to Prepare a School Timetable",
    description: "A practical scheduling process for balancing lesson requirements, staff availability, rooms, breaks and revisions.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Gather constraints before placing lessons",
        paragraphs: [
          "Start with the approved school day, class groups, subjects, required lesson periods, teachers, rooms and shared facilities. Identify fixed events, staff availability and classes that use specialized spaces. Confirm these details with the responsible leaders; a timetable built from an outdated subject allocation will need expensive rework.",
          "Separate hard constraints from preferences. A hard constraint is something the schedule must not violate, such as one teacher not teaching two classes at the same time. A preference may be a request to avoid a particular period where alternatives exist. Labeling the difference helps make trade-offs transparent.",
        ],
      },
      {
        heading: "Build a balanced draft",
        paragraphs: [
          "Allocate each class its required subject periods, then check teacher and room conflicts. Spread demanding or practical subjects across the week where possible rather than clustering every lesson at one end. Protect breaks, assemblies and transition time, and avoid assuming a teacher can move instantly between distant rooms.",
          "For example, if a teacher has 18 available periods and is assigned 16 lessons plus two duties, the schedule has no slack for a substitution or meeting. Reviewing workload across the full week can reveal these bottlenecks before publication.",
        ],
      },
      {
        heading: "Review the schedule with those who use it",
        paragraphs: [
          "Check the timetable class by class, teacher by teacher and room by room. Confirm lesson counts against the approved plan, look for consecutive periods that create fatigue or movement problems, and verify that shared resources are not double-booked. Have a second person review the draft using a conflict checklist.",
          "Invite focused feedback from staff and include a deadline. Ask people to report a specific conflict or operational issue, not simply whether they prefer another slot. Keep a dated draft so requested changes can be evaluated rather than applied informally without checking downstream effects.",
        ],
      },
      {
        heading: "Publish one controlled version",
        paragraphs: [
          "Label the final timetable with its effective date and version. Tell staff and families where to find the current copy, and withdraw superseded copies from noticeboards or message groups. A change should show which class, teacher, room and date it affects, with an authorized owner responsible for communicating it.",
          "Keep a change log for substitutions and permanent revisions. If the school uses both printed and digital schedules, make one version authoritative and update the other promptly. This reduces the risk that a student follows an old room or lesson time.",
        ],
      },
      {
        heading: "Revisit after the first weeks",
        paragraphs: [
          "Once classes begin, record recurring issues such as room shortages, late starts, staff clashes or overloaded days. Review patterns rather than changing the timetable after every isolated inconvenience. If a revision is needed, check all hard constraints again and communicate the start date clearly.",
          "Timetable rules depend on the school’s curriculum, age groups, calendar and local requirements. Confirm lesson allocations with academic leadership and the applicable education authority. A scheduling tool can detect conflicts, but the school must decide what a workable and fair week looks like.",
        ],
      },
    ],
    faqs: [
      { question: "What should be checked before publishing a timetable?", answer: "Verify required periods, teacher and room conflicts, breaks, shared facilities, effective date and a second-person review." },
      { question: "How should schools handle timetable changes?", answer: "Use an authorized change log, check the change’s effect on other classes and notify affected people before the revision takes effect." },
    ],
    relatedSlugs: ["improve-school-administration", "manage-school-attendance", "keep-accurate-student-records"],
  },
  {
    slug: "calculate-class-positions",
    title: "How to Calculate Class Positions",
    description: "A fair, transparent approach to ranking class results, handling ties and avoiding misleading comparisons.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Confirm that ranking is part of school policy",
        paragraphs: [
          "Before calculating a position, confirm that the school intends to rank learners and has an approved method. Position can affect how a child and family interpret achievement, yet it compresses a complex set of results into one comparison. Some schools may choose other ways to communicate progress.",
          "Define the comparison group, included subjects, treatment of exemptions, tie method and whether the ranking uses a total, mean or another approved measure. Publish the method to staff before results are entered so the rule is not chosen after seeing the outcomes.",
        ],
      },
      {
        heading: "Verify comparable scores",
        paragraphs: [
          "Only compare totals calculated under the same assessment scheme. Check that each included subject has the expected maximum and that missing or exempt scores follow policy. If one learner has fewer available marks because of an approved exemption, do not quietly compare a raw total with everyone else’s complete total.",
          "For a simple illustration, totals of 455, 430, 430 and 401 would rank first, second-tied, second-tied and fourth under a competition-ranking method. A dense-ranking method would label the next learner third. Neither convention is universally correct; use the one the school approved and explain it.",
        ],
      },
      {
        heading: "Handle ties and corrections consistently",
        paragraphs: [
          "A tie can occur when two pupils have the same result at the precision used for ranking. State whether ranks share a position and how the next position is assigned. Do not break a tie using an unannounced preference or a single subject selected after the calculation.",
          "Before publication, sort and independently check a sample, including tied scores and boundary cases. Resolve score errors through the school’s correction process and recalculate the affected group. Record the version and approval so staff can explain how the published position was reached.",
        ],
      },
      {
        heading: "Protect learner dignity and privacy",
        paragraphs: [
          "Position information is sensitive educational information. Share it only with authorized recipients and avoid public lists that expose individual performance. Consider whether each family needs a child’s position at all, or whether a report focused on subject strengths and next steps would be more useful.",
          "Never use a rank as the sole explanation of a learner’s ability, effort or future prospects. Explain the assessment period and comparison group, and provide a way to ask about a calculation. Handle corrections privately and respectfully.",
        ],
      },
      {
        heading: "Use the approved assessment rules",
        paragraphs: [
          "Ranking rules vary among schools and curricula. Confirm the school’s current policy with its academic leadership and relevant education guidance, especially before using positions for promotion or other significant decisions. This guide explains process, not a mandated formula.",
          "SchoolBase supports organized result entry and review workflows. The school remains responsible for deciding whether to rank, selecting its method, checking the data and controlling who can see the results.",
        ],
      },
    ],
    faqs: [
      { question: "What happens when two pupils have the same total?", answer: "Apply the school’s published tie convention consistently. Do not invent a tie-break rule after results are calculated." },
      { question: "Should class positions be displayed publicly?", answer: "Consider learner privacy and school policy. Individual results should be shared through an appropriately restricted channel, not a public notice." },
    ],
    relatedSlugs: ["calculate-students-termly-results", "calculate-cumulative-averages", "prepare-school-report-card"],
  },
  {
    slug: "manage-school-expenses",
    title: "How to Manage School Expenses",
    description: "A clear purchase-to-payment process for authorizing, documenting, paying and reviewing school expenses.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Require a clear business reason before spending",
        paragraphs: [
          "Every expense should connect to a school need, budget line or approved exception. Ask the requester to describe the item or service, quantity, timing, estimated cost and reason. For recurring contracts, note the renewal date and cancellation terms so a payment does not continue unnoticed.",
          "Compare quotations or alternatives for material purchases when practicable. Record why a supplier was selected, especially if there is only one available option or an urgent need. The goal is not paperwork for its own sake; it is a traceable decision another reviewer can understand.",
        ],
      },
      {
        heading: "Use purchase approvals and evidence",
        paragraphs: [
          "Set approval limits appropriate to the school’s size. The request, approval and payment should be attributable to named people. Where staffing permits, the approver should not be the same person who initiates and reconciles the transaction. For small teams, arrange a periodic independent review.",
          "Keep an order or written approval, delivery evidence, invoice and payment confirmation together. Check that quantity and price match what was authorized, and document partial deliveries or changes. Do not rely on a verbal approval for a transaction that will be hard to explain later.",
        ],
      },
      {
        heading: "Pay through controlled channels",
        paragraphs: [
          "Use the school’s approved account and verify supplier details before making or changing a payment. Confirm account changes through a known contact, not only the message that requests them. Protect online banking credentials and do not ask staff to share personal passwords.",
          "Record payment date, amount, bank or provider reference, payee and budget category. Match it to the supporting documents and include it in the reconciliation. If a payment is reversed, preserve the original transaction and record the reversal rather than deleting history.",
        ],
      },
      {
        heading: "Review spending against plan",
        paragraphs: [
          "Review actuals, commitments and remaining budget at a regular cadence. Separate a timing difference from a genuine overspend or changed requirement. For example, a supplier invoice may arrive in a different month than the school expected; that is important for cash planning even when the annual total remains within budget.",
          "Track repeat purchases, unusual price changes and unplanned costs. If an expense requires a budget transfer or exception, document who approved it and why. Keep an outstanding-action list for missing receipts and unresolved differences.",
        ],
      },
      {
        heading: "Make records easy to retrieve",
        paragraphs: [
          "Choose a consistent naming and filing approach by date, supplier, category or transaction reference. Restrict access to finance records, back them up and apply the school’s retention policy. When staff leave, transfer access and knowledge rather than leaving payment records in a personal mailbox.",
          "Legal procurement, tax and accounting obligations vary by country and organization. This is general operational guidance; check the rules that apply to the school with a qualified local adviser.",
        ],
      },
    ],
    faqs: [
      { question: "What documents should support an expense?", answer: "Keep the request or approval, supplier invoice, evidence of delivery where relevant, payment confirmation and any exception or adjustment approval." },
      { question: "How can a small school separate duties?", answer: "Where full separation is not possible, use compensating checks such as an independent review of statements, payments and reconciliation evidence." },
    ],
    relatedSlugs: ["create-school-budget", "school-financial-management-best-practices", "manage-school-financial-reports"],
  },
  {
    slug: "keep-accurate-student-records",
    title: "How to Keep Accurate Student Records",
    description: "A practical framework for consistent student identities, careful updates, access control, secure sharing and retention.",
    category: "Admissions and Records",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Define the record the school needs",
        paragraphs: [
          "Start with a list of records needed to educate and support each learner: identity and contact details, enrollment and class history, attendance, approved academic records and relevant emergency information. The school should document why each field is collected, who uses it and how the family can request a correction.",
          "Use a stable school identifier instead of relying on a name alone. Two learners may share a name, and spelling can change. Avoid creating a new identity record every year; preserve continuity while maintaining clear academic-year and class history.",
        ],
      },
      {
        heading: "Standardize entry and verify changes",
        paragraphs: [
          "Use consistent formats for names, dates, class codes and contact details. Provide staff with simple entry guidance and validation checks, but allow a documented correction path when a real record does not fit a field. Confirm important changes with an authorized source and record who updated them and when.",
          "Review duplicates, incomplete profiles and bounced contact details at planned intervals. A correction to a parent phone number can affect communication and safety, so do not copy updates from an unverified message without following the school’s identity-check process.",
        ],
      },
      {
        heading: "Limit access and sharing",
        paragraphs: [
          "Give staff access according to their role. A teacher may need assigned class information, while finance staff may need billing records; neither automatically needs every sensitive field. Review access when responsibilities change and disable accounts promptly when a user no longer needs them.",
          "Share student information only through channels approved by the school and only with the intended recipient. Avoid class-wide messages that expose private details, public spreadsheets or personal devices without safeguards. Train staff to check recipients before sending an attachment or report.",
        ],
      },
      {
        heading: "Keep backups and manage the record lifecycle",
        paragraphs: [
          "Maintain protected backups and periodically test that records can be restored. Decide how transfers, withdrawals, corrections and retention are handled. Preserve records for the period the school’s policy and applicable rules require, then securely dispose of information that no longer needs to be held.",
          "A backup is not a substitute for a retention policy. Keep a record of important exports and define who can retrieve them. For digital systems, understand how to request an export and how school data is treated when a service relationship ends.",
        ],
      },
      {
        heading: "Make accuracy part of normal school work",
        paragraphs: [
          "Assign an owner for each record type and schedule small reviews rather than waiting for end-of-year cleanup. Useful checks include active pupils missing a class, duplicate admission numbers, outdated contacts and marks attached to the wrong term. Correct issues close to their source and inform affected staff when necessary.",
          "Privacy and education-record rules differ by jurisdiction. Confirm the school’s duties with current official guidance and qualified advice. A school management platform can help organize information, but the school must decide what to collect and who may use it.",
        ],
      },
    ],
    faqs: [
      { question: "How often should student records be reviewed?", answer: "Set a regular cadence for contacts and enrollment data, and review relevant records when a learner changes class, status or school." },
      { question: "Should every staff member see every student record?", answer: "No. Access should match the work a person is authorized to perform and be reviewed when their role changes." },
    ],
    relatedSlugs: ["digitize-school-records", "manage-school-admissions-online", "manage-student-admissions-west-africa"],
  },
  {
    slug: "improve-school-administration",
    title: "How to Improve School Administration",
    description: "Reduce administrative friction by mapping workflows, assigning owners, standardizing records and reviewing service delays.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Find the bottleneck before buying a tool",
        paragraphs: [
          "Choose one recurring process that staff find difficult—such as enrollment, attendance follow-up, fee reconciliation or results approval. Walk through what happens today, who performs each step, what information is needed and where work waits. Ask the staff doing the task; the written policy may not describe the actual process.",
          "Note repeated entry, missing approvals, unclear ownership and handoffs that depend on one person’s memory. Estimate the time or delay using observations from the school rather than inventing a benchmark. A small verified baseline helps tell whether a change improved the process.",
        ],
      },
      {
        heading: "Clarify roles, inputs and handoffs",
        paragraphs: [
          "For each step, name a responsible owner, the information needed, the person who approves it and the expected next action. Define a backup owner for periods when the main person is away. Standard forms and checklists can make the work consistent without removing professional judgment.",
          "A clear handoff includes the record identifier, current status, pending issue and next owner. For instance, when an application moves from document review to a placement decision, staff should not have to reconstruct the whole history from scattered messages.",
        ],
      },
      {
        heading: "Reduce duplication while protecting checks",
        paragraphs: [
          "Enter information once where possible and reuse it only for a defined purpose. Remove duplicate spreadsheets only after confirming which record is authoritative and how old information will be archived. Keep approval and reconciliation checks that protect learners and school finances; faster processing is not an improvement if it increases errors.",
          "Use a short checklist for high-impact tasks such as publishing results, changing fee balances or sending a family communication. Separate routine processing from exceptions that need a supervisor. This helps staff focus attention where judgment is required.",
        ],
      },
      {
        heading: "Train people and measure the effect",
        paragraphs: [
          "Explain why a process is changing, demonstrate the complete task and give people a way to raise issues. Training should use realistic examples and cover common corrections, not only the ideal path. Assign a local point person to help colleagues during the first cycle.",
          "Review a small set of measures after launch: time to complete, records returned for correction, unresolved items and staff feedback. Compare like periods and explain changes in context. If the new process adds work without improving accuracy or service, revisit the design.",
        ],
      },
      {
        heading: "Adopt technology with care",
        paragraphs: [
          "A connected platform can reduce repeated entry and make ownership visible, but migration and setup require decisions about definitions, permissions and data quality. Start with a process that has a clear owner, prepare sample records, test access and agree how to correct errors before expanding.",
          "Keep a simple operating manual and review it when the school’s roles or needs change. SchoolBase supports workflows across school administration; it does not remove the need for leadership, staff training or appropriate controls.",
        ],
      },
    ],
    faqs: [
      { question: "What is a good first process to improve?", answer: "Choose a frequent, bounded workflow with a visible problem and an owner willing to test a change, such as attendance follow-up or fee receipt reconciliation." },
      { question: "How do you know an administrative change worked?", answer: "Define a baseline and a small set of measures in advance, then compare results and staff experience after the change." },
    ],
    relatedSlugs: ["digitize-school-records", "prepare-school-timetable", "benefits-school-management-software"],
  },
  {
    slug: "manage-outstanding-school-fees",
    title: "How to Manage Outstanding School Fees",
    description: "A respectful, accurate approach to tracking overdue balances, resolving disputes and agreeing documented next steps.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Make sure the balance is correct first",
        paragraphs: [
          "Before contacting a family about an outstanding amount, verify the student account, billing period, approved charges, credits, payments and any adjustment. Reconcile bank and provider records so a transfer that has arrived but is not yet matched is not treated as non-payment.",
          "A clear statement might show a ₦150,000 approved charge, a ₦100,000 confirmed payment and a ₦50,000 remaining balance. If the family disputes the amount, record the question and pause repeated collection messages while the school checks the underlying evidence.",
        ],
      },
      {
        heading: "Use a consistent, private reminder process",
        paragraphs: [
          "Set a schedule for reminders that accounts for the due date and the school’s communication preferences. Keep the wording factual and respectful: identify the school, billing period, amount shown as outstanding, a secure way to pay and a contact for questions. Do not use shaming language or disclose a pupil’s balance in a public group.",
          "Verify the recipient before sending. If several guardians are listed, follow the school’s authorization and communication rules. Do not include more personal or financial detail than needed to identify the account and resolve the issue.",
        ],
      },
      {
        heading: "Resolve questions and agree documented steps",
        paragraphs: [
          "Common reasons for a balance query include an unallocated payment, a credit not shown, a charge applied to the wrong term or a different understanding of the agreed fee. Assign one staff owner to investigate and respond with the relevant statement or correction.",
          "If the school chooses to offer a payment arrangement, write down the amount, dates, method and what happens if circumstances change. Confirm who has authority to approve it and record each installment against the account. Avoid promising that the arrangement changes school policy unless the appropriate leader has authorized that.",
        ],
      },
      {
        heading: "Report receivables in a useful way",
        paragraphs: [
          "A receivables report should distinguish current balances, overdue amounts, disputed items, approved plans and unallocated payments. Group aging periods only if they help staff act; ensure that the report’s date and definition are clear. A large total is not enough to decide which account needs follow-up.",
          "Review trends by term or charge type to improve billing clarity and planning. Restrict access to named account details, and give leadership an aggregated view where individual identities are not needed.",
        ],
      },
      {
        heading: "Stay within the school’s policies and local rules",
        paragraphs: [
          "Collection practices, fee terms and any consequences for unpaid amounts must follow the school’s agreements, approved policy and applicable local requirements. This guide does not prescribe legal remedies or authorize withholding educational services.",
          "When a family’s circumstances are difficult, a clear conversation may identify a practical next step. Keep records accurate and treat people consistently. Seek qualified local advice before adopting a new collection policy or changing a student’s access to services.",
        ],
      },
    ],
    faqs: [
      { question: "Should reminders be sent before checking payment records?", answer: "No. Reconcile recent payments and confirm the correct account and charge first to reduce incorrect or repeated notices." },
      { question: "Can schools publish a list of families who owe fees?", answer: "Avoid public disclosure of individual balances. Use private, authorized communication and verify local requirements with qualified advisers." },
    ],
    relatedSlugs: ["manage-school-fees-nigeria", "school-financial-management-best-practices", "improve-parent-school-communication"],
  },
  {
    slug: "prepare-end-of-term-school-reports",
    title: "How to Prepare End-of-Term School Reports",
    description: "Coordinate academic, attendance and administrative information into checked, approved end-of-term reports.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Plan the reporting cycle early",
        paragraphs: [
          "Set internal deadlines for mark entry, attendance closeout, teacher comments, review, approval and distribution. Work backward from the date families should receive reports and allow time to fix errors. Tell teachers which classes and subjects they own and how to flag a missing or disputed record.",
          "Agree which report elements are required for each learner group. A primary class may need different language or detail from a senior class. Keep the school’s approved grading and promotion rules in one current reference rather than relying on memory.",
        ],
      },
      {
        heading: "Close each source record carefully",
        paragraphs: [
          "Confirm the active enrollment list, class placements, subject assignments and attendance registers. Resolve transfers, withdrawals, approved exemptions and incomplete assessments before generating summaries. Record the source and owner of any correction so the report can be traced to its underlying information.",
          "Use a deadline for late submissions and an escalation path for unresolved gaps. Do not replace unknown information with a guessed value just to meet a print schedule. Where the school’s policy allows a pending report, clearly identify what remains to be completed and who will follow up.",
        ],
      },
      {
        heading: "Review results and comments",
        paragraphs: [
          "Recalculate a sample of totals independently and verify grade boundaries. Review attendance figures against the register and confirm that comments are attached to the intended learner. Look for impossible scores, repeated comments, unexplained blanks and changes made after a reviewer signed off.",
          "Comments should describe observed work and next steps in a respectful way. Set aside sensitive matters for a private conversation rather than placing them on a report that may be shared with multiple family members. Proofread names, term labels and dates before release.",
        ],
      },
      {
        heading: "Approve and distribute securely",
        paragraphs: [
          "Define who may approve final reports and who may distribute them. Keep drafts access-restricted and publish only the approved version. For digital delivery, use the school’s verified family access process; for printed copies, check the recipient and prevent other learners’ details from being visible.",
          "Record when the report set was approved and released. If a correction is needed later, preserve the original, document the change and issue a corrected copy through the same appropriately secure channel.",
        ],
      },
      {
        heading: "Close the cycle and improve next term",
        paragraphs: [
          "After distribution, note recurring problems: late marks, unclear grade rules, incomplete contact details or formatting that families struggle to read. Assign each improvement to an owner and put it into the next cycle’s plan. A short retrospective can prevent the same end-of-term rush from repeating.",
          "Assessment and reporting requirements vary by school and applicable curriculum. Confirm the current format and rules with academic leadership and relevant authorities. This article offers an operational workflow, not a substitute for official guidance.",
        ],
      },
    ],
    faqs: [
      { question: "How long should report preparation take?", answer: "Set dates based on the school’s number of learners, review process and available staff. Include time for corrections rather than scheduling distribution immediately after mark entry." },
      { question: "Who should receive end-of-term reports?", answer: "Follow the school’s verified guardian and learner access rules, and share only with authorized recipients." },
    ],
    relatedSlugs: ["prepare-school-report-card", "calculate-students-termly-results", "organize-school-examination-records"],
  },
  {
    slug: "digitize-school-records",
    title: "How to Digitize School Records",
    description: "Move from paper and scattered spreadsheets to controlled digital records through inventory, cleanup, migration, testing and training.",
    category: "Admissions and Records",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Inventory records and choose a sensible starting point",
        paragraphs: [
          "List where information currently lives: paper files, staff spreadsheets, messaging histories, accounting books and existing applications. For each set, identify its owner, purpose, format, sensitivity, age and whether it is authoritative. This inventory prevents a school from importing every old file without knowing what it contains.",
          "Choose a bounded first workflow such as current enrollment or a single fee cycle. Define what success means—records matched to the right learner, fewer duplicate entries or a reliable way to retrieve a report—and who can approve the result.",
        ],
      },
      {
        heading: "Clean data before migration",
        paragraphs: [
          "Standardize class names, dates, student identifiers and contact formats. Identify duplicates and incomplete entries, but do not merge records based only on a similar name. Assign uncertain cases to a knowledgeable staff member and retain the decision and evidence.",
          "Map each old column to a defined field in the new system. Decide what to do with obsolete or unknown values, and keep a protected copy of the original export for a limited, approved period. Remove access to working copies when migration and verification are complete.",
        ],
      },
      {
        heading: "Migrate in stages and verify",
        paragraphs: [
          "Test with a small sample that covers common and unusual cases. Compare source and destination record counts, selected values, relationships and calculations. Check that a class change, inactive learner or blank field behaves as expected. Fix the mapping before repeating the import at scale.",
          "Keep a migration log with date, owner, source file, mapping version, errors and approval. Make a rollback or recovery plan before moving important records, and do not delete the original paper or digital source until the school confirms that the migrated data is complete and accessible.",
        ],
      },
      {
        heading: "Set permissions, backups and retention",
        paragraphs: [
          "Create individual user accounts and assign access to the tasks each person performs. Protect administrator credentials, review access after role changes and use a secure backup process. Test restoration periodically; a backup that cannot be recovered is not a useful safeguard.",
          "Set retention and deletion rules for active, transferred and withdrawn records, following applicable obligations. Explain to staff where official records live and which copies are drafts. Avoid sending complete student files to personal email or storing them on unprotected shared devices.",
        ],
      },
      {
        heading: "Train and support the people doing the work",
        paragraphs: [
          "Demonstrate the full workflow, including correcting a mistake, finding a record and escalating an access problem. Provide short role-specific instructions and time to practise with safe sample data. Ask users to report friction and update the process before digitizing the next set.",
          "Digitization does not make a record accurate or compliant by itself. Schools should determine a lawful purpose, minimize what they collect and consult local privacy or education guidance when unsure. A platform can support organization; governance remains a school responsibility.",
        ],
      },
    ],
    faqs: [
      { question: "Should a school scan every historical paper file?", answer: "Not automatically. Inventory records, identify purpose and retention needs, then prioritize the records that are useful and appropriate to digitize." },
      { question: "When can original records be destroyed?", answer: "Only after the school verifies the digital copy and confirms the retention and legal requirements that apply. Seek qualified advice where the rule is unclear." },
    ],
    relatedSlugs: ["keep-accurate-student-records", "improve-school-administration", "benefits-school-management-software"],
  },
  {
    slug: "manage-school-attendance",
    title: "How to Manage School Attendance",
    description: "Create reliable attendance routines that help staff take, verify and follow up records while protecting learner information.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Define attendance categories and responsibility",
        paragraphs: [
          "Agree what the school records: present, absent, late, excused or another category appropriate to its policy. Define who takes attendance, by what time, how a correction is authorized and how a late arrival is recorded. If definitions vary between teachers, school-wide totals will not be comparable.",
          "Assign a backup for a teacher who is away and establish a way to identify a class with no completed register. A clear owner prevents a missing record from being mistaken for a fully attended day.",
        ],
      },
      {
        heading: "Record attendance close to the event",
        paragraphs: [
          "Take attendance at the point the school defines, using the current class list. Review names carefully and record the time or session if the policy needs it. Correct an accidental mark through a traceable process so the school can distinguish the original entry from the correction.",
          "Avoid marking all unconfirmed learners as absent merely because the register is incomplete. A class with no submitted attendance should be flagged as missing data and followed up with the responsible staff member.",
        ],
      },
      {
        heading: "Follow up absences consistently and privately",
        paragraphs: [
          "Set a threshold and owner for checking unexplained absences, consistent with school policy and applicable guidance. Verify the guardian contact before sending a message, keep the wording neutral and avoid revealing details about other learners. Record the contact attempt and any correction or response that affects the register.",
          "Repeated absence may require a conversation with the family and school support staff. Treat each case with care; attendance data alone does not explain why a learner is away. Escalate according to the school’s safeguarding process where a concern requires it.",
        ],
      },
      {
        heading: "Review patterns without over-interpreting them",
        paragraphs: [
          "Useful reports can show attendance by day, class or term and help staff find missing registers or recurring patterns. Check the definition, date range and denominator. A percentage calculated from different session counts cannot be compared fairly without explaining that difference.",
          "Use a report to ask a question, not to label a learner or staff member. Confirm the source record, consider context and discuss sensitive concerns privately with authorized people.",
        ],
      },
      {
        heading: "Protect and retain attendance records",
        paragraphs: [
          "Attendance records can reveal a learner’s routine and circumstances. Limit access, use approved communication channels, and retain or dispose of records according to the school’s policy and applicable requirements. Train staff to avoid exporting identifiable class lists unnecessarily.",
          "Attendance expectations differ across schools and jurisdictions. Confirm current official guidance for your school type and country; this article is general operational advice, not a legal interpretation.",
        ],
      },
    ],
    faqs: [
      { question: "What if a teacher forgets to submit a register?", answer: "Flag it as missing data, notify the designated owner and complete it from a reliable source using the school’s correction process." },
      { question: "Should attendance be shared in a parent group?", answer: "Do not share an identifiable class absence list in a broad group. Contact the appropriate guardian privately through an approved channel." },
    ],
    relatedSlugs: ["keep-accurate-student-records", "improve-parent-school-communication", "improve-school-administration"],
  },
  {
    slug: "benefits-school-management-software",
    title: "Benefits of School Management Software",
    description: "Understand where school software can help, what it cannot solve alone and how to evaluate a platform before adoption.",
    category: "Technology for Schools",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Connect recurring school workflows",
        paragraphs: [
          "A school management platform can bring admissions, class records, fees, attendance, assessments and family communication into connected workflows. The benefit is not simply that information is digital; it is that authorized staff can find the right record and understand what action is due without repeatedly reconciling separate copies.",
          "For example, a verified enrollment record may help staff assign a learner to a class and provide the correct contact for an approved update. The workflow still needs clear ownership and review; linking data does not guarantee that the original entry is correct.",
        ],
      },
      {
        heading: "Improve visibility and routine follow-through",
        paragraphs: [
          "Shared status views can help school leaders see which fee accounts need reconciliation, which attendance registers are missing or which results await approval. Defined reminders can reduce reliance on someone remembering every handoff. Staff can spend more time resolving exceptions when routine work is easier to track.",
          "Measure the result in the school’s own context: time to complete a process, number of corrections, unresolved items or staff effort. Do not assume a software purchase automatically saves time or improves learning outcomes; those effects depend on setup and consistent use.",
        ],
      },
      {
        heading: "Evaluate security, portability and support",
        paragraphs: [
          "Ask how the platform handles user roles, authentication, backups, incident communication, exports and account closure. Review what information is needed, who can see it and how the school can retrieve records if it changes provider. Understand the support process and what onboarding includes.",
          "Test a real workflow with realistic sample records before committing. Confirm the school’s staff can use the system on their devices and that the process works under expected connectivity conditions. Ask for a demonstration of error correction and access changes, not only the happy path.",
        ],
      },
      {
        heading: "Plan adoption around people and records",
        paragraphs: [
          "Select one owner for the rollout and identify staff who will perform each task. Clean current records, agree definitions and train users before moving a high-stakes process. Introduce changes in stages, collect feedback and keep a route to ask questions.",
          "A platform will not resolve unclear fee policies, inconsistent grading rules or unassigned duties. Fix the process alongside the tool and explain what remains a human decision. Schools should retain responsibility for approvals, learner support and communication.",
        ],
      },
      {
        heading: "Choose based on fit rather than feature count",
        paragraphs: [
          "Compare the workflows the school actually needs, local payment and support options, implementation effort, total cost and data practices. Request references where available and check claims against the school’s own trial. A long feature list can hide gaps in onboarding or everyday usability.",
          "SchoolBase connects school operations, academic, finance and parent workflows. Schools can explore the platform and arrange a walkthrough to test their own process. The right choice is the one that fits the school’s needs and governance, not a universal ranking.",
        ],
      },
    ],
    faqs: [
      { question: "Does school management software improve learning by itself?", answer: "No. Software may support organization and access to information, but teaching, leadership and learner support determine educational practice." },
      { question: "What should a school ask a software provider?", answer: "Ask about the exact workflow, roles, data access, security, export, support, onboarding, costs and how corrections or account closure are handled." },
    ],
    relatedSlugs: ["digitize-school-records", "improve-school-administration", "manage-private-schools-nigeria"],
  },
  {
    slug: "manage-multiple-school-branches",
    title: "How to Manage Multiple School Branches",
    description: "Coordinate school branches with shared standards, local ownership, comparable reporting and controlled changes.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Decide what should be consistent and what may vary",
        paragraphs: [
          "A multi-branch school needs common definitions for learner records, fee categories, attendance, reporting periods and financial reports. At the same time, each campus may have different facilities, staffing or local schedules. Document the shared standard and the approved areas where a branch can adapt it.",
          "Name a central owner for policies and a branch owner for daily execution. When a branch proposes a local exception, record the reason, approving person, affected period and review date. This avoids a quiet fork in process that makes later comparisons unreliable.",
        ],
      },
      {
        heading: "Keep identities and records scoped correctly",
        paragraphs: [
          "Use consistent identifiers and make the active campus clear in each record. Define how transfers between branches work, including who approves the move and how history is preserved. Do not create a second student record simply because a learner changed campus.",
          "Set access so branch staff can see the information needed for their work, while central leaders receive broader access only where authorized. Review permissions whenever staff move between campuses or roles.",
        ],
      },
      {
        heading: "Compare branch performance using common definitions",
        paragraphs: [
          "A central report can compare enrollment, collections, attendance or outstanding work only if each branch uses the same definitions and reporting period. Document what counts as active enrollment, received payment and completed register. Show data freshness so leaders do not mistake a delayed update for poor performance.",
          "Review exceptions with branch context. A difference may reflect timing, a local event, a different class mix or a data issue. Ask the branch owner to verify the source before making a decision based on an aggregate chart.",
        ],
      },
      {
        heading: "Control money, purchases and shared resources",
        paragraphs: [
          "Choose which budgets and payment decisions are central and which are delegated. Define spending limits, required evidence and the reconciliation owner for each campus. If collections are deposited centrally, retain a clear link between the branch receipt and the central bank transaction.",
          "For shared teachers, rooms, transport or equipment, assign a scheduling owner and a process for resolving competing needs. Keep a current inventory and transfer record when a resource moves between campuses.",
        ],
      },
      {
        heading: "Use systems that make scope visible",
        paragraphs: [
          "A platform can help central and branch teams work from a consistent record set, but configuration must represent the school’s real organization. Test that users see the correct campus, reports group records as intended and transfers do not duplicate histories.",
          "Start with one or two branches, validate the operating model and then expand. Review the workflow with local staff and keep a documented process for outages or corrections. Local regulatory and accounting requirements may differ; confirm them with qualified advisers in each location.",
        ],
      },
    ],
    faqs: [
      { question: "Should every branch use identical processes?", answer: "Use shared definitions and controls, but document justified local variation and its owner instead of forcing an unsuitable one-size-fits-all workflow." },
      { question: "How can leaders compare branch reports fairly?", answer: "Use common metric definitions, matching periods and data freshness indicators, then verify unusual differences with the branch before acting." },
    ],
    relatedSlugs: ["manage-private-schools-ghana", "manage-private-schools-nigeria", "manage-school-financial-reports"],
  },
  {
    slug: "improve-parent-school-communication",
    title: "How to Improve Parent-School Communication",
    description: "Build dependable, respectful communication routines with clear channels, verified recipients and useful follow-up.",
    category: "Family Engagement",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Set expectations for channels and response times",
        paragraphs: [
          "Tell families which channel to use for urgent safety matters, routine notices, account questions and private learner concerns. Explain when staff normally respond and what families should do if a message is time-sensitive. A school should not imply that an informal group chat is monitored at all hours if it is not.",
          "Choose an official channel that works for the families the school serves and provide alternatives where a family cannot use it. Keep contact details current and make it easy to report a changed number or preferred contact.",
        ],
      },
      {
        heading: "Make messages clear and actionable",
        paragraphs: [
          "Put the main point first, name the date or term, explain what action is needed and include a contact for questions. Use plain language, short paragraphs and consistent school branding so families can recognize an official notice. Translate or explain unfamiliar terms where the school has the capacity to do so.",
          "For example, a useful reminder identifies the event, date, required item and deadline. It avoids sending several messages that each omit a different piece of information. When a message changes, explicitly state what is new and which earlier instruction it replaces.",
        ],
      },
      {
        heading: "Protect privacy and verify recipients",
        paragraphs: [
          "Before sending, confirm the recipients and use a method that does not reveal one family’s private information to another. Do not post student results, fee balances, health information or disciplinary details in an open class group. Move sensitive conversations to an authorized private channel.",
          "For automated notices, verify the phone number or email attached to each student record and provide a correction process. Limit which staff may send bulk messages and review templates before use, particularly when a notice includes dates, payment instructions or links.",
        ],
      },
      {
        heading: "Close the loop on questions",
        paragraphs: [
          "Assign an owner to incoming questions and record whether a response is needed, who is responsible and when the matter was resolved. A simple process prevents a message from remaining unread in one staff member’s personal account when that person is away.",
          "For complaints or sensitive concerns, acknowledge receipt, explain the next step and avoid promising an outcome before the school has investigated. Keep a factual record accessible only to the staff who need it.",
        ],
      },
      {
        heading: "Check whether communication is working",
        paragraphs: [
          "Ask families which notices they receive, which format is difficult and whether they know how to contact the school. Review bounced messages, unanswered questions and repeated misunderstandings. Use that feedback to improve timing, language or channel choice rather than simply increasing message volume.",
          "SchoolBase can help schools organize approved parent updates and related records. The school remains responsible for recipient accuracy, appropriate content and timely responses.",
        ],
      },
    ],
    faqs: [
      { question: "How many reminders should a school send?", answer: "Use the smallest reliable sequence that gives families a fair chance to act. Choose timing based on the notice and avoid repetitive, conflicting messages." },
      { question: "Can schools share results in a class messaging group?", answer: "Avoid exposing individual student results in a group. Use a secure, authorized channel and follow the school’s access rules." },
    ],
    relatedSlugs: ["manage-school-attendance", "manage-outstanding-school-fees", "manage-student-admissions-west-africa"],
  },
  {
    slug: "manage-school-financial-reports",
    title: "How to Manage School Financial Reports",
    description: "Create useful, traceable finance reports that show collections, expenses, budgets and unresolved exceptions clearly.",
    category: "School Finance",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Start with a decision the report should support",
        paragraphs: [
          "A report should answer a management question. A collections report can show what was billed and received; a cash report can show confirmed movements; a budget report can explain whether spending is on plan. Combining all three without clear labels can make a single total misleading.",
          "Name the audience, reporting period, source systems and owner. Define each metric in a short note and state whether figures are cash-based, billed, accrued or forecast. Readers should know what the report includes before they compare it with another period.",
        ],
      },
      {
        heading: "Reconcile source information before summarizing",
        paragraphs: [
          "Match fee records to confirmed payments, expense entries to supporting documents and bank movements to the statement. Keep unresolved items visible with an owner and date rather than burying them in a miscellaneous category. A report produced from unreconciled records may look precise while being wrong.",
          "Use a consistent chart of accounts or category list. If a category changes, map old and new labels so year-to-year comparisons remain understandable. Avoid changing definitions mid-period without noting the impact.",
        ],
      },
      {
        heading: "Show the information leadership needs",
        paragraphs: [
          "A concise monthly pack may include opening and closing cash, receipts by source, expenses by category, budget variance, outstanding fees by aging, upcoming commitments and key exceptions. Include both totals and enough detail for a reviewer to investigate. Use dates and currency labels on every relevant view.",
          "A variance example: if a maintenance budget is ₦400,000 and actual approved spending is ₦460,000, the overrun is ₦60,000, or 15% of budget. The report should also explain whether this reflects an emergency repair, a coding error or a forecast change.",
        ],
      },
      {
        heading: "Review access and communicate carefully",
        paragraphs: [
          "Give each reader only the detail needed for their role. Leadership may need a summarized view, while finance staff need transaction-level evidence. Do not distribute named family balances or bank details broadly. Store the approved report in a controlled location and keep the supporting source available to authorized reviewers.",
          "Record who prepared and reviewed the report, when it was issued and what corrections followed. If a mistake is discovered, circulate a corrected version and identify which prior version it replaces.",
        ],
      },
      {
        heading: "Keep accounting and legal requirements local",
        paragraphs: [
          "The right report set depends on the school’s structure, funding, accounting method and jurisdiction. Confirm statutory statements, tax treatment and retention rules with a qualified accountant and current official sources. This guide is not a prescribed accounting standard.",
          "Review reports in a regular meeting and assign an action for material issues. A report is valuable when it supports a timely decision and follow-up, not simply because it has many charts.",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference between billed fees and cash received?", answer: "Billed fees are amounts charged to accounts; cash received is confirmed money collected. Keep both visible and reconcile them rather than treating them as interchangeable." },
      { question: "Who should see detailed financial reports?", answer: "Limit transaction-level detail to authorized finance and oversight roles, and share only necessary summaries more broadly." },
    ],
    relatedSlugs: ["create-school-budget", "manage-school-expenses", "school-financial-management-best-practices"],
  },
  {
    slug: "organize-school-examination-records",
    title: "How to Organize School Examination Records",
    description: "Keep examination plans, attendance, marks, approvals and corrections traceable through a consistent records workflow.",
    category: "Teaching and Assessment",
    publishedAt: "December 28, 2026",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Create one structure for each examination cycle",
        paragraphs: [
          "Use a consistent record set for the school year, term, class, subject and assessment. Name the responsible teacher and reviewer, and state the approved maximum score and marking scheme. A predictable structure helps staff locate the right document and avoids confusing a draft with a final record.",
          "Keep examination schedules, approved papers, attendance records, mark sheets and result approvals in appropriately restricted locations. Separate materials that require confidentiality from ordinary classroom information and limit access to authorized staff.",
        ],
      },
      {
        heading: "Record attendance and marks close to the event",
        paragraphs: [
          "Use a defined process for recording who sat the assessment, who was absent and which approved exception applies. Reconcile the list with the current class register. Where a paper or mark is missing, flag the issue for follow-up rather than assuming the learner received zero.",
          "Enter marks against a stable student identifier and verify the subject, class and assessment. Preserve the original source sheet or secure digital record until a reviewer confirms the entry. A second-person check is especially useful for bulk entry or high-impact results.",
        ],
      },
      {
        heading: "Control changes and approvals",
        paragraphs: [
          "Define who may mark, moderate, approve and release results. Record changes with the previous value, new value, person, date and reason. Corrections should be reviewed and the affected totals recalculated using the same approved method.",
          "Do not circulate an unapproved result file as if it were final. Clearly label drafts, restrict distribution and maintain one authoritative approved version. If results are released and later corrected, follow the school’s communication process and identify the corrected record.",
        ],
      },
      {
        heading: "Retain information and protect learners",
        paragraphs: [
          "Store examination records with controlled access and backups. Retain them according to the school’s policy and applicable requirements, then dispose of them securely when no longer needed. Avoid using personal email or open shared folders for identifiable mark sheets.",
          "When sharing results with families, verify the recipient and show only the correct learner’s information. Do not publish class rankings or individual marks on a public noticeboard unless the school has a carefully reviewed, appropriate policy and authorization.",
        ],
      },
      {
        heading: "Use the records to improve assessment",
        paragraphs: [
          "After a cycle, review missing marks, correction frequency, assessment coverage and timetable issues. Discuss whether students had clear instructions and whether teachers had enough time to moderate. Use evidence to improve the next cycle without treating a single score as a full measure of learning.",
          "Examination requirements may be set by a school or external examination body. Follow the current instructions for the specific assessment and do not rely on a general template where official rules apply.",
        ],
      },
    ],
    faqs: [
      { question: "How should a mark correction be documented?", answer: "Preserve the original, record the corrected value, reason, person and date, and have an authorized reviewer confirm any affected result." },
      { question: "Where should examination records be stored?", answer: "Use the school-approved, access-controlled record system with a backup and a retention process appropriate to the records." },
    ],
    relatedSlugs: ["prepare-school-report-card", "prepare-end-of-term-school-reports", "calculate-students-termly-results"],
  },
  {
    slug: "manage-private-schools-nigeria",
    title: "How to Manage Private Schools in Nigeria",
    description: "A practical school-management framework for Nigerian private schools, with local verification for changing rules and requirements.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Plan the school year and assign accountable owners",
        paragraphs: [
          "Create an annual operating calendar that links admissions, teaching, attendance, fee billing, assessment, reporting, staff development and facilities. Name an owner for each process and a backup. A calendar is useful only if dates reflect the school’s current approved academic plan and are communicated to staff and families.",
          "Keep a decision register for important policies: who approved them, when they take effect and who reviews them. This makes it easier to identify an outdated practice when staffing, enrollment or requirements change.",
        ],
      },
      {
        heading: "Maintain strong academic and pupil records",
        paragraphs: [
          "Use consistent student identifiers, current class assignments and controlled assessment rules. Verify attendance and marks close to the time they are recorded, resolve missing information and retain a correction trail. Limit access to sensitive details according to each staff member’s work.",
          "Provide teachers with a shared timetable, role expectations and a clear process for escalation. Review workload and resource constraints before a term begins so leaders can address problems before they disrupt classes.",
        ],
      },
      {
        heading: "Manage fees and spending transparently",
        paragraphs: [
          "Approve and communicate a fee schedule, issue itemized bills, record confirmed payments and reconcile them against financial evidence. Set spending authority, collect supporting documents and review budgets against actuals. Give families a private route to question a charge and provide a traceable response.",
          "Do not treat a school-management checklist as tax or accounting advice. A school’s obligations may depend on its legal structure, location and activities. Confirm current requirements with relevant Nigerian agencies and appropriately qualified local advisers.",
        ],
      },
      {
        heading: "Support staff and communicate with families",
        paragraphs: [
          "New staff need role-specific induction covering school routines, safeguarding escalation, record handling, assessment and communication channels. Keep instructions short enough to use during the day and update them when processes change.",
          "For families, make it clear where to ask about admissions, fees, attendance or academic progress. Verify recipients before sending pupil information and avoid public messages that expose individual records. A consistent response owner reduces missed questions and conflicting answers.",
        ],
      },
      {
        heading: "Review performance and improve one process at a time",
        paragraphs: [
          "Use a small set of operational measures with clear definitions, such as time to respond to an application, percentage of registers completed or number of unreconciled payment items. Review the source and context before drawing conclusions. Targets should help the school find support needs, not encourage inaccurate reporting.",
          "If introducing software, test one real workflow with staff, confirm roles and prepare records before scaling. SchoolBase can connect administrative and academic processes; leadership remains responsible for policy, staff support and appropriate oversight.",
        ],
      },
    ],
    faqs: [
      { question: "Where should a Nigerian private school verify current education requirements?", answer: "Check the official federal and relevant state education authorities for the school type and location, and obtain professional advice when requirements are unclear." },
      { question: "What should a school digitize first?", answer: "Start with a frequent process that has a clear owner and measurable friction, then verify the records and permissions before expanding." },
    ],
    relatedSlugs: ["manage-private-schools-ghana", "create-school-budget", "keep-accurate-student-records"],
  },
  {
    slug: "prepare-school-academic-calendar",
    title: "How to Prepare a School Academic Calendar",
    description: "Plan a usable academic calendar by confirming official dates, instructional periods, assessments, events and communication deadlines.",
    category: "School Leadership",
    publishedAt: "December 28, 2026",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Gather authoritative dates and school commitments",
        paragraphs: [
          "Begin with dates the school cannot choose freely, such as applicable authority guidance, examination-body schedules and approved public holidays. Verify each item against a current official source for the school’s jurisdiction and type. Do not copy last year’s dates without checking whether they remain valid.",
          "Then gather internal commitments: opening and closing days, staff planning, assessment periods, reporting, parent meetings, enrollment milestones and maintenance. Confirm availability with the people responsible before publishing.",
        ],
      },
      {
        heading: "Balance the academic sequence",
        paragraphs: [
          "Show teaching periods, breaks, assessment windows and time for review in a way staff can use to plan schemes of work. Leave reasonable room for changes when dates depend on an external authority or local event. If a date is tentative, label it rather than presenting it as confirmed.",
          "Check that major activities do not compete for the same staff, rooms or family attention. For example, avoid placing a report-card meeting immediately after a heavy assessment week without considering marking and preparation time.",
        ],
      },
      {
        heading: "Publish a clear, accessible version",
        paragraphs: [
          "Use plain labels, include the school year and revision date, and make the calendar easy to read on a phone and in print. Provide a short explanation for events that require action from families, including what to bring, where to go and whom to contact.",
          "Choose one authoritative place for the current version. When a date changes, state what changed, who is affected and when the update applies. Remove or mark old copies so families do not follow conflicting schedules.",
        ],
      },
      {
        heading: "Assign ownership and review changes",
        paragraphs: [
          "Name a calendar owner who checks external announcements and receives internal requests. Require approval for material changes and keep a brief change log. Inform teachers and families through approved channels, and update connected timetables or assessment plans when necessary.",
          "At the end of the year, compare planned dates with what happened. Record recurring conflicts, delayed approvals and events that need more preparation. Use the review to make the next calendar more realistic.",
        ],
      },
      {
        heading: "Verify local requirements before relying on dates",
        paragraphs: [
          "Academic calendars can vary by country, state, district, school category and examination programme. Confirm the current dates and rules with the appropriate official authority rather than treating this general guide as a calendar source.",
          "A digital school platform can distribute updates and align tasks to a calendar, but the school is responsible for the accuracy and authorization of every published date.",
        ],
      },
    ],
    faqs: [
      { question: "Should a school publish tentative dates?", answer: "It can, if they are clearly marked as provisional and the school explains how confirmed changes will be communicated." },
      { question: "Who should own the academic calendar?", answer: "Assign one accountable coordinator with a leadership approval path and input from the staff responsible for teaching, examinations and operations." },
    ],
    relatedSlugs: ["prepare-school-timetable", "prepare-end-of-term-school-reports", "improve-school-administration"],
  },
  {
    slug: "manage-student-admissions-west-africa",
    title: "How to Manage Student Admissions in West Africa",
    description: "A regional admissions framework that respects local differences in school calendars, records, communication and official requirements.",
    category: "Admissions and Records",
    publishedAt: "December 28, 2026",
    readingTime: "8 min read",
    sections: [
      {
        heading: "Design a process that fits the school and community",
        paragraphs: [
          "West Africa is not one admissions system. Requirements, school calendars, language needs, payment practices and authority oversight differ between countries and school types. Start with the school’s actual location, curriculum and approved intake process, then verify any external requirements with current local sources.",
          "Map the journey from first enquiry through application, review, decision, offer and enrollment. Identify who owns each stage, what information is needed and how families can ask for assistance. Explain any assessment or interview in accessible language.",
        ],
      },
      {
        heading: "Make applications clear and accessible",
        paragraphs: [
          "Use a short form that works on mobile devices and under ordinary connectivity conditions. Explain required documents, deadlines, decision steps and how the school handles information. Avoid collecting sensitive details before they are needed, and provide an alternative way to apply if the digital process is inaccessible to a family.",
          "Acknowledge each application with a reference and expected next update. Keep a process for correcting submitted information and do not ask families to send sensitive records through unapproved public channels.",
        ],
      },
      {
        heading: "Review applications consistently",
        paragraphs: [
          "Define admission criteria before reviewing applications and use the same approved checklist for comparable cases. Record the decision, reason, reviewer and date. If an exception is needed, document who approved it and why rather than relying on an informal message.",
          "Track applications awaiting information and communicate what is missing. Avoid making an offer until the authorized decision-maker has approved it. Maintain a respectful route for applicants to ask about a delay or decision.",
        ],
      },
      {
        heading: "Convert accepted applications into accurate school records",
        paragraphs: [
          "After acceptance, verify the learner’s core identity and guardian contact, assign a stable student identifier and connect the record to the correct campus, class and academic period. Check whether an existing record already exists to avoid duplicates, especially for transfers or returning learners.",
          "Tell families what enrollment steps remain, where to get support and which charges, if any, have been formally approved. Admissions staff should not make promises about placement, payment terms or support beyond the school’s published policy.",
        ],
      },
      {
        heading: "Protect records and keep local guidance current",
        paragraphs: [
          "Restrict access to applications, keep only necessary copies and follow the school’s retention process for declined or incomplete applications. Confirm privacy and education-record obligations for the country and locality in which the school operates.",
          "A school platform can help route applications and preserve a decision trail, but it does not set legal eligibility criteria. Check current official guidance with the appropriate education authority and qualified local professionals before changing admissions policy.",
        ],
      },
    ],
    faqs: [
      { question: "Can one admission form be used throughout West Africa?", answer: "A common core may help, but required information, school calendars and local rules differ. Configure and verify the process for the school’s jurisdiction and programme." },
      { question: "How can a school prevent duplicate admissions records?", answer: "Search using approved identifiers, review likely matches with a trained staff member and document any merge or correction." },
    ],
    relatedSlugs: ["manage-school-admissions-online", "manage-private-schools-ghana", "manage-private-schools-nigeria"],
  },
];

const supplementarySections: Record<string, ResourceArticle["sections"]> = {
  "manage-school-fees-nigeria": [
    {
      heading: "Handle discounts, credits and refunds as separate decisions",
      paragraphs: [
        "Keep approved discounts, scholarships, credits and refunds distinct from payments. A discount changes the amount charged; a payment records money received; a refund returns money already collected. Each should have its own reason, approval and date so the family statement and the school’s books tell the same story.",
        "For example, if a ₦95,000 bill receives an approved ₦5,000 sibling discount before payment, show the reduced charge or a clearly documented credit. If the family has already paid the full amount and the school later approves a ₦5,000 refund, record the refund transaction rather than changing the original receipt. The school’s finance lead should decide which treatment matches its accounting procedure.",
      ],
    },
    {
      heading: "Use a termly close checklist",
      paragraphs: [
        "At the end of the billing period, confirm each charge was approved, match receipts to the correct pupil, resolve payments awaiting identification, review credits and refunds, and compare ledger totals with bank and provider evidence. Have a reviewer sign off on material differences and assign a due date to every unresolved item.",
        "Before issuing next term’s bills, verify the active enrollment list and carry forward only balances that have been checked. Give families an opportunity to query an amount through a private channel. This avoids starting a new billing cycle with duplicate pupils, obsolete charges or an unexplained opening balance.",
      ],
    },
  ],
  "calculate-students-termly-results": [
    {
      heading: "Work through a complete example",
      paragraphs: [
        "Suppose a school’s approved scheme has three parts: classwork worth 10%, a project worth 20% and an examination worth 70%. A pupil earns 8 out of 10, 16 out of 20 and 56 out of 80. The contributions are 8, 16 and (56 ÷ 80 × 70) = 49, producing a total of 73 out of 100. This example demonstrates the weighted method; it is not a recommended scheme for every school.",
        "Check each component’s maximum before calculating. If the exam were out of 70 instead, the same raw score would mean something different. Use the approved maximum, confirm that contributions sum to the expected total and retain enough precision to apply the school’s rounding rule only at the documented stage.",
      ],
    },
    {
      heading: "Separate assessment errors from learning decisions",
      paragraphs: [
        "A result may be wrong because of a data-entry error, a mistaken maximum score, a missing paper or an approved academic decision. Route each type to the right person. Teachers can verify source marks, while a designated leader should approve policy exceptions. Avoid editing a score simply to make a class distribution look a certain way.",
        "When a family asks for a review, record the question and compare the published result with the source work and calculation. Explain the outcome in plain language, update the record only through the correction process, and notify the people who rely on the revised result.",
      ],
    },
  ],
  "prepare-school-report-card": [
    {
      heading: "Check readability and completeness on real devices",
      paragraphs: [
        "Open a draft on a phone and print one copy if the school distributes paper. Confirm that learner names are not cut off, totals and grade labels remain legible, long comments wrap correctly and the school year is visible. Check that colour is not the only way to distinguish performance because a printed or low-quality display may remove it.",
        "Review what a family can understand without staff explanation. If abbreviations, codes or attendance terms are used, define them on the report or in a companion guide. Keep the report focused: add information because it helps a learner or family act, not simply because the field exists in the database.",
      ],
    },
    {
      heading: "Prepare a correction and reissue record",
      paragraphs: [
        "Before distribution, agree how to handle an error found after a report is approved. Identify who can authorize the correction, which source record must be checked and how to prevent an old copy being mistaken for the final version. A corrected report should carry a clear issue date or version reference.",
        "Keep a restricted log of the affected learner, correction reason, approver and reissue date. Share the correction only with authorized recipients and explain what changed. This gives staff a consistent answer if the original and corrected copies are both presented later.",
      ],
    },
  ],
  "manage-private-schools-ghana": [
    {
      heading: "Create a management rhythm that staff can sustain",
      paragraphs: [
        "A short weekly operations meeting can review immediate blockers, while a termly leadership review can examine enrollment, finance, staffing and academic reporting. Use a standing agenda and action log with an owner and due date. Do not turn every meeting into a dashboard presentation; spend time on the exceptions that require a decision.",
        "Keep policies concise and accessible to staff. A useful procedure says who performs a task, what record they use, what approval is needed and how to raise an exception. Revisit it after a staffing or process change so the written guidance continues to match how the school works.",
      ],
    },
    {
      heading: "Verify Ghana-specific requirements before setting policy",
      paragraphs: [
        "Requirements can differ by school category, location and activity, and may change during the year. For education matters, confirm the relevant current guidance with Ghana’s official education authorities. For privacy, tax, employment and company obligations, consult the appropriate official body and a qualified adviser rather than relying on an informal checklist.",
        "Keep a record of the source, date checked and person who reviewed any requirement used in a school policy. This simple practice helps leadership see when guidance should be rechecked and avoids presenting general operational advice as a current legal rule.",
      ],
    },
  ],
  "calculate-cumulative-averages": [
    {
      heading: "Check the denominator and precision",
      paragraphs: [
        "Write down exactly which terms and scores are included before dividing. If three terms count equally, the denominator is three; if a term is excluded under an approved exemption rule, the calculation should state why and use the corresponding valid periods. Do not hide an incomplete record by changing the denominator without a documented policy.",
        "Keep calculation precision internally and round only at the reporting stage. For example, if an average is 73.666…, the school’s rule might display 73.7 or 74. Both are possible conventions; applying one rule consistently is more important than choosing a particular number of decimal places.",
      ],
    },
    {
      heading: "Test the calculation before using it for decisions",
      paragraphs: [
        "Use sample cases that exercise the rules: equal term weights, different weights, a missing term, a transfer, a subject with a different maximum and a result near a grade boundary. Calculate them by hand and compare the expected result with the spreadsheet or platform output.",
        "If the average will affect promotion, awards or placement, have the academic lead approve the scheme and a second reviewer verify the implementation. Explain the method to families and retain the underlying term results so the cumulative figure can be reproduced.",
      ],
    },
  ],
  "create-school-budget": [
    {
      heading: "Turn the budget into a cash-flow forecast",
      paragraphs: [
        "An annual income estimate does not show when money will arrive. Lay out expected collections and payment obligations by month or term. Include timing assumptions for fees, supplier invoices, payroll and planned projects. A school can have a balanced annual plan and still face a short-term cash gap if receipts arrive later than bills are due.",
        "Compare the forecast with actual bank balances and confirmed obligations, not only the budget spreadsheet. If collections are delayed or a repair becomes urgent, update the forecast and show which decisions need to change. Do not count a projected fee as available cash until it is collected.",
      ],
    },
    {
      heading: "Build a useful variance example",
      paragraphs: [
        "Suppose a department has a budget of ₦600,000 and has spent ₦390,000 by the midpoint of the period. The apparent remaining amount is ₦210,000, but commitments already approved may still be unpaid. Show actual spending and open purchase commitments separately so a manager does not allocate the same funds twice.",
        "Ask the owner to explain material differences and forecast the year-end position. A variance note should name the cause, expected one-off or recurring effect, proposed action and approval needed. This converts budget review into a decision process rather than a list of unexplained red numbers.",
      ],
    },
  ],
  "school-financial-management-best-practices": [
    {
      heading: "Use a close process with named reviewers",
      paragraphs: [
        "At each monthly or termly close, gather bank and provider statements, verify cash receipts, record approved expenses, review receivables and list unresolved differences. Assign preparation to one person and review to another where possible. The reviewer should be able to trace totals to evidence rather than simply approve a summary.",
        "Set a deadline for the close and an owner for each exception. If a transaction is still unmatched, document its amount, date, likely source and next action. Carrying forward a visible open item is safer than adjusting it to zero without evidence.",
      ],
    },
    {
      heading: "Prepare for staff turnover and interruptions",
      paragraphs: [
        "Keep procedural notes for payment channels, bank reconciliation, approval roles and report locations in a controlled school repository. Make sure at least one authorized backup knows how to complete essential work if the usual finance lead is unavailable.",
        "Review access and payment authority when staff change roles or leave. Rotate credentials through the provider’s approved process, remove access that is no longer needed and preserve the audit trail. Do not share a single staff login as a shortcut; it makes accountability and incident response harder.",
      ],
    },
  ],
  "manage-school-admissions-online": [
    {
      heading: "Design for incomplete and unusual applications",
      paragraphs: [
        "Not every family will complete a form in one sitting. Explain whether an application can be saved, how to return to it and whether the school has received it. If the system cannot save drafts, say so before the applicant begins and make the expected time and required documents clear.",
        "Plan a route for duplicate applications, a changed guardian contact, a transfer or a correction after submission. Staff should verify a likely duplicate before merging records. Keep a note of the decision so two applications are not accidentally treated as two pupils or an incorrect record is not overwritten.",
      ],
    },
    {
      heading: "Measure the family experience as well as staff workload",
      paragraphs: [
        "Ask a small sample of families to complete the process on their own devices and describe where they hesitated. Review unanswered questions and incomplete forms for patterns. A high abandonment point may indicate confusing language, a document requirement introduced too early or a form that is difficult to use on a phone.",
        "Change one part at a time and review the effect in the next intake. Keep admission decisions based on the school’s approved criteria; use process data to improve access and response, not to infer that an applicant is less suitable because they needed help.",
      ],
    },
  ],
  "prepare-school-timetable": [
    {
      heading: "Use a conflict checklist before sign-off",
      paragraphs: [
        "Prepare a grid by class, teacher and room. For each period, verify that a class has no simultaneous lessons, a teacher is assigned to only one place, and any specialist room has enough capacity. Check the total number of lessons against the approved weekly allocation and ensure breaks and school-wide activities are represented.",
        "Review workload distribution as well as collisions. A teacher may technically have no clash but still have an unreasonable run of consecutive periods or long gaps. Discuss such cases with the academic lead and consider staff availability, learner age and movement time before choosing a revision.",
      ],
    },
    {
      heading: "Prepare a controlled substitution plan",
      paragraphs: [
        "Decide who can approve a temporary cover, where it is recorded and how the affected class is notified. Keep the original timetable intact and log the date, period, replacement teacher and room. This makes it possible to distinguish a one-day change from a permanent schedule revision.",
        "At the end of the first few weeks, review substitutions and missed lessons. Repeated cover may indicate an underlying staffing or timetable issue that deserves a planned adjustment rather than continued informal changes.",
      ],
    },
  ],
  "calculate-class-positions": [
    {
      heading: "Document a ranking rule with examples",
      paragraphs: [
        "A short policy should state the comparison group, included scores, treatment of missing or exempt work, tie convention, precision and approval owner. Add a worked example with a tie so staff can see how the next position is assigned. Use the same example in training and calculation tests.",
        "If pupils transfer or have approved accommodations that change the available assessment set, ask the academic lead how the policy applies. Do not invent a special adjustment for an individual after results are known; use an authorized rule and explain it privately to the affected family.",
      ],
    },
    {
      heading: "Consider alternatives to ranking",
      paragraphs: [
        "A position tells a learner how a score compares with a particular group in a particular period. It does not show how much the learner improved, which concepts they understand or what support would help next. Consider reporting progress against learning objectives alongside or instead of a rank.",
        "If the school retains positions, explain their limits and keep them out of public displays. Academic leaders should review whether ranking serves a clear educational purpose and whether the benefits outweigh the pressure or privacy risks for learners.",
      ],
    },
  ],
  "manage-school-expenses": [
    {
      heading: "Treat supplier changes as a verification event",
      paragraphs: [
        "A request to update a supplier’s bank account should be checked through a contact method already on file, not only by replying to the message that requests the change. Confirm the supplier name, account details and invoice reference, then record who verified and approved the update.",
        "Use the same care for urgent purchases. An urgent label should not remove the need to identify the requester, confirm delivery and retain evidence. A later review should be able to reconstruct why the school spent the money and who authorized it.",
      ],
    },
    {
      heading: "Track commitments before invoices arrive",
      paragraphs: [
        "Record approved purchase orders or contracts even when the supplier has not yet sent an invoice. This gives budget owners a more realistic view of remaining funds and helps the school plan cash. When an order is cancelled or changed, update the commitment with a date and approval rather than leaving a stale figure in the report.",
        "Review recurring services at renewal time. Confirm the school still needs the service, the responsible owner agrees with the scope and the expected cost fits the current plan.",
      ],
    },
  ],
  "keep-accurate-student-records": [
    {
      heading: "Create a correction route families can understand",
      paragraphs: [
        "Tell families which school contact can correct a name, guardian number or other record and what verification the school may need. Acknowledge the request, assign an owner and tell the family when it is resolved. Staff should not change sensitive details solely because a message arrives from an unverified number.",
        "Record the correction source, date and person who updated the system. If an error has already affected attendance, billing or a report, identify which downstream records need review and notify the relevant authorized staff.",
      ],
    },
    {
      heading: "Distinguish current details from historical records",
      paragraphs: [
        "A learner’s current class or guardian contact can change, while previous enrollment and report history should remain understandable. Use dated changes or academic-year context rather than replacing history with the latest value. This helps staff answer questions about what was true during an earlier term.",
        "When a learner transfers or leaves, follow the school’s closure and retention steps. Remove unnecessary access, preserve required records securely and avoid keeping extra copies in staff inboxes or personal devices.",
      ],
    },
  ],
  "improve-school-administration": [
    {
      heading: "Write a one-page procedure for the improved process",
      paragraphs: [
        "A useful procedure identifies the trigger, owner, required information, approval, expected next step and exception route. Keep it close to the work and include a version date. If staff need a long manual to complete a routine task, break the guidance into a short checklist and supporting details.",
        "Ask someone who did not design the process to follow the instructions using a realistic example. Where they pause or make a different interpretation, revise the steps before training the whole team.",
      ],
    },
    {
      heading: "Protect space for exceptions and human judgment",
      paragraphs: [
        "Standardizing routine work does not mean forcing every unusual case into the default path. Define how staff can pause a transaction, ask for review and record an authorized exception. Without this route, people may create side spreadsheets or informal workarounds that undermine consistency.",
        "Review exceptions in a regular meeting. If the same issue appears repeatedly, decide whether it is genuinely unusual or whether the standard workflow needs to change.",
      ],
    },
  ],
  "manage-outstanding-school-fees": [
    {
      heading: "Use an aging report without turning it into a public ranking",
      paragraphs: [
        "An aging view groups verified unpaid balances by how long they have been outstanding. Choose periods that match the school’s reminder cycle, define whether disputed accounts are shown separately and set a report date. A balance that is not yet due should not be mixed with a past-due amount.",
        "Use the report to assign private follow-up and spot process problems such as unclear bills or unmatched transfers. Share aggregate totals with leadership where possible; give named account details only to staff authorized to resolve them.",
      ],
    },
    {
      heading: "Document any adjustment or agreement",
      paragraphs: [
        "A credit, waiver, payment arrangement or write-off should show its reason, amount, date and approving person. Keep it separate from the record of cash received so finance reports remain interpretable. Confirm the revised balance with the family through an approved private channel.",
        "Review arrangements at the agreed time and record whether each installment arrived. If a family requests a change, route it to the authorized decision-maker rather than implying approval before the school has decided.",
      ],
    },
  ],
  "prepare-end-of-term-school-reports": [
    {
      heading: "Coordinate dependencies and late changes",
      paragraphs: [
        "Some report steps depend on others: subject marks must be complete before totals are reviewed, and approved totals must be ready before comments are finalized. Make those dependencies visible in the term plan and identify who will tell the next owner when a step is complete.",
        "Set a cutoff for routine changes and a clear escalation path for genuine late corrections. If a change affects a report already approved, return it to the reviewer and re-run dependent calculations rather than editing the final document only.",
      ],
    },
    {
      heading: "Prepare staff and families for release day",
      paragraphs: [
        "Before reports are released, confirm that staff know how to answer questions about grades, attendance and correction requests. Give families the date, access method and a contact for technical or academic questions. Avoid promising instant support if the school cannot staff it.",
        "Monitor delivery failures and unresolved access problems. Reissue only to verified recipients and keep a record of the corrected or successfully delivered report where the school’s process requires it.",
      ],
    },
  ],
  "digitize-school-records": [
    {
      heading: "Create a migration acceptance checklist",
      paragraphs: [
        "Before calling a migration complete, confirm the expected record count, sample accuracy, class relationships, duplicate handling, attachments and user permissions. Ask the record owner to sign off on the sample and review the exception list. Keep the source file protected until acceptance is recorded.",
        "If the import fails partway through, know whether it can be safely resumed or must be rolled back. Test that behavior with non-production sample data before a high-volume import so a retry does not create duplicate records.",
      ],
    },
    {
      heading: "Plan for downtime and access requests",
      paragraphs: [
        "Tell staff where to work if the new system is temporarily unavailable and how to enter any approved paper fallback afterward. Keep the fallback minimal and reconcile it to the digital record once service returns.",
        "Decide how an authorized request for a copy, correction or deletion will be handled in the new environment. Digital migration should make records easier to govern, not create an untracked export that remains on a personal laptop.",
      ],
    },
  ],
  "manage-school-attendance": [
    {
      heading: "Define useful attendance measures",
      paragraphs: [
        "A school may track days present, sessions attended, late arrivals or unexplained absences. Define the denominator and exclusions for each measure. For example, a percentage based on school days differs from one based on morning and afternoon sessions; label it so reports are not misread.",
        "Review trends over a suitable period and verify unusual records with the class owner. A short-term pattern can be caused by a calendar change, school event or data-entry problem, so check context before contacting a family or making a decision.",
      ],
    },
    {
      heading: "Make corrections visible",
      paragraphs: [
        "If a teacher marks a learner absent and later confirms attendance, update the register through the school’s correction path. Record the reason and who authorized the change. This preserves an accurate history and avoids two staff members keeping different versions.",
        "Review missing registers separately from learner absences. A staff submission problem needs a different response from an unexplained absence by a student.",
      ],
    },
  ],
  "benefits-school-management-software": [
    {
      heading: "Compare the total cost and exit path",
      paragraphs: [
        "Ask about subscription charges, onboarding, messaging, payment processing, additional users, data migration and support. Check which features are included and what happens if the school’s needs change. Compare the full cost over a realistic period rather than a headline monthly price alone.",
        "Before adopting a platform, confirm how the school can export its information, close accounts and retrieve records at the end of service. Ask the provider to explain its process in writing and test an export using sample data.",
      ],
    },
    {
      heading: "Run a small pilot with real roles",
      paragraphs: [
        "Choose one class or workflow and include the people who will actually use it: an administrator, teacher and, where appropriate, a family user. Use safe sample data, test a correction and observe how long the task takes. Record issues instead of judging the system only from a sales demonstration.",
        "Agree what evidence would make the school continue, change setup or stop the pilot. This gives the decision a clear basis and avoids expanding a tool simply because time has already been invested.",
      ],
    },
  ],
  "manage-multiple-school-branches": [
    {
      heading: "Govern cross-branch changes",
      paragraphs: [
        "A change to a shared fee label, report format or student identifier can affect every campus. Require a central owner to review the proposal, identify affected branches, test it and communicate when it takes effect. Keep a version history so leaders can trace which standard applied during a reporting period.",
        "Allow branch teams to report a local need and include them in testing. Central consistency works best when the people doing the work can explain where the shared process does not fit their campus.",
      ],
    },
    {
      heading: "Plan for transfers and shared staff",
      paragraphs: [
        "Document how a learner moves between campuses, which office approves the transfer and how access changes. Preserve the learner’s history while clearly identifying the current branch. Avoid copying every historical record into a new profile.",
        "For staff who work across campuses, assign the minimum access needed for each role and review it when assignments change. A shared account makes it difficult to identify which branch action needs correction.",
      ],
    },
  ],
  "improve-parent-school-communication": [
    {
      heading: "Plan messages for different situations",
      paragraphs: [
        "A routine calendar notice, a fee question and an urgent safety update should not all use the same template or channel. Define the audience, privacy level, response owner and expected timing for each category. Tell families where to send a reply that contains sensitive information.",
        "For bulk notices, test a draft with a small internal group, confirm dates and links, and verify recipient lists before sending. If a correction is needed, issue a clear follow-up that says which earlier detail changed.",
      ],
    },
    {
      heading: "Include families who cannot use the default channel",
      paragraphs: [
        "Ask families whether they can receive the school’s normal messages and how they prefer to be contacted where the school supports a choice. Keep contact details current and provide a practical alternative for a family with a changed number, limited data or accessibility need.",
        "Review delivery failures and unanswered messages without assuming the family ignored the notice. A failed channel may require a different verified contact method or a staff follow-up.",
      ],
    },
  ],
  "manage-school-financial-reports": [
    {
      heading: "Keep reports reproducible",
      paragraphs: [
        "Save the report date, filters, source period and category definitions with each issued copy. If figures are later revised, note which version changed and why. A reviewer should be able to rebuild the same totals from source records or identify the adjustment that caused a difference.",
        "Use stable report names and store them in an access-controlled location. Avoid sending several spreadsheets with similar filenames and no indication of which one leadership approved.",
      ],
    },
    {
      heading: "Translate findings into follow-up",
      paragraphs: [
        "At the review meeting, record the question raised, evidence checked, decision, action owner and due date. Revisit prior actions at the next meeting. This links the finance pack to actual management rather than leaving useful observations in meeting notes.",
        "If a report reveals an unusual transaction or unexplained difference, escalate through the school’s approved process and preserve the underlying evidence. Do not attempt to conceal the difference by recoding it without support.",
      ],
    },
  ],
  "organize-school-examination-records": [
    {
      heading: "Secure assessment materials through their full lifecycle",
      paragraphs: [
        "Identify who may prepare, review, copy, store and access examination materials. Keep draft papers separate from approved versions, label the final copy and restrict access until the school’s release time. Follow any additional instructions from an external examination body.",
        "After an examination, account for answer scripts and marking records under the school’s procedure. Record missing materials or irregularities promptly and escalate to the authorized person rather than trying to resolve a serious issue informally.",
      ],
    },
    {
      heading: "Use post-assessment checks to improve reliability",
      paragraphs: [
        "Compare mark entry counts with the class list and identify blank or duplicate records. Review how often corrections were needed and whether the assessment instructions were clear. Ask teachers to note where the marking scheme caused uncertainty.",
        "Use this review to improve the next assessment cycle, while keeping learner results confidential. Any analysis should use only the detail needed for the academic decision.",
      ],
    },
  ],
  "manage-private-schools-nigeria": [
    {
      heading: "Keep local requirements in a review register",
      paragraphs: [
        "For each education, safety, privacy, tax or employment requirement the school relies on, record the official source, the date checked, the school role responsible and the next review date. Separate binding requirements from internal practice and advice so staff do not mistake one for another.",
        "Nigeria has federal and state-level institutions with responsibilities that depend on the issue and school type. Confirm the correct authority for the school’s location and current situation; this guide does not prescribe a legal checklist or replace professional advice.",
      ],
    },
    {
      heading: "Make leadership reviews evidence-based",
      paragraphs: [
        "A termly review can combine academic progress, attendance, admissions, collections, spending and staff capacity, but each measure needs a clear definition and source. Use the information to ask where support or process changes are needed, not to rank schools or staff on incomparable data.",
        "Assign an owner and a next review date to each management decision. This helps a small leadership team follow through between terms and identify when a planned change has not worked as expected.",
      ],
    },
  ],
  "prepare-school-academic-calendar": [
    {
      heading: "Stress-test dates against people and resources",
      paragraphs: [
        "Check whether staff, rooms, equipment and transport are available for high-demand dates such as examinations, parent meetings and enrollment events. Consider the time needed for marking, report preparation and maintenance. A calendar that lists dates without checking capacity can create avoidable clashes.",
        "Ask department owners to confirm that their commitments appear and that key deadlines leave enough preparation time. Record unresolved conflicts for leadership rather than silently moving a date that families or staff have already been told.",
      ],
    },
    {
      heading: "Keep a contingency for externally changing dates",
      paragraphs: [
        "Where a school depends on an authority announcement or external examination schedule, identify which internal events may need to move and who can approve that change. Use a provisional label until the date is confirmed and tell families how updates will be issued.",
        "Once a change is official, update the master calendar and connected messages, timetable and assessment plan together. This reduces the chance that one group continues using an old date.",
      ],
    },
  ],
  "manage-student-admissions-west-africa": [
    {
      heading: "Plan for different languages, access and school calendars",
      paragraphs: [
        "A regional school network may serve families with different preferred languages, devices and connectivity. Use plain language, test forms on common mobile screens and provide a contact for applicants who need assistance. Do not assume that an online-only process is accessible to everyone.",
        "Intake dates and academic transitions differ across countries and school programmes. Keep the admissions template flexible enough to show the school’s confirmed dates and local process without presenting another country’s schedule as universal.",
      ],
    },
    {
      heading: "Keep a country-specific source check",
      paragraphs: [
        "For each school location, record which official authority provides the relevant education guidance and when the school last checked it. Confirm current admission criteria, documentation and privacy obligations with the appropriate local source before changing a form or policy.",
        "A shared regional workflow can standardize status tracking and communication, while local school leaders approve the requirements that apply to their campus. This balances consistency with the fact that West African education systems are not interchangeable.",
      ],
    },
  ],
};

const closingSections: Record<string, ResourceArticle["sections"]> = {
  "manage-school-fees-nigeria": [{
    heading: "Give every balance a clear explanation",
    paragraphs: [
      "When a family asks why a balance changed, staff should be able to trace it to an approved charge, payment, credit or adjustment. Keep the statement readable and make a named support route available. If the school confirms an error, correct the account and explain the change rather than asking the family to infer it from a new total.",
      "Review common questions each term. Repeated confusion about a charge may mean the fee schedule, invoice wording or due-date communication needs improvement. A small change to the source document can prevent the same misunderstanding across many accounts.",
    ],
  }],
  "calculate-students-termly-results": [{
    heading: "Keep calculation rules stable through the term",
    paragraphs: [
      "Avoid changing weights after assessments have been marked unless school leadership approves a documented correction to the policy. A rule change can alter every learner’s result and affect comparability. If a change is unavoidable, record the reason, obtain approval, recalculate the whole affected group and communicate the revised method.",
      "Store a copy of the approved scheme with the term’s result records. When a teacher or reviewer checks a score later, they should be able to identify the exact scheme that was used rather than relying on a remembered convention.",
    ],
  }],
  "prepare-school-report-card": [{
    heading: "Make the report useful for a conversation",
    paragraphs: [
      "Use the report as a starting point for discussion, not as a substitute for one. Give families a clear way to ask about a subject or next step, and make sure the staff member who responds can see the approved result and relevant context. Avoid placing sensitive explanations in a comment that may be copied widely.",
      "For learners who need support, identify a practical action and when it can be reviewed. Keep the action realistic for the school and family, and revisit it at the next reporting period instead of repeating identical generic comments.",
    ],
  }],
  "manage-private-schools-ghana": [{
    heading: "Keep school decisions visible to the people responsible",
    paragraphs: [
      "Maintain a decision log for material changes to fees, staffing, academic processes or family communication. Include the date, approving role, effective period and the person responsible for implementation. A decision log is especially helpful when several campuses or managers share responsibility.",
      "Review the log before a new term and close actions that are complete. If a change depends on external guidance, record the official source and when it was checked. This keeps management decisions traceable without suggesting that a general article provides current Ghanaian legal advice.",
    ],
  }],
  "calculate-cumulative-averages": [{
    heading: "Explain what a cumulative average cannot tell you",
    paragraphs: [
      "A single average can hide a strong improvement, a subject that needs help or an uneven term. Keep the underlying results available and report the period covered. When families ask how a figure was produced, show the included terms, any weights and the rounding rule in straightforward language.",
      "Do not use an online formula as a replacement for school policy. Before a cumulative average is used in a high-impact decision, have the academic lead approve the method, test representative cases and confirm that the same rule applies to every learner in the comparison group.",
    ],
  }],
  "create-school-budget": [{
    heading: "Review assumptions before approving the next cycle",
    paragraphs: [
      "At year or term close, compare the budget assumptions with actual enrollment, collections, prices and delivery. Record which estimates were realistic and which need a different basis. The next budget should learn from those differences instead of copying a prior year’s figures without review.",
      "Keep supporting estimates with the approved plan, such as supplier quotations or enrollment assumptions. Leadership can then distinguish an informed forecast from a placeholder and decide which figures should be refreshed before authorizing a major commitment.",
    ],
  }],
  "school-financial-management-best-practices": [{
    heading: "Choose controls that fit the school’s size",
    paragraphs: [
      "A small school may not have enough staff to separate every finance task. It can still reduce risk with an independent review of bank statements, numbered receipts, a second approval for material payments and restricted access to payment credentials. Record which compensating check is used and who performs it.",
      "Review the control when the school grows or adds a new payment channel. A process that worked for a small cash volume may not provide enough oversight when transaction counts and staff responsibilities change.",
    ],
  }],
  "manage-school-admissions-online": [{
    heading: "Close the loop after enrollment",
    paragraphs: [
      "Once an applicant becomes an enrolled learner, verify that the final student record has the correct class, academic period and guardian contact. Confirm that any outstanding admission task has an owner and that application-only documents are not copied into the student file without a clear need.",
      "Tell the family what happens next, such as orientation or the first day of school, using confirmed information. A respectful handoff from admissions to the class or administration team helps prevent families from having to repeat details they already supplied.",
    ],
  }],
  "prepare-school-timetable": [{
    heading: "Explain the timetable to learners and families",
    paragraphs: [
      "A timetable should show the school day, lesson periods, breaks, room or location where relevant, and the date it takes effect. Use consistent subject names and indicate where families can ask about a change. Avoid relying on colour alone to distinguish classes or activities.",
      "Give staff enough notice to review the schedule and report a genuine conflict. Once the timetable is final, communicate a single source of truth and label any temporary substitution so it is not mistaken for a permanent change.",
    ],
  }],
  "calculate-class-positions": [{
    heading: "Review the effect of the ranking method",
    paragraphs: [
      "Before publication, ask whether the school’s chosen position rule produces results staff can explain and whether the same comparison group is used for every learner. A rank may change when a class list or assessment set changes, even if one learner’s score does not.",
      "Keep the calculation private, check that only authorized staff can access individual positions and provide a channel for questions. If the school decides that the position is not useful for a particular group, it can report achievement and next steps without forcing a ranking.",
    ],
  }],
  "manage-school-expenses": [{
    heading: "Use periodic supplier and expense reviews",
    paragraphs: [
      "Review recurring suppliers, subscriptions and service contracts at a planned interval. Confirm that the school still receives the service, the approved owner still needs it and the renewal amount matches the agreement. Flag automatic renewals early enough for leadership to decide whether to continue.",
      "Compare expense categories across periods only when definitions are consistent. If a cost moves between categories or a one-off repair distorts the total, state that in the report so managers do not draw the wrong conclusion.",
    ],
  }],
  "keep-accurate-student-records": [{
    heading: "Check accuracy at key transitions",
    paragraphs: [
      "Review student identity, guardian contacts, class placement and access permissions at admissions, the start of a new year, a campus transfer and withdrawal. These checkpoints catch stale information before it affects attendance, billing or communication.",
      "Give each transition a responsible owner and a completion check. If records are transferred between staff, use the school’s approved channel and confirm receipt rather than assuming an email attachment has been safely stored.",
    ],
  }],
  "improve-school-administration": [{
    heading: "Keep improvements from fading after launch",
    paragraphs: [
      "Schedule a short review after the new process has been used for a complete cycle. Ask staff what still requires duplicate entry, which exceptions are frequent and what guidance is unclear. Compare the results with the baseline chosen before implementation.",
      "Assign a process owner to maintain the procedure and train new staff. If the owner changes roles, transfer the checklist and decision history so the school does not quietly return to the old workaround.",
    ],
  }],
  "manage-outstanding-school-fees": [{
    heading: "Separate a collection issue from a service question",
    paragraphs: [
      "A family may contact the school about a balance while also raising a billing or service concern. Route the account check to a finance owner and the service concern to the appropriate school lead, while keeping communication coordinated and private.",
      "Record the agreed next step and avoid sending contradictory instructions from different staff members. If the balance changes after review, update the statement and reminder schedule so a resolved issue is not followed by an outdated automated notice.",
    ],
  }],
  "prepare-end-of-term-school-reports": [{
    heading: "Keep a release checklist for every class",
    paragraphs: [
      "Before approving a class set, confirm every learner is accounted for, marks and comments are complete, the reporting period is correct, the reviewer has signed off and the distribution method is ready. A checklist helps staff catch a missing learner or outdated class label that may not appear in a random sample.",
      "Record the release date and the person responsible for follow-up. If a family cannot access a report, provide a secure support route rather than sending the full class file as a workaround.",
    ],
  }],
  "digitize-school-records": [{
    heading: "Document the system of record",
    paragraphs: [
      "Tell staff which system is authoritative for each record type and how to handle a temporary paper note or offline spreadsheet. Without this rule, parallel copies can diverge and staff may not know which one to update.",
      "When a temporary copy is no longer needed, remove it through the school’s approved process. Keep a record of the migration and acceptance decision, but avoid retaining redundant exports indefinitely.",
    ],
  }],
  "manage-school-attendance": [{
    heading: "Plan attendance follow-up responsibilities",
    paragraphs: [
      "Set a daily or session-based handoff from the person taking attendance to the person who follows up unexplained absences. Include a deadline, a verified contact method and a way to record the response. If the person responsible is away, assign a backup.",
      "Review the process for accessibility and privacy. Families should know how to report an absence, and staff should know where to record an explanation without sharing sensitive circumstances with people who do not need them.",
    ],
  }],
  "benefits-school-management-software": [{
    heading: "Check that the provider’s claims match the workflow",
    paragraphs: [
      "Ask the provider to demonstrate a full task using a realistic example: create or update a record, route an approval, correct an error and retrieve a report. Confirm what requires a manual step, what notifications are sent and which user role can see the information.",
      "Write down any promised feature or support commitment that affects the school’s decision and verify it in the appropriate agreement or documentation. A demonstration is useful evidence of current behavior, but it is not a substitute for checking the service terms.",
    ],
  }],
  "manage-multiple-school-branches": [{
    heading: "Give branch teams a clear escalation path",
    paragraphs: [
      "Name who a campus should contact when a shared policy does not fit a local situation, a central record appears wrong or a report is delayed. State what information to provide and how quickly the central owner will acknowledge the issue.",
      "Review escalations regularly with branch representatives. Repeated concerns may indicate that the common process needs refinement or that staff need additional training, rather than being isolated local exceptions.",
    ],
  }],
  "improve-parent-school-communication": [{
    heading: "Review communication quality, not just message volume",
    paragraphs: [
      "Count unresolved questions, delivery failures and repeated clarification requests alongside the number of notices sent. A rise in message volume does not necessarily mean families are better informed. Ask a sample of parents whether they understand the next action and where to get help.",
      "Use the feedback to improve timing, wording or channel choice. Keep personal learner matters out of general messages and make sure staff know how to handle replies that require a private conversation.",
    ],
  }],
  "manage-school-financial-reports": [{
    heading: "Use a consistent review meeting",
    paragraphs: [
      "A repeatable agenda can cover cash position, budget variances, fee receivables, large commitments, unmatched transactions and prior actions. Focus on the largest or most time-sensitive exceptions and record who will investigate each one.",
      "Separate confirmed facts from forecasts and estimates. If the figures are incomplete, label the limitation and agree when a verified update will be available rather than presenting an uncertain total as final.",
    ],
  }],
  "organize-school-examination-records": [{
    heading: "Keep a chain of responsibility for result release",
    paragraphs: [
      "Record who entered, checked and approved the marks, and who authorized release. Store the approved version separately from drafts and tell staff how to report an error discovered after publication.",
      "Restrict access to the result set to the people who need it. If a file must be exported for a specific review, record the recipient and remove the extra copy when the work is complete under the school’s retention process.",
    ],
  }],
  "manage-private-schools-nigeria": [{
    heading: "Build a termly leadership review",
    paragraphs: [
      "Bring together a small set of verified indicators: enrollment movement, attendance-register completion, unresolved fee reconciliations, assessment readiness and staff coverage. Define each measure and review it with the person who owns the source record.",
      "Use the meeting to assign practical support or a process improvement, not to create more reporting for its own sake. Record decisions and return to them at the next meeting so leaders can see what changed.",
    ],
  }],
  "prepare-school-academic-calendar": [{
    heading: "Communicate changes with a version date",
    paragraphs: [
      "Put a revision date on the calendar and identify the official copy. When an event moves, publish the new date, the affected groups and the reason where appropriate. Tell staff which older copy should no longer be used.",
      "Check connected plans such as examination schedules, parent meetings and transport arrangements. A date change can affect several teams, so assign one owner to confirm the updates are complete.",
      "Keep a small reserve window for activities that depend on external confirmation, but do not use it as an unannounced substitute for a published date. If a provisional event cannot be confirmed, notify the affected families and staff as soon as the school makes a decision and update the single authoritative calendar.",
    ],
  }],
  "manage-student-admissions-west-africa": [{
    heading: "Review the process after each intake",
    paragraphs: [
      "At the end of an intake, review how many applications were incomplete, which questions families asked repeatedly, where staff waited for a decision and how many records needed correction. Use actual school observations rather than assumed regional averages.",
      "Ask staff and a small group of families what was confusing, then update the instructions and responsibility map before the next cycle. Keep country-specific requirements in a separately reviewed checklist so a regional template does not become outdated local policy.",
    ],
  }],
};

export const resourceArticles: ResourceArticle[] = baseResourceArticles.map((article) => ({
  ...article,
  sections: [
    ...article.sections,
    ...(supplementarySections[article.slug] ?? []),
    ...(closingSections[article.slug] ?? []),
  ],
}));

export function getResourceBySlug(slug: string) {
  return resourceArticles.find((article) => article.slug === slug);
}
