/*
  HOW TO ADD A NEW ARTICLE:
  1. Copy one article object below.
  2. Change id to a unique short name (use lowercase letters and hyphens).
  3. Fill in title, category, date (YYYY-MM-DD), excerpt and content.
  4. Put each paragraph of your article in its own quotation marks inside content.
  5. Save this file and upload the updated website files to your host.
*/
const articles = [
  {
    id: "leadership-and-accountability",
    title: "What should we expect from the leaders we elect?",
    category: "Politics & Leadership",
    date: "2026-12-15",
    excerpt: "Leadership is more than promises. It calls for accountability, integrity and a clear commitment to public service.",
    content: [
      "Leadership should be measured by more than campaign promises or public praise. Citizens deserve integrity, transparency and a clear commitment to serving the public.",
      "Supporters also have a responsibility to ask honest questions when leaders fall short. Constructive criticism is not disloyalty; it is part of accountability.",
      "What qualities matter most when you decide who deserves your trust?"
    ]
  },
  {
    id: "cost-of-living-and-government",
    title: "Will the cost of living ever become more manageable?",
    category: "Current Affairs",
    date: "2026-12-15",
    excerpt: "Beyond blaming one administration, how do we measure progress and ask what lasting solutions should look like?",
    content: [
      "Many households hope for a time when the cost of basic needs, taxes and everyday expenses become easier to manage.",
      "Every administration faces different economic conditions, but citizens are entitled to assess policies by their practical effect on ordinary lives.",
      "What lasting changes would make life more affordable for Kenyan families?"
    ]
  },
  {
    id: "community-development-and-participation",
    title: "Development begins when communities participate",
    category: "Community & Development",
    date: "2026-12-15",
    excerpt: "Public projects work best when residents understand priorities, follow implementation and demand accountability.",
    content: [
      "Development is not only about announcing projects. It is also about identifying real community needs, setting priorities and ensuring that public resources deliver value.",
      "Residents can play a useful role by participating in public forums, monitoring projects and raising concerns respectfully.",
      "How can communities become more involved in shaping local development?"
    ]
  },
  {
    id: "hard-work-and-patience",
    title: "Hard work, patience and the realities of life",
    category: "Motivation & Life Lessons",
    date: "2026-12-15",
    excerpt: "Progress is rarely instant. Consistency, smart decisions and resilience matter along the way.",
    content: [
      "Life does not always reward effort immediately. Some people work for years before they see meaningful results, while others face responsibilities that are not visible to the outside world.",
      "Hard work matters, but so do planning, learning, patience and making wise choices with the opportunities available to us.",
      "What has taught you the most about patience and persistence?"
    ]
  },
  {
    id: "family-roots-and-identity",
    title: "Knowing your roots is part of knowing yourself",
    category: "Family & Society",
    date: "2026-12-15",
    excerpt: "Family history, identity and belonging can remain important throughout a person's life.",
    content: [
      "People may build different lives and live far from where they were born, but questions about family history and identity can remain important.",
      "Knowing one's roots can help create a sense of belonging and a clearer understanding of personal history. At the same time, every family story deserves sensitivity and respect.",
      "How important is it for someone to know their family roots?"
    ]
  },
  {
    id: "faith-gratitude-and-respect",
    title: "Gratitude, faith and respect for different beliefs",
    category: "Faith & Reflection",
    date: "2026-12-15",
    excerpt: "Reflection can bring us closer to what matters while reminding us to respect the convictions of others.",
    content: [
      "Faith and gratitude mean different things to different people. For many, reflection is a way to appreciate life, family, health, daily provision and the strength to face challenges.",
      "We can hold our beliefs sincerely while respecting the right of others to understand life through a different faith or perspective.",
      "How can we practise our beliefs while making room for mutual respect?"
    ]
  }
];
