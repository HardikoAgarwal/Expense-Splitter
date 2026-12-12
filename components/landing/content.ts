/** Every word on the landing page. Hissa's own demo names (Aarav, Meera, Kabir, Tara) are placeholders. */
export const NAV_LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Who it's for", href: "#for" },
  { label: "Questions", href: "#faq" },
]

export const HERO = {
  eyebrow: "Free expense splitter for flatmates and friends",
  lines: [["Split", "the", "bill."], ["Keep", "the", "peace."]],
  serifWord: "peace.",
  sub: "One shared ledger for your flat, your trip or your friend group. Everyone sees who paid and who owes, and settles up over UPI without the awkward maths.",
  note: "Free to use. Create an account in under a minute.",
}

export const READOUTS = [
  { k: "Accuracy", v: "Paise-exact" },
  { k: "Settle up", v: "UPI, one tap" },
  { k: "Price", v: "Free" },
  { k: "Install", v: "Home screen app" },
]

export const TICKER = [
  "Rent on the 1st",
  "Groceries, all month",
  "Goa, five friends",
  "Wi-Fi and the electricity",
  "Dinner at O Pedro",
  "Who paid for the cab",
  "A weekend in Coorg",
  "The cleaner, fortnightly",
]

export const STAGE = {
  eyebrow: "How it works",
  title: "Twelve debts in. Three payments out.",
  titleSerif: "Three",
  steps: [
    { n: "01", note: "Amount, category, payer", title: "Everyone adds what they spend", body: "Rent, groceries, the Wi-Fi, a round of dinner. Log it in seconds and choose who shares it." },
    { n: "02", note: "Equal, exact or custom", title: "Every cost splits itself", body: "Equal, exact amounts or only the people involved. Each share is tracked to the paisa." },
    { n: "03", note: "Positive means you're owed", title: "Balances net out", body: "Hissa adds up what each person paid against what they owe. Positive means you're owed." },
    { n: "04", note: "One approval settles it", title: "The fewest payments settle it", body: "Instead of everyone paying everyone, a handful of transfers clears the whole group." },
  ],
}

export const BENTO = {
  eyebrow: "Features",
  title: "Everything a shared home needs, and nothing it doesn't.",
  titleSerif: "nothing",
  sub: "Built for the things that actually go wrong when people split costs: unfair shares, forgotten payments, silent disagreements.",
}

export const FOR = {
  eyebrow: "Who it's for",
  title: "Made for how people actually share.",
  titleSerif: "share.",
  scenes: [
    { tag: "Flatmates", title: "Rent on the 1st, everything else all month", body: "Recurring rent, bills and groceries in one ledger, with a summary of where the month went." },
    { tag: "Trips", title: "Five friends, one trip, one ledger", body: "Add costs as they happen. Split only among the people who were there. Settle on the way home." },
    { tag: "Couples", title: "Shared life, without the spreadsheet", body: "Keep a running balance that stays fair and never needs a conversation to untangle." },
    { tag: "Dinners", title: "Split the bill, not the evening", body: "Everyone has a different order. Choose exact amounts and move on with your night." },
  ],
}

export const JOURNEY = {
  eyebrow: "Get in",
  title: "From invite to settled in minutes.",
  titleSerif: "settled",
  steps: [
    { title: "Get an invite", body: "Hissa is private. Someone in your group shares a link or a short code, and nobody else can walk in." },
    { title: "Create your account", body: "Choose your name, email and password on the invite page. You land straight inside the group." },
    { title: "Add the first expense", body: "Log what you paid. Everyone sees it at once, and the balances start working for you." },
  ],
}

export const CLOSING = {
  title: "Keep the peace. Split the rest.",
  titleSerif: "peace.",
  sub: "Create a free account in under a minute, or sign in and pick up where your group left off.",
}

export const FAQ = [
  { q: "Is Hissa free?", a: "Yes. Hissa is free to use for your groups, with no ads and no limits on expenses." },
  { q: "How do I get started?", a: "Create an account with your name, email and a password, then start a group for your flat or trip. To bring others in, share the group link or its short code." },
  { q: "Is my group private?", a: "Yes. Anyone can create an account, but nobody sees a group unless they join it with its link or code." },
  { q: "How does settling up work?", a: "Pay the other person over UPI, then mark it paid in Hissa. They check they received it and approve, and both balances update." },
  { q: "Can I split unevenly?", a: "Yes. Split equally, by exact amounts, or only among the people who shared the cost. Shares are stored in whole paise so totals always add up." },
  { q: "Does it work on my phone?", a: "Hissa is built for phones. Add it to your home screen to use it like an app, and it keeps working when your signal drops." },
]
