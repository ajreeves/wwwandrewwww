import { courses } from "./teaching.ts";
import { contentAnchor } from "../utils/content-anchors.ts";

const citizenship = courses.find((course) => "displayTitle" in course && course.displayTitle === "The Practice of Citizenship");
if (!citizenship) throw new Error("Missing citizenship course for Talks");

// Dates and titles refer to the event, not the YouTube upload. Keep month
// precision when the Center only supplies the month. Runtimes are from YouTube.
export const eventPhotos: Record<string, { src: string; credit?: string; position?: string }> = {
  // The December book talk was virtual. Identify this as an illustration in the credits.
  "9uWOQAFgWNc": { src: "/images/andrew-reeves-research-presentation-2026.jpg", position: "center 12%" },
  "-xeyS7nilpU": { src: "/images/andrew-reeves-carolyn-bourdeaux.jpg", credit: "Sid Hastings/WashU", position: "center 38%" },
  "TJEnJcU-PRE": { src: "/images/andrew-fed-page.jpg", credit: "Sid Hastings/WashU" },
  "qpFScg4RRyY": { src: "/images/editorial/adriana-kugler-conversation.jpg", credit: "Jerry Naunheim Jr./WashU" },
  // The Center's September 2025 gallery identifies the three panelists.
  "1T0Oz9wY6P4": { src: "/images/benjamin-storey-andrew-reeves-robert-doar.jpg", credit: "Weidenbaum Center", position: "center 27%" }
};

export interface Recording {
  id: string;
  title: string;
  label: string;
  date: string;
  dateLabel: string;
  duration: string;
  format: string;
  summary: string;
  source: { label: string; url: string };
  question?: string;
  related?: { label: string; url: string };
}

function recording(item: Recording) {
  return {
    ...item,
    watch: `https://www.youtube.com/watch?v=${item.id}`,
    embed: `https://www.youtube.com/embed/${item.id}`
  };
}

export const featuredTalks = [
  recording({
    id: "9uWOQAFgWNc",
    title: "December 2023 Policy Lunch: Andrew Reeves on Concerns over Presidential Executive Power",
    label: "No Blank Check",
    date: "2023-12",
    dateLabel: "Dec 2023",
    duration: "56:59",
    format: "Book talk",
    question: "Why do voters resist presidents acting alone?",
    summary: "In this virtual book talk, Reeves explains why even voters who favor a policy object when a president bypasses Congress to enact it.",
    source: { label: "About the book", url: "/books/#no-blank-check" },
    related: { label: "Related study", url: "/research/public-cost-unilateral-action/" }
  }),
  recording({
    id: "qpFScg4RRyY",
    title: "April 2024 Forum: The Outlook for the U.S. Economy and Monetary Policy with Adriana D. Kugler",
    label: "Adriana D. Kugler",
    date: "2024-04-03",
    dateLabel: "Apr 3, 2024",
    duration: "56:00",
    format: "Forum and Q&A",
    question: "When should the Fed cut interest rates?",
    summary: "Adriana Kugler, then a Federal Reserve governor, explains how inflation and the job market shape rate decisions. Reeves leads the Q&A.",
    related: { label: "Center recap", url: "https://wc.washu.edu/weidenbaum-center-newsletter-april-2024" },
    source: { label: "Prepared remarks", url: "https://www.federalreserve.gov/newsevents/speech/kugler20240403a.htm" }
  }),
  recording({
    id: "1T0Oz9wY6P4",
    title: "The Future of Civic Education and Universities",
    label: "Civic education",
    date: "2025-09-04",
    dateLabel: "Sep 4, 2025",
    duration: "1:29:45",
    format: "Panel discussion",
    question: "What should universities teach about citizenship?",
    summary: "Reeves asks Robert Doar and Benjamin Storey how universities can protect free speech and help students debate political differences.",
    source: { label: "Event recap", url: "https://wc.washu.edu/weidenbaum-center-newsletter-september-2025" },
    related: { label: "Citizenship course", url: `/teaching/#${contentAnchor("course", citizenship.title)}` }
  })
];

