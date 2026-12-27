/**
 * Case studies. Every claim here must be true of the public repository: a
 * reader can check it. Say what was not tested instead of leaving it out.
 */
export interface CaseStudy {
  slug: string;
  /** Repository name on GitHub. */
  repo: string;
  title: string;
  summary: string;
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  demo?: string;
  problem: string;
  built: string[];
  hard: { title: string; text: string };
  checked: string[];
  limits: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "phimart",
    repo: "Phimart",
    title: "Phimart",
    summary: "An online shop in Bangla and English, with checkout, stock control and a staff area.",
    stack: ["Django REST Framework", "React", "PostgreSQL", "Playwright"],
    image: {
      src: "/work/phimart.webp",
      alt: "Phimart shop page with search, filters and products",
      width: 1280,
      height: 720,
    },
    problem:
      "Phimart began as a shop API without a storefront. Customers could edit the status and price of their own orders, and stock was never reduced when something was sold.",
    built: [
      "A React storefront: search, cart, checkout, order history, reviews, wishlist and coupons.",
      "Cash on delivery, and cards or mobile banking through SSLCommerz.",
      "A staff area with sales, low stock, product editing and order handling.",
    ],
    hard: {
      title: "Selling the last item only once",
      text: "Two customers can press Buy at the same moment. Checkout locks the products it sells before it counts them, so the second customer is told the item is gone. An online order counts as paid only after the shop has asked SSLCommerz itself and the amount and currency match.",
    },
    checked: [
      "77 API tests, including who may read or change an order.",
      "14 browser tests that shop like a customer and work like staff.",
    ],
    limits: ["Online payment has not been tried against the SSLCommerz test store yet."],
  },
  {
    slug: "support-agent",
    repo: "AI-Customer-Support-Agent",
    title: "AI Customer Support Agent",
    summary:
      "A support assistant for online stores that answers in Bangla and English and shows where each answer came from.",
    stack: ["Django", "PostgreSQL + pgvector", "Celery", "React", "Docker"],
    image: {
      src: "/work/support-agent.webp",
      alt: "Support inbox showing a conversation and the sources behind an answer",
      width: 1280,
      height: 820,
    },
    problem:
      "Small stores answer the same questions about delivery, returns and orders all day, often in a mix of Bangla and English. A chatbot that guesses makes this worse.",
    built: [
      "Search over a store's documents that combines meaning and exact words.",
      "Order tracking that first checks the order number with a phone number or email.",
      "Handover to a person, an inbox for staff, and a chat widget for any website.",
    ],
    hard: {
      title: "Finding out how good the search is",
      text: "I wrote a fixed set of questions with known answers and run it against the search in CI. The right passage comes first for 74% of the questions and is in the first five for 93%. It also showed a weakness: for 9 of 10 questions that the documents cannot answer, the search still returns something.",
    },
    checked: ["Backend and frontend tests, and the search check, run on every pull request."],
    limits: ["The quality of the written answers has not been measured, only the search."],
  },
  {
    slug: "marginalia",
    repo: "marginalia",
    title: "Marginalia",
    summary: "Ask a PDF a question and get an answer with quotes that were checked against the page.",
    stack: ["Next.js", "TypeScript", "pgvector", "Supabase"],
    image: {
      src: "/work/marginalia.webp",
      alt: "Marginalia showing an answer next to the quoted passages it is based on",
      width: 1280,
      height: 820,
    },
    demo: "https://marginalia-henna.vercel.app",
    problem:
      "Language models can invent a quote that looks right. For studying, an answer is only useful if you can open the page and see the sentence.",
    built: [
      "Answers with numbered sources that open the PDF on the right page.",
      "Reading your own PDF: the file stays in your browser and only its text is sent.",
      "Limits per visitor and per day, so a public demo cannot run up a large bill.",
    ],
    hard: {
      title: "Refusing invented quotes",
      text: "Before an answer is shown, the server looks for every quote in the section it names. If a quote is not there, the model is asked again, and if that fails too the visitor gets an error instead of a made-up source.",
    },
    checked: ["35 unit tests, and browser checks at desktop and phone width."],
    limits: ["Scanned PDFs do not work. Answers about uploaded PDFs have not been scored."],
  },
  {
    slug: "gather",
    repo: "Event-Management",
    title: "Gather",
    summary: "Event tickets with QR codes, check-in by phone and a fair waiting list.",
    stack: ["Django", "PostgreSQL", "Tailwind CSS"],
    image: {
      src: "/work/gather.webp",
      alt: "Gather's list of upcoming events",
      width: 1280,
      height: 800,
    },
    problem:
      "A guest list on paper breaks when an event is full, when someone cancels late, or when one ticket is shown twice at the door.",
    built: [
      "One ticket per person, with a QR code that works once.",
      "A waiting list: a freed place goes to whoever has waited longest.",
      "Check-in with a phone camera or by name, and reminder emails the day before.",
    ],
    hard: {
      title: "One place, five people",
      text: "Everything that changes a place locks the event first. A test starts five threads that race for one place and checks that exactly one wins. Emails go out only after the change is saved, so a mail failure never loses a ticket.",
    },
    checked: ["26 tests, including the race for the last place, on PostgreSQL."],
    limits: ["Real email delivery and scanning at a real door have not been tried."],
  },
  {
    slug: "health-report",
    repo: "AI_Health_Checkup",
    title: "Medical Report Explainer",
    summary: "Reads a lab report and explains it in simple English, without letting the AI judge the numbers.",
    stack: ["FastAPI", "React", "OCR", "Gemini"],
    problem:
      "Lab reports are hard to read, and a language model can call a normal value high. In a medical text that mistake matters.",
    built: [
      "Reading values and reference ranges from a PDF or a photo.",
      "An explanation in plain English, written only from checked values.",
      "Comparing a report with an earlier one. Saved values stay in your browser.",
    ],
    hard: {
      title: "Keeping the AI away from the arithmetic",
      text: "Ordinary code decides whether a value is low, normal or high, using the range printed on the same report. If no range is printed, the answer is \"unknown\". The model only turns the result into a sentence.",
    },
    checked: ["381 backend tests and 4 frontend tests."],
    limits: ["It explains and does not diagnose. It has been tested with sample reports, not real patient reports."],
  },
];
