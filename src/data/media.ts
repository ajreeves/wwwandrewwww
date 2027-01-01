const study = (id: string, label: string) => ({ id, label, kind: "Study", href: `/research/${id}/` } as const);
const book = (id: string, label: string) => ({ id, label, kind: "Book", href: `/books/#${id}` } as const);

const works = {
  noBlankCheck: book("no-blank-check", "No Blank Check"),
  particularistic: book("particularistic-president", "The Particularistic President"),
  rain: study("rain", "Make It Rain?"),
  recounts: study("recounts", "Recounts in New Hampshire"),
  crime: study("crime", "Crime and presidential accountability"),
  economy: study("partisanship-economic-assessments", "How partisans judge the economy"),
  geography: study("urban-rural-gulf", "The urban-rural divide"),
  grants: study("presidential-particularism-divide-dollar", "How presidents distribute federal grants"),
  appearances: study("appearances", "Campaign visits in 2008")
} as const;

export interface MediaStory {
  title: string;
  outlet: string;
  // Preserve month precision when an exact publication day is unavailable.
  date: string;
  url: string;
  audio?: string;
  format?: "Book review" | "Interview" | "Podcast";
  work?: typeof works[keyof typeof works];
  // The essays archive links every match. Outside coverage highlights only the featured work.
  relatedIds?: readonly string[];
  feature?: {
    id: "presidency" | "hurricane" | "pantries";
    question: string;
    summary: string;
    related: string;
    href: string;
  };
}

// Reuse the publication matches in both directions. Keep the archive's short
// labels where available and use the publication heading for other papers.
const worksById = new Map(Object.values(works).map(work => [work.id, work]));

export function essayWorks(story: MediaStory, publications: ReadonlyMap<string, { title: string; type: string }>) {
  const links = (story.relatedIds ?? []).map(id => {
    const publication = publications.get(id);
    if (!publication) throw new Error(`Unknown publication ${id} for ${story.title}`);
    const label = publication.title.split(/: |(?<=\?) /)[0];
    if (publication.type === "Book") return book(id, label);
    if (publication.type === "Chapter") return { ...study(id, label), kind: "Chapter" } as const;
    return worksById.get(id) ?? study(id, label);
  });
  return story.work ? [story.work, ...links] : links;
}

export function mediaFormat({ audio, url, format }: MediaStory) {
  if (audio) return `Audio · ${audio}`;
  return url.endsWith(".pdf") ? "PDF" : format;
}

export function mediaDate(date: string, showYear = true) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC", month: "short", day: date.length === 10 ? "numeric" : undefined,
    year: showYear ? "numeric" : undefined
  });
}