export const conversations = [
  recording({
    id: "jAvZp5nLsFs",
    title: "A Fireside Chat with James Bullard",
    label: "James Bullard",
    date: "2024-09",
    dateLabel: "Sep 2024",
    duration: "1:03:51",
    format: "Fireside chat",
    question: "How do elections and the economy shape one another?",
    summary: "Reeves talks with former St. Louis Fed president James Bullard about the 2024 election and the economy.",
    source: { label: "Center newsletter", url: "https://wc.washu.edu/weidenbaum-center-newsletter-august-2024" }
  }),
  recording({
    id: "FEn1wxqnSUQ",
    title: "Hoover Fellow and Presidential Campaign Advisor: A Conversation with Lanhee J. Chen",
    label: "Lanhee J. Chen",
    date: "2023-01-25",
    dateLabel: "Jan 25, 2023",
    duration: "56:42",
    format: "Q&A",
    question: "What does it take to win a statewide election?",
    summary: "Reeves asks campaign adviser Lanhee Chen about his California campaign and the Republican Party’s prospects in 2024.",
    source: { label: "Event program", url: "https://happenings.washu.edu/event/a_conversation_with_lanhee_j_chen" }
  })
];

// These events were led by other speakers. Introductions and closing remarks
// are distinct from moderating a conversation or giving the featured talk.
export const centerEvents = [
  recording({
    id: "421Ykr1wdPY",
    title: "Ukraine at a Crossroads: Former Ukrainian President Viktor Yushchenko",
    label: "Ukraine at a Crossroads",
    date: "2026-10-28",
    dateLabel: "Oct 28, 2026",
    duration: "1:20:18",
    format: "Conversation",
    summary: "Former Ukrainian president Viktor Yushchenko discusses the war with Russia and Ukraine’s future in Europe with Vijay Ramani.",
    source: { label: "Event program", url: "https://wc.washu.edu/past-events/ukraine-crossroads-former-ukrainian-president-viktor-yushchenko" }
  }),
  recording({
    id: "-xeyS7nilpU",
    title: "Governing Past Gridlock: Why Fiscal Responsibility Still Matters",
    label: "Governing Past Gridlock",
    date: "2026-01-14",
    dateLabel: "Jan 14, 2026",
    duration: "1:02:18",
    format: "Talk",
    summary: "Former U.S. Representative Carolyn Bourdeaux discusses fiscal responsibility, the federal budget and political trust.",
    source: { label: "Event program", url: "https://wc.washu.edu/past-events/governing-past-gridlock-why-fiscal-responsibility-still-matters" }
  }),
  recording({
    id: "TJEnJcU-PRE",
    title: "The Past, Present, and Future of the Federal Reserve",
    label: "The Past, Present, and Future of the Federal Reserve",
    date: "2025-09-29",
    dateLabel: "Sep 29, 2025",
    duration: "1:00:04",
    format: "Panel discussion",
    summary: "Karen Branding moderates a conversation with Alberto Musalem, James Bullard and Thomas Melzer about the changing role of the Fed.",
    source: { label: "Event program", url: "https://happenings.washu.edu/event/the-past-present-and-future-of-the-federal-reserve" }
  }),
  recording({
    id: "yUeC-xgeLVM",
    title: "Labor, Regulation, and the Changing Economy Panel",
    label: "Labor, Regulation, and the Changing Economy",
    date: "2025-02-24",
    dateLabel: "Feb 24, 2025",
    duration: "58:43",
    format: "Panel discussion",
    summary: "Pauline Kim leads a discussion of tariffs, immigration and labor markets with Jonathan Wolfson, Rick Barrett and Jake Rosenfeld.",
    source: { label: "Center recap", url: "https://wc.washu.edu/weidenbaum-center-newsletter-march-2025" }
  })
];

export const events = [...featuredTalks, ...conversations, ...centerEvents];
export type Talk = (typeof events)[number];
