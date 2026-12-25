import { doctoralStudents, undergraduateHonorsTheses } from "../data/doctoralStudents.ts";
import { courses, courseArchive } from "../data/teaching.ts";
import { academicAppointment } from "../data/academic-appointment.ts";
import { cv } from "../data/cv.ts";
import { commentary, coverage, mediaDate } from "../data/media.ts";
import { researchTopics, researchTopicPath } from "../data/research-topics.ts";
import type { CollectionEntry } from "astro:content";
import { normalizeTitle, publicationSummary, yearRank } from "./publications.ts";
import { getPublicationMetadata, publicationSearchText, type Publication } from "./publication-records.ts";
import { publicationArchiveLinks } from "./publication-citations.ts";
import { archiveFindings } from "../data/archive-findings.ts";
import { events, centerEvents } from "../data/talks.ts";
import { leadershipRoles } from "../data/leadership.ts";
import { contentAnchor, eventAnchor } from "./content-anchors.ts";

export interface SiteSearchEntry {
  title: string;
  summary: string;
  type: string;
  year?: string | number;
  searchText: string;
  alias?: string;
  url: string;
  authors?: string[];
  source?: string;
  date?: string;
  format?: string;
  resources?: readonly { label: string; url: string }[];
}

const entry = (item: Omit<SiteSearchEntry, "searchText">, keywords = ""): SiteSearchEntry => ({
  ...item,
  searchText: [item.title, item.summary, item.type, item.year, item.alias, item.source, item.date,
    item.authors?.join(" "), item.resources?.map(link => link.label).join(" "), keywords].filter(Boolean).join(" ").toLowerCase()
});

// Share the archive's curated findings, author order and available downloads.
// Use only the collections included in this build, including on deploy previews.
export function researchSearchEntries(publications: Publication[], books: CollectionEntry<"books">[]) {
  const bookRecords = new Map(publications.filter(p => p.data.type === "Book").map(p => [p.id, p]));
  const papers = publications.filter(p => p.data.type !== "Book").map(p => {
    const metadata = getPublicationMetadata(p);
    const source = p.data.type === "Working Paper" ? p.data.venue : metadata?.journal ?? p.data.venue;
    const resources = publicationArchiveLinks(p, metadata)
      .filter(link => link.label !== "Publisher")
      .map(link => ({ ...link, label: link.label === "Replication" ? "Replication data" : "PDF" }));
    return entry({
      title: p.data.title, type: p.data.type, year: p.data.year,
      summary: archiveFindings[p.id] ?? publicationSummary(p.data, metadata),
      source, authors: p.data.authors, resources, url: `/research/${p.id}/`
    }, publicationSearchText(p, metadata));
  });
  const volumes = books.map(({ id, data, body }) => {
    const record = bookRecords.get(id);
    return entry({
      title: data.title, type: "Book", year: data.year, source: data.publisher,
      summary: record?.data.cardSummary ?? data.summary,
      authors: record?.data.authors ?? ["Andrew Reeves", ...data.coauthors],
      url: `/books/#${id}`
    }, [record && publicationSearchText(record), data.subtitle, data.summary, ...data.themes, body].join(" "));
  });
  return [...papers, ...volumes].sort((a, b) => yearRank(b.year!) - yearRank(a.year!));
}

const pages = [
  { title: "About Andrew Reeves", alias: "Hoover Institution", url: "/about/", summary: "Biography, research interests, university leadership and Reeves’s visiting fellowship at the Hoover Institution.", keywords: `${academicAppointment.title} Harvard PhD photographs visiting fellow professor of law by courtesy` },
  { title: "University leadership", url: "/#leadership", summary: "Reeves directs the Weidenbaum Center and the Frick Initiatives and serves as senior advisor to the chancellor.", keywords: "administration administrative portfolio Office of the Chancellor Ordered Liberty Project" },
  { title: "Research", url: "/research/", summary: "Publications, abstracts, PDFs and replication materials.", keywords: "presidency federal spending political geography public opinion" },
  { title: "Books", url: "/books/", summary: "No Blank Check and The Particularistic President, with reviews and publication information.", keywords: "Cambridge presidential power" },
  { title: "Teaching", url: "/teaching/", summary: "Courses, syllabi and teaching awards in American politics.", keywords: "David Hadas Delores K. Kennedy undergraduate graduate classes" },
  { title: "Election Day as a classroom", url: "/teaching/#election-day", summary: "WashU students counted voters in line at St. Louis polling places on Election Day in 2016.", keywords: "field study polling stations" },
  { title: "Students and advising", url: "/students/", summary: "Doctoral dissertations, undergraduate honors theses and research with students.", keywords: "mentorship mentoring alumni" },
  { title: "Media and commentary", alias: "Press", url: "/news/", summary: "Essays, news coverage, public conversations and interview requests.", keywords: "press op-eds journalism reporters biography photo" },
  { title: "Election Analyst Panel", url: "/news/#featured-panel", summary: "Reeves moderated a discussion with Dave Wasserman, Jacob Rubashkin and Geoffrey Skelley at Harvard University.", keywords: "2025 Political Analytics conference public conversations" },
  { title: "Talks and events", alias: "Speaking", url: "/talks/", summary: "Recordings of public talks, panels and Weidenbaum Center conversations.", keywords: "video YouTube speakers lectures" },
  { title: "Contact", url: "/contact/", summary: "Email, office hours, telephone and mailing address.", keywords: "reeves@wustl.edu 314-935-5636 Seigle Hall directions office appointment speaking invitations speaker requests" },
  { title: "Biography and photo", alias: "Press", url: "/contact/#press-resources", summary: "A short biography to copy and a downloadable portrait of Andrew Reeves.", keywords: "headshot press kit speaker bio photograph journalist organizer" },
  { title: "Curriculum vitae", alias: "CV PDF", url: "/cv/", summary: "Browse or download Andrew Reeves’s academic CV.", keywords: "resume vita academic record", resources: [{ label: "Open PDF", url: cv.path }] }
] as const;

