import type { ResearchTopicSlug } from "./research-topics.ts";
import { publicationVisuals } from "./publication-visuals.ts";

// Cards point to full studies. Chart keys select estimates by row label so
// sorting or expanding the source tables cannot silently relabel a value.
type Chart = {
  layout: "bars" | "columns";
  heading: string;
  shortHeading: string;
  column?: string;
  labels: [source: string, label: string, short: string][];
  precision?: number;
};
type Study = { title: string; finding: string; chart?: Chart };

export const studies = {
  "persistence-of-localism": {
    title: "The Persistence of Localism",
    finding: "Since the 1970s, counties have grown further apart in how they vote for president."
  },
  "short-haul-moves": {
    title: "Short-Haul Moves",
    finding: "Even a move across town can bring voters closer to neighbors who share their politics."
  },
  "political-disaster": {
    title: "Political Disaster",
    finding: "Presidents issued more disaster declarations in states with close presidential elections."
  },
  "no-blank-check": {
    title: "No Blank Check",
    finding: "Voters can favor a policy and still oppose a president’s decision to enact it alone."
  },
  prespower: {
    title: "Public Opinion toward Presidential Power",
    finding: "Americans were more willing to let presidents veto bills than set policy on their own.",
    chart: {
      layout: "bars",
      heading: "Support for presidential powers, 2013",
      shortHeading: "Support, 2013",
      labels: [
        ["Executive privilege", "Claim executive privilege", "Privilege"],
        ["Veto legislation", "Veto legislation", "Veto"],
        ["Enact policy unilaterally", "Set policy without Congress", "Set policy"]
      ]
    }
  },
  "public-cost-unilateral-action": {
    title: "The Public Cost of Unilateral Action",
    finding: "When presidents acted alone, approval of how they handled each issue fell by 11 to 22 points.",
    chart: {
      layout: "columns",
      heading: "Drop in issue approval (percentage points)",
      shortHeading: "Approval lost (pts)",
      column: "Issue approval",
      labels: [
        ["Legalize marijuana", "Legalize marijuana", "Marijuana"],
        ["Cut corporate taxes", "Cut corporate taxes", "Taxes"],
        ["Deploy troops", "Deploy troops", "Troops"]
      ]
    }
  },
  "pass-the-buck": {
    title: "Pass the Buck or the Buck Stops Here?",
    finding: "In four experiments, voters rewarded leaders who took responsibility for a crisis."
  },
  "partisanship-economic-assessments": {
    title: "Partisanship and the Economy",
    finding: "After the 2016 election, Republicans grew more optimistic about the national economy."
  },
  rain: {
    title: "Make it Rain?",
    finding: "After a disaster declaration, the governor’s party gained more vote share than the president’s party.",
    chart: {
      layout: "bars",
      heading: "Gain in vote share (percentage points)",
      shortHeading: "Vote gain (pts)",
      precision: 2,
      labels: [
        ["Governor", "Governor’s party", "Governor"],
        ["President", "President’s party", "President"]
      ]
    }
  },
  "bellwether-locations": {
    title: "Reconsidering Bellwether Locations",
    finding: "Only Clallam County, Washington, backed every presidential winner from 1984 through 2020.",
    chart: {
      layout: "columns",
      heading: "Counties picking the last ten winners",
      shortHeading: "Counties",
      labels: [["1980", "1980", "1980"], ["2000", "2000", "2000"], ["2020", "2020", "2020"]]
    }
  },
  "particularistic-president": {
    title: "The Particularistic President",
    finding: "Presidents steer federal resources toward communities that matter most to their electoral prospects."
  },
  "all-presidents-senators": {
    title: "All the President’s Senators",
    finding: "States received more grant money per person when their senators shared the president’s party.",
    chart: {
      layout: "columns",
      heading: "Increase in federal grants per person",
      shortHeading: "Grant increase",
      labels: [["One", "One allied senator", "1 senator"], ["Two", "Two allied senators", "2 senators"]]
    }
  },
  "poll-worker-retention": {
    title: "Guardians at the Gates",
    finding: "Four in five experienced poll workers surveyed said they were very likely to serve again in 2022."
  },
  lines: {
    title: "Waiting to Vote in 2016",
    finding: "At the polling places studied, morning lines were nearly four times as long as midday lines.",
    chart: {
      layout: "columns",
      heading: "Average number of voters in line",
      shortHeading: "Voters in line",
      labels: [["Morning", "Morning", "Morning"], ["Midday", "Midday", "Midday"], ["Evening", "Evening", "Evening"]]
    }
  },
  recounts: {
    title: "Using Recounts to Measure Accuracy",
    finding: "New Hampshire recounts matched initial counts more closely when officials used optical scanners.",
    chart: {
      layout: "bars",
      heading: "Average discrepancy in recounts",
      shortHeading: "Discrepancy",
      column: "All cases",
      labels: [["Hand count", "Hand count", "Hand"], ["Optical scan", "Optical scan", "Scan"]]
    }
  }
} satisfies Record<string, Study>;

type Id = keyof typeof studies;
export const selections: Record<ResearchTopicSlug | "all", [Id, Id, Id]> = {
  all: ["persistence-of-localism", "short-haul-moves", "political-disaster"],
  "presidential-power": ["no-blank-check", "prespower", "public-cost-unilateral-action"],
  "democratic-accountability": ["pass-the-buck", "partisanship-economic-assessments", "rain"],
  "political-geography": ["persistence-of-localism", "short-haul-moves", "bellwether-locations"],
  "federal-resource-allocation": ["particularistic-president", "political-disaster", "all-presidents-senators"],
  "election-administration": ["poll-worker-retention", "lines", "recounts"]
};

export function previewChart(id: Id) {
  const { chart }: Study = studies[id];
  if (!chart) return;
  const visual = publicationVisuals[id];
  if (!visual || !("rows" in visual)) throw new Error(`Missing figure for ${id}`);
  const column = chart.column ?? visual.columns[1];
  const index = visual.columns.indexOf(column);
  const rows = chart.labels.map(([key, label, short]) => {
    const row = visual.rows.find(([name]) => name === key);
    const value = row?.[index];
    if (typeof value !== "number") throw new Error(`Missing estimate in ${id}: ${key}, ${column}`);
    const text = value.toFixed(chart.precision ?? visual.precision ?? 0) + (visual.unit ?? "");
    return { label, short, value, text };
  });
  const maximum = id === "prespower" ? 100 : Math.max(...rows.map(({ value }) => value));
  const description = [column, visual.measure, ...rows.map(({ label, text }) => `${label} ${text}`)].join(". ");
  return { ...chart, description, rows, maximum };
}
