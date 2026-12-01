/** All landing-page copy lives here so sections stay presentational. */

export const nav = {
  announcement: "Receipts+ is now live in Arvo 0.5 beta",
  links: [
    { label: "Features", href: "#features", dropdown: true },
    { label: "Solutions", href: "#how-it-works" },
    { label: "Templates", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  features: [
    { key: "quotely", name: "Quotely", desc: "Create clean price quotes, then turn them into invoices in one click.", tag: "Documents", color: "bg-orange-500" },
    { key: "invoicer", name: "Invoicer", desc: "Professional invoices with your logo, tax, discounts and auto numbering.", tag: "Documents", color: "bg-rose-500" },
    { key: "receipts", name: "Receipts+", desc: "Receipts issued automatically once paid, with amounts spelled out in words.", tag: "New", color: "bg-blue-500" },
    { key: "paytrack", name: "PayTrack", desc: "Track payment status, deposits and balances. Send reminders via WhatsApp.", tag: "Payments", color: "bg-emerald-500" },
  ],
  allFeatures: "Clients, catalog, invoice links, WhatsApp sending, recurring invoices and more.",
};

export const hero = {
  eyebrow: "QUOTES · INVOICES · RECEIPTS",
  title: "Get paid without the paperwork",
  sub: "Arvo turns a quote into an invoice, and an invoice into a receipt, all in one place. Send it over WhatsApp, track every payment, and stop chasing clients.",
  primary: "Try for free",
  secondary: "Sign in",
};

export const notifications = [
  { id: "paid", title: "PT Kopi Lokal paid INV-0231", sub: "QRIS · receipt RCP-0231 issued", amount: 2_500_000, cta: "View receipt", highlight: true },
  { id: "quote", title: "Studio Lima approved QUO-0112", sub: "Converted to invoice INV-0230" },
  { id: "remind", title: "Reminder sent to Bengkel Maju", sub: "INV-0226 is 3 days overdue · via WhatsApp" },
  { id: "new1", title: "Rani Nugraha opened INV-0229", sub: "Viewed on mobile · 2 min ago" },
  { id: "new2", title: "Toko Kain Sari paid INV-0225", sub: "Bank transfer · receipt RCP-0225 issued" },
];

export const invoices = [
  { initials: "KL", name: "PT Kopi Lokal", time: "09:41", sub: "INV-0231 · Website retainer", amount: "Rp2.500.000", status: "Paid", tone: "emerald", selected: true },
  { initials: "SL", name: "Studio Lima", time: "09:20", sub: "INV-0230 · Brand identity", amount: "Rp7.800.000", status: "Partial 50%", tone: "blue" },
  { initials: "RN", name: "Rani Nugraha", time: "08:55", sub: "INV-0229 · Wedding photos", amount: "Rp3.200.000", status: "Due Fri", tone: "amber" },
  { initials: "BM", name: "Bengkel Maju", time: "Yesterday", sub: "INV-0226 · Social media pack", amount: "Rp1.150.000", status: "Overdue", tone: "red" },
  { initials: "TK", name: "Toko Kain Sari", time: "Mon", sub: "INV-0225 · Product photos", amount: "Rp950.000", status: "Paid", tone: "emerald" },
] as const;

export const problem = {
  eyebrow: "// THE PROBLEM //",
  title: "Billing shouldn’t be your second job",
  sub: "Three things that slow every freelancer down, and how Arvo fixes them.",
  cards: [
    { art: "docs", chip: "INV-0231", chipIcon: "file", problem: "Messy documents in Word", title: "One format for every document", desc: "Quotes, invoices, and receipts share a clean, branded layout no more copying old files.", cta: "See templates", status: "Auto-numbered & branded", statusIcon: "hash" },
    { art: "calendar", chip: "Due in 2 days", chipIcon: "clock", problem: "Forgotten follow-ups", title: "Reminders that send themselves", desc: "Arvo reminds clients around due dates, so you never chase payments.", cta: "Set reminders", status: "Reminder sent via WhatsApp", statusIcon: "message" },
    { art: "plank", chip: "Paid · Rp2.500.000", chipIcon: "check", problem: "Handwritten receipts", title: "Receipts on autopilot", desc: "The moment a payment lands, a receipt is issued with the amount spelled out in words.", cta: "View receipt", status: "Receipt issued instantly", statusIcon: "package" },
  ],
} as const;

export const features = {
  eyebrow: "// FEATURES //",
  title: 'From "here\'s my price" to "thanks, paid."',
  sub: "Four tools that work as one, so your billing runs itself from quote to receipt",
  cards: [
    { art: "quotely", wide: true, problem: "Quotes lost in chat threads", title: "Quotes that become invoices", desc: "Send a polished quote with Quotely. Once the client approves, turn it into an invoice in one click, no retyping.", cta: "Try Quotely", status: "Converted in one click", statusIcon: "zap" },
    { art: "invoicer", wide: false, problem: "Messy documents in Word", title: "One format for every document", desc: "Invoicer gives every invoice your logo, tax and auto numbering in one clean layout.", cta: "See templates", status: "Auto-numbered & branded", statusIcon: "hash" },
    { art: "paytrack", wide: false, problem: "Forgotten follow-ups", title: "Know who has paid", desc: "PayTrack shows paid, partial and late invoices at a glance, and reminds clients for you.", cta: "Open PayTrack", status: "Reminder sent via WhatsApp", statusIcon: "message" },
    { art: "receipts", wide: true, problem: "Handwritten receipts", title: "Receipts on autopilot", desc: "The moment a payment lands, Receipts+ issues a receipt with the amount spelled out in words, ready to send.", cta: "View receipt", status: "Receipt issued instantly", statusIcon: "package" },
  ],
} as const;

export const howItWorks = {
  eyebrow: "// HOW IT WORKS //",
  title: "From zero to paid in three steps.",
  sub: "Arvo keeps clients, documents and payments connected, so every step flows into the next.",
  steps: [
    {
      label: "STEP 01", title: "Add your client once.",
      paras: ["Save their name, WhatsApp and billing details a single time.", "Arvo fills them in on every quote, invoice and receipt, so you never retype an address again."],
      card: { title: "CLIENT PROFILE", sub: "Saved once, reused everywhere", fields: [["Name", "PT Kopi Lokal"], ["WhatsApp", "+62 812 3456 7890"], ["Email", "finance@kopilokal.id"], ["Terms", "Net 14 days"]], bars: [["With Arvo", 1, "1×"], ["Manual", 0.18, "every time"]], n1: "Typing client details by hand on every invoice wastes time and invites typos.", n2: "Arvo autofills them on every document." },
    },
    {
      label: "STEP 02", title: "Send the invoice in a link.",
      paras: ["Share it via WhatsApp or email in one tap.", "Clients open it in any browser. No app, no account and no PDF juggling."],
      card: { title: "INVOICE LINK", sub: "Sent via WhatsApp · 09:41", fields: [["Invoice", "INV-0231"], ["Amount", "Rp2.500.000"], ["Due", "14 Dec 2026"], ["Link", "arvo.id/i/0231"]], bars: [["Opened", 1, "✓ seen"], ["Paid", 0.35, "pending"]], n1: "Attaching PDFs means downloads, versions and “which file was it?” messages.", n2: "One link always shows the latest invoice." },
    },
    {
      label: "STEP 03", title: "Get paid, receipt included.",
      paras: ["Clients pay via QRIS or bank transfer.", "Arvo marks the invoice paid and issues the receipt automatically, amount spelled out in words."],
      card: { title: "PAYMENT RECEIVED", sub: "Matched to INV-0231", fields: [["Method", "QRIS"], ["Amount", "Rp2.500.000"], ["Paid on", "12 Dec 2026"], ["Receipt", "RCP-0231"]], bars: [["Paid", 1, "100%"], ["Balance", 0, "Rp0"]], n1: "“Dua juta lima ratus ribu rupiah” is written on the receipt for you.", n2: "Receipt sent to the client instantly." },
    },
  ],
} as const;

export const pricing = {
  eyebrow: "// PRICING //",
  title: "Simple, transparent pricing",
  sub: "Start free. Upgrade when your invoices grow. Switch or cancel anytime.",
  plans: [
    { name: "Free", desc: "For freelancers sending their first invoices. No credit card needed.", monthly: 0, yearly: 0, cta: "Start for free", features: ["10 documents / month", "1 invoice template", "Send via WhatsApp & email", "PDF export"] },
    { name: "Pro", desc: "Unlimited documents, reminders and recurring invoices for busy freelancers.", monthly: 49_000, yearly: 490_000, cta: "Get Arvo Pro", recommended: true, features: ["Unlimited documents", "All invoice templates", "Automatic payment reminders", "Recurring invoices", "Remove Arvo branding"] },
    { name: "Business", desc: "Team seats, multiple brands and reporting for growing businesses.", monthly: 129_000, yearly: 1_290_000, cta: "Get Arvo Business", features: ["Everything in Pro", "5 team seats", "Multiple brands & logos", "Revenue & payment reports", "API / webhook access", "Priority support"] },
  ],
  note: "Prices in IDR. Tax may apply. Need something custom? Contact us →",
};

export const faq = {
  eyebrow: "// FAQ //",
  title: "Questions, answered",
  sub: "Everything you need to know about Arvo. Can’t find it? Chat with us on WhatsApp.",
  items: [
    { q: "Is Arvo really free?", a: "Yes. The Free plan has no time limit and includes 10 documents a month, WhatsApp sending and PDF export. Upgrade to Pro only when you need unlimited documents, reminders or recurring invoices." },
    { q: "Do my clients need an Arvo account to pay?", a: "No. Clients open the invoice link in any browser and pay via QRIS or bank transfer. No app, no sign-up." },
    { q: "Can I add tax and discounts to my invoices?", a: "Yes. Set a tax rate per invoice or per item, and add percentage or fixed discounts. Totals are calculated for you." },
    { q: "Can I use my own logo and brand colors?", a: "Yes, on every plan. Upload your logo and pick a brand color; every quote, invoice and receipt uses it automatically." },
    { q: "Does Arvo process payments for me?", a: "Clients pay you directly via QRIS or transfer. Arvo matches the payment, marks the invoice paid and issues the receipt." },
  ],
};

export const footer = {
  title: "Quoted. Invoiced. Paid.",
  links: [
    { label: "Contact", value: "hello@arvo.id", href: "mailto:hello@arvo.id" },
    { label: "Connect", value: "Instagram", href: "https://instagram.com" },
  ],
  legal: "© 2026 Arvo. Quotes, invoices and receipts, done right. Made in Indonesia.",
};

export const formatIDR = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const formatShortIDR = (n: number) =>
  n === 0 ? "Rp0" : n >= 1_000_000 ? `Rp${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M` : `Rp${Math.round(n / 1000)}K`;