export const commentary: readonly MediaStory[] = [
  {
    title: "Trump treats laws as obstacles, not limits − and the only real check on his rule-breaking can come from political pressure",
    outlet: "The Conversation",
    date: "2025-05-21",
    relatedIds: ["no-blank-check", "unilateral-powers-public-opinion", "public-cost-unilateral-action"],
    feature: {
      id: "presidency",
      question: "What keeps presidential power in check?",
      summary: "Reeves argues that presidents have more reason to obey a court ruling when defying it costs them political support.",
      related: works.noBlankCheck.label,
      href: works.noBlankCheck.href
    },
    url: "https://theconversation.com/trump-treats-laws-as-obstacles-not-limits-and-the-only-real-check-on-his-rule-breaking-can-come-from-political-pressure-255834"
  },
  {
    title: "Biden and Trump will talk big at the debate, but how much could either really do?",
    outlet: "Los Angeles Times",
    date: "2024-06-25",
    relatedIds: ["no-blank-check", "particularistic-president", "ecologies-of-unease", "local-unemployment", "spending", "rain"],
    url: "https://www.latimes.com/opinion/story/2024-06-25/biden-trump-debate-presidential-campaign"
  },
  {
    title: "Biden’s Supreme Court commission probably won’t sway public opinion",
    outlet: "The Conversation",
    date: "2021-06-16",
    relatedIds: ["commissions"],
    url: "https://theconversation.com/bidens-supreme-court-commission-probably-wont-sway-public-opinion-159658"
  },
  {
    title: "This pandemic is a test for leaders. Voters do the grading",
    outlet: "St. Louis Post-Dispatch",
    date: "2020-04-02",
    relatedIds: ["crisis", "rain"],
    url: "https://www.stltoday.com/opinion/columnists/andrew-reeves-this-pandemic-is-a-test-for-leaders-voters-do-the-grading/article_80a024d0-8128-5d4a-809a-122d594e517a.html"
  },
  {
    title: "If Trump took responsibility for coronavirus missteps, it might actually help him",
    outlet: "Washington Post",
    date: "2020-03-26",
    relatedIds: ["pass-the-buck", "crisis"],
    url: "https://www.washingtonpost.com/politics/2020/03/26/if-trump-took-responsibility-coronavirus-missteps-it-might-actually-help-him/"
  },
  {
    title: "Distance and Density, Not Just Demographics, Affect Urban-Rural Vote",
    outlet: "Daily Yonder",
    date: "2020-02-24",
    relatedIds: ["urban-rural-gulf"],
    url: "https://www.dailyyonder.com/distance-and-density-not-just-demographics-affect-urban-rural-vote/2020/02/24/"
  },
  {
    title: "Donald Trump’s lukewarm response to Puerto Rico was pretty predictable. Here’s why",
    outlet: "Washington Post",
    date: "2017-10-02",
    relatedIds: ["particularistic-president", "prespart", "political-disaster", "rain", "presidential-particularism-divide-dollar"],
    url: "https://www.washingtonpost.com/news/monkey-cage/wp/2017/10/02/puerto-rican-residents-dont-vote-for-president-or-congress-could-that-affect-trumps-response-to-hurricane-maria/"
  },
  {
    title: "Presidents create political inequality by allocating Federal dollars to electorally useful constituencies across the country",
    outlet: "LSE USAPP",
    date: "2015-04-06",
    relatedIds: ["presidential-particularism-divide-dollar", "particularistic-president"],
    url: "https://blogs.lse.ac.uk/usappblog/2015/04/06/presidents-create-political-inequality-by-allocating-federal-dollars-to-electorally-useful-constituencies-across-the-country/"
  },
  {
    title: "How Disasters Change Elections",
    outlet: "Reuters",
    date: "2012-11-05",
    relatedIds: ["rain"],
    url: "/papers/disasters-reuters.pdf"
  },
  {
    title: "Florida Disaster Aid Can Help Bush",
    outlet: "Los Angeles Times",
    date: "2004-10-03",
    relatedIds: ["political-disaster"],
    url: "/papers/disasters-latimes1.pdf"
  },
  {
    title: "Plucking Votes From Disasters",
    outlet: "Los Angeles Times",
    date: "2004-05-12",
    relatedIds: ["political-disaster"],
    url: "/papers/disasters-latimes2.pdf"
  }
];

