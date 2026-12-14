export const email = "fajardocyrellangel@gmail.com";
export const location = "Davao City, Philippines";

export const services = [
  {
    slug: "bookkeeping",
    title: "Accounting & Bookkeeping",
    summary: "Keep your accounts up to date with reconciled transactions and a clear month-end close.",
    introduction: "Whether you’re catching up on a backlog or looking for regular support, we organize your records into a monthly picture of what you earned, spent, and still owe.",
    deliverables: [
      ["Transaction recording", "We sort sales, purchases, fees, and owner transactions into a consistent chart of accounts."],
      ["Account reconciliation", "We compare your books with bank, card, and e-wallet statements and flag missing or duplicate entries."],
      ["Month-end review", "We prepare a summary of income and expenses, outstanding invoices, and items that still need your attention."],
    ],
    preparation: "Tell us when your accounts were last reconciled, which bookkeeping tools you use, and roughly how many transactions you process in a month.",
  },
  {
    slug: "tax-compliance",
    title: "Tax & Compliance",
    summary: "Plan ahead for BIR filings, organize supporting records, and understand your tax obligations.",
    introduction: "We start with your Bureau of Internal Revenue (BIR) registration and actual business activity. Together we map out the tax returns, payments, and records that apply to you.",
    deliverables: [
      ["Filing calendar", "We identify applicable returns and create a schedule for gathering records, review, filing, and payment."],
      ["Return preparation", "We reconcile figures with your books, review supporting documents, and prepare the applicable returns for your approval."],
      ["Filing records", "We help you organize proof of submission and payment and highlight changes to discuss before the next period."],
    ],
    preparation: "Let us know your business structure, whether you’re VAT-registered, and the date of your next known deadline. We’ll arrange a separate way to review records.",
  },
  {
    slug: "payroll",
    title: "Payroll Services",
    summary: "Manage pay runs, deductions, payslips, and contribution schedules for your team.",
    introduction: "A reliable payroll process gives employees a clear explanation of their pay and gives you time to check the numbers before payday.",
    deliverables: [
      ["Payroll setup", "We establish cutoffs and a consistent process for collecting attendance, approved leave, overtime, and employee changes."],
      ["Pay calculations", "We prepare a payroll register and individual payslips with applicable withholding, contributions, and adjustments."],
      ["Contribution schedules", "We summarize amounts for SSS, PhilHealth, and Pag-IBIG and reconcile payroll totals to the accounts."],
    ],
    preparation: "Share your approximate headcount, pay frequency, and the timekeeping system you use. Please leave employee details out of the initial request.",
  },
  {
    slug: "business-advisory",
    title: "Business Advisory",
    summary: "Test your next decision with cash flow forecasts, budgets, and break-even analysis.",
    introduction: "When you’re considering a new hire, equipment purchase, or second branch, we put the expected costs and returns into a forecast you can use.",
    deliverables: [
      ["Cash flow forecast", "We map when cash actually comes in and when bills, payroll, and other commitments fall due."],
      ["Scenario comparison", "We compare a baseline with alternative assumptions for sales, costs, and payment timing."],
      ["Decision review", "We identify the figures that matter most and agree on what to watch as the plan unfolds."],
    ],
    preparation: "Think of one decision you’re weighing and when you need to make it. Estimates are enough to begin the conversation.",
  },
  {
    slug: "business-registration",
    title: "Business Registration",
    summary: "Get a step-by-step plan for setting up your business and organizing its first records.",
    introduction: "From a new freelance practice to a growing company, each business has its own registration path. We help you identify the relevant steps and prepare for day one.",
    deliverables: [
      ["Requirements checklist", "We map out the steps that apply to your business, including relevant DTI or SEC, local government, and BIR requirements."],
      ["Document preparation", "We review your application materials for consistency and help you keep track of submissions and outstanding items."],
      ["First-month setup", "We outline how to organize invoices, record initial expenses, and build your first compliance calendar."],
    ],
    preparation: "Describe the activity, who will own the business, where you plan to operate, and any registration steps you’ve already taken.",
  },
  {
    slug: "financial-reporting",
    title: "Financial Reporting",
    summary: "See how your business is performing with financial statements and management reports.",
    introduction: "We turn reconciled accounts into a practical set of reports, so you can see where money is tied up and how results compare with your plans.",
    deliverables: [
      ["Financial statements", "We prepare a statement of financial position and an income statement from your records and discuss material changes."],
      ["Performance review", "We compare results across periods, flag unusual movements, and show what changed in margins and operating costs."],
      ["Management reporting", "We tailor a recurring report around the questions you need to answer, from overdue accounts to available cash."],
    ],
    preparation: "Tell us who will use the reports and what they need to learn. If a third party has requested audited statements, mention that requirement at the outset.",
  },
] as const;

export const faqs = [
  ["Who do you work with?", "We work with individual professionals, freelancers, startups, and established small and medium-sized businesses. We’ll use the first conversation to understand your work and recommend a scope that fits."],
  ["How much will my accounting services cost?", "Fees depend on the volume of transactions, the number of employees, the state of your records, and the work you need. We’ll agree on a written scope and fee with you before starting."],
  ["Can you help if my books are behind?", "Yes. We’ll identify the last reconciled period, list the records you have, and prioritize any upcoming filing deadlines. From there we can plan the catch-up work in stages."],
  ["Can we work together remotely?", "Yes. You can request a video meeting or discuss meeting in Davao City. If a step requires original documents or an in-person visit, we’ll flag it when we plan the work."],
  ["What should I prepare for a consultation?", "Bring a short description of your business, the accounting tools you use, and any deadlines you’re concerned about. Please keep financial records, tax identifiers, and passwords out of the contact form."],
] as const;