// Some essays also have a longer, curated writing entry, sometimes at a syndicated URL.
export function mediaSearchEntries(writing: SiteSearchEntry[]) {
  const items = [...writing];
  for (const [type, stories] of [["Media coverage", coverage], ["Commentary", commentary]] as const) {
    for (const story of stories) {
      const index = items.findIndex((item) =>
        item.url === story.url || normalizeTitle(item.title) === normalizeTitle(story.title));
      const source = [story.outlet, mediaDate(story.date)].join(" · ");
      const details = {
        type, source: story.outlet, date: mediaDate(story.date),
        format: story.audio ? `Audio · ${story.audio}` : story.url.endsWith(".pdf") ? "PDF" : undefined
      };
      const keywords = [story.feature?.question, story.feature?.summary, story.feature?.related,
        story.audio && "audio", story.url.endsWith(".pdf") && "pdf"].filter(Boolean).join(" ");
      if (index !== -1) {
        const existing = items[index];
        items[index] = { ...existing, ...details, searchText: [existing.searchText, type, source, keywords].join(" ").toLowerCase() };
      } else {
        items.push(entry({ title: story.title, summary: story.feature?.summary ?? "", ...details, url: story.url }, keywords));
      }
    }
  }
  return items;
}

export const supplementalSearchEntries: SiteSearchEntry[] = [
  ...pages.map(({ keywords, ...page }) => entry({ ...page, type: "Page" }, keywords)),
  ...researchTopics.map((topic) => entry({
    title: topic.label,
    alias: topic.alias,
    summary: topic.description,
    type: "Research topic",
    url: researchTopicPath(topic.slug)
  }, topic.question)),
  ...leadershipRoles.map((role) => entry({
    title: role.title,
    alias: role.alias,
    summary: role.description,
    type: "Leadership",
    url: `/#${role.id}`
  }, role.keywords)),
  ...[...doctoralStudents, ...undergraduateHonorsTheses].map((student) => entry({
    title: student.name,
    summary: [student.degree, student.current_position, student.dissertation_or_thesis_title || student.research_description].filter(Boolean).join(". ").replaceAll(".. ", ". "),
    type: "Student",
    year: student.year,
    url: `/students/#${contentAnchor("student", student.name)}`
  }, [student.institution, student.role, student.category, student.research_description, ...(student.awards ?? [])].join(" "))),
  ...courses.map((course) => entry({
    title: course.title,
    summary: `${course.question} ${course.activity}`,
    resources: course.links,
    type: "Course",
    url: `/teaching/#${contentAnchor("course", course.title)}`
  }, course.links.some(link => link.label.includes("syllabus")) ? "Undergraduate course class syllabi" : "Undergraduate course class")),
  ...Object.entries(courseArchive).flatMap(([level, titles]) => titles.map((title) => entry({
    title, summary: `Past ${level} course taught by Andrew Reeves.`, type: "Course", url: `/teaching/#${level}-courses`
  }))),
  ...events.map((event) => entry({
    title: event.question ? `${event.label} — ${event.question}` : event.label,
    summary: event.summary,
    type: "Talk",
    year: event.date.slice(0, 4),
    date: event.dateLabel,
    resources: [{ label: `Watch recording · ${event.duration}`, url: event.watch }],
    url: `/talks/#${eventAnchor(event.watch)}`
  }, [event.title, event.dateLabel, event.format, event.source.label, event.related?.label,
    "video recording YouTube Weidenbaum Center",
    !centerEvents.includes(event) && "Andrew Reeves",
    event.format !== "Book talk" && !centerEvents.includes(event) && "conversation"
  ].filter(Boolean).join(" ")))
];