export const coverage: readonly MediaStory[] = [
  {
    title: "Democrats, don’t fear the veto",
    outlet: "The Hill",
    date: "2026-11-24",
    url: "https://thehill.com/opinion/congress-blog/politics/6238065-democrats-trump-veto-strategy/"
  },
  {
    title: "Expanded Frick Initiatives move civic research into practice",
    outlet: "WashU Source",
    date: "2026-08-31",
    url: "https://source.washu.edu/2026/08/expanded-frick-initiatives-move-civic-research-into-practice/"
  },
  {
    title: "Climate disasters do not automatically lead to greater care for the world",
    outlet: "Le Monde",
    date: "2026-08-01",
    relatedIds: ["political-disaster"],
    url: "https://www.lemonde.fr/en/opinion/article/2026/08/01/climate-disasters-do-not-automatically-lead-to-greater-care-for-the-world_6756060_23.html"
  },
  {
    title: "Pantry Punches Above its Weight with Mapping Tool",
    outlet: "Food Bank News",
    date: "2026-06-18",
    feature: {
      id: "pantries",
      question: "Where are food pantry needs going unmet?",
      summary: "Reeves and Matt Gabel adapted an election mapping tool with a St. Louis food pantry to find gaps in food assistance.",
      related: "View pantry map",
      href: "https://foodpantrydeserts.org/map"
    },
    url: "https://foodbanknews.org/pantry-punches-above-its-weight-with-mapping-tool/"
  },
  {
    title: "Swing-State Politics Is Rotting Our Brains and Harming Democracy",
    outlet: "Slate",
    date: "2024-10-14",
    relatedIds: ["presidential-particularism-divide-dollar", "prespart", "particularistic-president"],
    url: "https://slate.com/news-and-politics/2024/10/us-presidential-election-swing-state-politics-harming-democracy.html"
  },
  {
    title: "Trump seeks to boost presidential bid in Hurricane Helene’s wake, analysts say",
    outlet: "Reuters",
    date: "2024-10-01",
    relatedIds: ["rain"],
    url: "https://www.reuters.com/world/us/wake-hurricane-trump-seeks-boost-his-presidential-bid-2024-10-01/"
  },
  {
    title: "Good to Know: What is sociotropic voting in politics?",
    outlet: "Good Authority",
    date: "2024-08-13",
    relatedIds: ["partisanship-economic-assessments"],
    url: "https://goodauthority.org/news/good-to-know-what-is-sociotropic-voting-politics/"
  },
  {
    title: "Columbia’s political-social climate heavily influenced by University of Missouri",
    outlet: "Columbia Tribune",
    date: "2024-02-18",
    url: "https://www.columbiatribune.com/story/news/politics/2024/02/18/columbia-political-social-climate-heavily-influenced-university-of-missouri/72588606007/"
  },
  {
    title: "Activists for hand-counting ballots don’t acknowledge drawbacks: More mistakes, time, and money",
    outlet: "Votebeat",
    date: "2023-11-17",
    work: works.recounts,
    url: "https://www.votebeat.org/2026/02/24/activists-for-hand-counting-ballots-dont-acknowledge-drawbacks-more-mistakes-time-and-money/"
  },
  {
    title: "Checking the American Presidency",
    outlet: "Law & Liberty",
    date: "2023-01-24",
    format: "Book review",
    work: works.noBlankCheck,
    url: "https://lawliberty.org/book-review/checking-the-american-presidency/"
  },
  {
    title: "Was crime as bad as it was portrayed ahead of the midterm elections?",
    outlet: "ABC News",
    date: "2022-11-18",
    relatedIds: ["crime"],
    format: "Interview",
    url: "https://abcnews.go.com/Politics/crime-bad-portrayed-ahead-midterm-elections/story?id=93283079"
  },
  {
    title: "When presidential power meets public opinion",
    outlet: "WashU Arts & Sciences",
    date: "2022-10-05",
    format: "Interview",
    work: works.noBlankCheck,
    url: "https://artsci.washu.edu/ampersand/when-presidential-power-meets-public-opinion"
  },
  {
    title: "Biden Surveys Hurricane Damage in Florida Amid Tension With Governor",
    outlet: "Voice of America",
    date: "2022-10-05",
    relatedIds: ["rain"],
    format: "Interview",
    url: "https://www.voanews.com/a/biden-to-survey-hurricane-ian-damage-in-florida/6776635.html"
  },
  {
    title: "How local and national leaders are tested by major natural disasters",
    outlet: "NPR",
    date: "2022-10-01",
    work: works.rain,
    audio: "3:59",
    feature: {
      id: "hurricane",
      question: "How does a hurricane test a governor?",
      summary: "After Hurricane Ian, Reeves told NPR why a governor’s response can matter most when a storm hits just before an election.",
      related: "Related study",
      href: works.rain.href
    },
    url: "https://www.npr.org/2022/10/01/1126239235/politics-natural-disasters-desantis-hurricane-ian"
  },
  {
    title: "For Republican governors, all economic success is local",
    outlet: "Associated Press",
    date: "2022-08-20",
    url: "https://apnews.com/article/biden-inflation-covid-health-greg-abbott-9a3cba6cd4bf72f2c86fdd539b120bf6"
  },
  {
    title: "Perception matters: How fear about crime impacts presidential approval",
    outlet: "WashU Source",
    date: "2022-04-18",
    work: works.crime,
    url: "https://source.washu.edu/2022/04/perception-matters-how-fear-about-crime-impacts-presidential-approval/"
  },
  {
    title: "Devastating Tornadoes Give Biden One Last Chance to Bridge Red-Blue Rift",
    outlet: "The Daily Beast",
    date: "2021-12-14",
    relatedIds: ["rain"],
    url: "https://www.thedailybeast.com/devastating-tornadoes-give-biden-one-last-chance-to-bridge-red-blue-rift"
  },
  {
    title: "Partisanship, the economy, and presidential accountability",
    outlet: "WashU Source",
    date: "2021-10-21",
    work: works.economy,
    url: "https://source.washu.edu/2021/10/partisanship-the-economy-and-presidential-accountability/"
  },
  {
    title: "White House and HHS Employees Aren’t ‘Exempt’ from Vaccine Mandate",
    outlet: "FactCheck.org",
    date: "2021-10-07",
    url: "https://www.factcheck.org/2021/10/scicheck-white-house-and-hhs-employees-arent-exempt-from-vaccine-mandate/"
  },
  {
    title: "Texas’s Disaster Is Over. The Fallout Is Just Beginning",
    outlet: "The Atlantic",
    date: "2021-02-24",
    format: "Interview",
    work: works.rain,
    url: "https://www.theatlantic.com/politics/archive/2021/02/what-texas-energy-crisis-means-democrats/618127/"
  },
  {
    title: "The Economy is Collapsing. So Are Trump’s Reelection Chances",
    outlet: "The Atlantic",
    date: "2020-04-03",
    url: "https://www.theatlantic.com/ideas/archive/2020/04/most-important-number-trumps-re-election-chances/609376/"
  },
  {
    title: "The divide between us: Urban-rural political differences rooted in geography",
    outlet: "WashU Source",
    date: "2020-02-18",
    work: works.geography,
    url: "https://source.washu.edu/2020/02/the-divide-between-us-urban-rural-political-differences-rooted-in-geography/"
  },
  {
    title: "Republicans Are Learning to Love Unconstrained Executive Power",
    outlet: "Reason",
    date: "2019-12-05",
    relatedIds: ["prespower"],
    url: "https://reason.com/2019/12/05/republicans-are-learning-to-love-unconstrained-executive-power-and-so-are-democrats/"
  },
  {
    title: "Trump’s Tool Kit Does Not Include the Constitution",
    outlet: "New York Times",
    date: "2018-02-08",
    relatedIds: ["unilateral-powers-public-opinion"],
    url: "https://www.nytimes.com/2018/02/08/opinion/trump-democracy-midterm-elections.html"
  },
  {
    title: "Counties that voted for the president get more in disaster relief",
    outlet: "The Economist",
    date: "2017-10-19",
    url: "https://www.economist.com/news/united-states/21730430-federal-aid-sent-puerto-rico-fits-longstanding-pattern-counties-voted"
  },
  {
    title: "Disaster Politics Can Get In The Way Of Disaster Preparedness",
    outlet: "FiveThirtyEight",
    date: "2017-08-31",
    relatedIds: ["rain"],
    url: "https://web.archive.org/web/20240613024505/https://fivethirtyeight.com/features/disaster-politics-can-get-in-the-way-of-disaster-preparedness/"
  },
  {
    title: "The Wisconsin recount may have a surprise in store after all",
    outlet: "Washington Post",
    date: "2016-12-05",
    work: works.recounts,
    url: "https://www.washingtonpost.com/news/monkey-cage/wp/2016/12/05/the-wisconsin-recount-may-have-a-surprise-in-store-after-all/"
  },
  {
    title: "The Particularistic President",
    outlet: "New Books Network",
    date: "2015-10-05",
    format: "Podcast",
    work: works.particularistic,
    url: "https://newbooksnetwork.com/douglas-l-kriner-and-andrew-reeves-the-particularistic-president-executive-branch-politics-and-political-inequality-cambridge-up-2015"
  },
  {
    title: "When Disease Becomes Political: The Likely Electoral Fallout From Ebola",
    outlet: "Pacific Standard",
    date: "2014-10-20",
    relatedIds: ["rain"],
    url: "https://psmag.com/news/disease-becomes-political-likely-electoral-fallout-ebola-92681/"
  },
  {
    title: "In Emergencies, Politicians Are Expected To Master Disaster",
    outlet: "NPR",
    date: "2013-09-17",
    relatedIds: ["rain"],
    format: "Interview",
    url: "https://www.wunc.org/2013-09-17/in-emergencies-politicians-are-expected-to-master-disaster"
  },
  {
    title: "Do presidents really reward the states that voted them into office?",
    outlet: "Washington Post",
    date: "2013-08-29",
    work: works.grants,
    url: "https://www.washingtonpost.com/news/wonk/wp/2013/08/29/do-presidents-really-reward-the-states-that-voted-them-into-office/"
  },
  {
    title: "Disastrous storms can have impact on race for president",
    outlet: "Pittsburgh Post-Gazette",
    date: "2012-10-30",
    relatedIds: ["rain"],
    format: "Interview",
    url: "https://web.archive.org/web/20121102055032/http://www.post-gazette.com:80/stories/news/us/disastrous-storms-can-have-impact-on-race-for-president-659820/"
  },
  {
    title: "How Hurricane Sandy Could Swing the Election",
    outlet: "Mother Jones",
    date: "2012-10-29",
    format: "Interview",
    work: works.rain,
    url: "https://www.motherjones.com/politics/2012/10/hurricane-sandy-2012-election-obama-romney/"
  },
  {
    title: "How Hurricane Sandy Could Matter on Election Day",
    outlet: "The Monkey Cage",
    date: "2012-10-28",
    relatedIds: ["rain"],
    url: "https://goodauthority.org/news/how-hurricane-sandy-could-matter-on-election-day/"
  },
  {
    title: "GOP Taking Cues from Obama for 2012 White House Campaign",
    outlet: "U.S. News & World Report",
    date: "2011-05-10",
    format: "Interview",
    work: works.appearances,
    url: "https://web.archive.org/web/20110513030726/http://www.usnews.com/news/blogs/washington-whispers/2011/05/10/gop-taking-cues-from-obama-for-2012-white-house-campaign"
  },
  {
    title: "The Politics of Disaster",
    outlet: "Harvard Magazine",
    date: "2004-03-01",
    relatedIds: ["political-disaster"],
    url: "https://www.harvardmagazine.com/2004/03/the-politics-of-disaster-html"
  }
];

function storiesForPublication(stories: readonly MediaStory[], id: string) {
  return stories
    .filter((story) => story.work?.id === id || story.relatedIds?.includes(id))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function commentaryForPublication(id: string) {
  return storiesForPublication(commentary, id);
}

export function coverageForPublication(id: string) {
  return storiesForPublication(coverage, id);
}

export function byYear(stories: readonly MediaStory[]) {
  const years = new Map<string, MediaStory[]>();
  for (const story of [...stories].sort((a, b) => b.date.localeCompare(a.date))) {
    const year = story.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year)!.push(story);
  }
  return [...years];
}
