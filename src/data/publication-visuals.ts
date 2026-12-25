// Page numbers are one-based PDF pages in the linked copies, including front matter.
// Tables use the reported values or percentage-point equivalents. Original plots
// are lossless page excerpts in src/assets/research-figures, keyed by publication ID.
type Source = {
  page: number;
  source: string;
  heading: string;
  note: string;
};

type Comparison = Source & {
  measure: string;
  columns: [string, string] | [string, string, string];
  rows: [string, ...number[]][];
  precision?: number;
  unit?: string;
  max?: number;
  estimates?: boolean;
};

export type PublicationVisual = Comparison | (Source & { alt: string });

export const publicationVisuals: Partial<Record<string, PublicationVisual>> = {
  "all-presidents-senators": {
    page: 11,
    source: "Grant estimates",
    heading: "Does it matter who represents a state in the Senate?",
    measure: "Estimated increase in federal grants per resident compared with a state where neither senator belongs to the president’s party",
    columns: ["Senators in the president’s party", "Increase"],
    rows: [
      ["One", 1.4],
      ["Two", 2.8]
    ],
    note: "The model covers 1984–2008. The estimates are approximate, with the increase for two senators just over 2.8%.",
    precision: 1,
    unit: "%"
  },
  "appearances": {
    page: 8,
    source: "Table 1",
    heading: "Where did the tickets campaign most often?",
    measure: "Candidate and running mate appearances in the nine most visited counties in 2008",
    columns: ["County", "Obama–Biden", "McCain–Palin"],
    rows: [
      ["Hillsborough, FL", 3, 3],
      ["Clark, NV", 3, 2],
      ["Allegheny, PA", 1, 4],
      ["Miami-Dade, FL", 1, 3],
      ["Bernalillo, NM", 1, 3],
      ["Cuyahoga, OH", 1, 3],
      ["Lucas, OH", 3, 1],
      ["Montgomery, OH", 3, 1],
      ["Philadelphia, PA", 2, 2]
    ],
    note: "Both tickets visited Hillsborough County three times. In Ohio, the Republicans favored Cuyahoga County and the Democrats made more stops in Lucas and Montgomery counties."
  },
  "autos": {
    page: 12,
    source: "Model estimates",
    heading: "How much more likely were representatives from auto districts to vote yes?",
    measure: "Estimated difference in the probability of support between House members from districts with and without an auto industry presence",
    columns: ["House vote", "Percentage points"],
    rows: [
      ["Auto bailout", 18],
      ["Cash for Clunkers", 5]
    ],
    note: "The comparison holds ideology and campaign contributions from the Big Three and unions at their average values."
  },
  "bellwether-locations": {
    page: 3,
    source: "Figures 1–3",
    heading: "How many counties picked ten winners in a row?",
    measure: "Counties that voted for the Electoral College winner in every one of the ten elections ending in the year shown",
    columns: ["Last election", "Counties"],
    rows: [
      ["1980", 25],
      ["2000", 81],
      ["2020", 1]
    ],
    note: "Only Clallam County, Washington, backed the winner in all ten presidential elections from 1984 through 2020."
  },
  "caucus": {
    page: 19,
    source: "Figure 1",
    heading: "How often did House Republicans attend party meetings?",
    measure: "Share of observed conference meetings attended by individual members",
    columns: ["Congress", "Median", "Mean"],
    rows: [
      ["110th", 71, 61],
      ["111th", 74, 65],
      ["112th", 77, 68],
      ["113th", 64, 59]
    ],
    note: "A group of infrequent attendees pulled the mean below the median in each Congress. The records cover only part of the 110th and 113th Congresses.",
    unit: "%"
  },
  "commissions": {
    page: 10,
    source: "Experiment results",
    heading: "Did appointing a commission earn more public approval?",
    measure: "Increase over the control group in approval of Obama’s handling of the opioid crisis, on a four-point scale",
    columns: ["Response", "Scale points"],
    rows: [
      ["Direct action", 0.31],
      ["Commission", 0.4],
      ["Commission described as expert", 0.36]
    ],
    note: "All three responses raised approval. The differences between direct action and the two commission scenarios were too small to distinguish reliably.",
    precision: 2
  },
  "context": {
    page: 5,
    source: "Table 1",
    heading: "How much can a county average conceal?",
    measure: "Share of residents who were non-Hispanic White in the places each person visited and in their home census tract",
    columns: ["Participant", "GPS locations", "Home tract"],
    rows: [
      ["1 · West Los Angeles", 26, 32],
      ["2 · Montrose", 64, 51]
    ],
    note: "The Los Angeles County figure was 28% for both people. It came within two points of the first person’s daily surroundings and missed the second’s by 36 points.",
    unit: "%"
  },
  "contextual-determinants": {
    page: 11,
    source: "Figure 3",
    heading: "Does the kind of presidential action matter?",
    alt: "Seven differences in support relative to a general question about unilateral power, with 95% confidence intervals. Only the interval for executive agreements lies entirely above zero.",
    note: "Naming executive agreements raised support by about nine percentage points. For the other six powers, the estimates were compatible with no change."
  },
  "crime": {
    page: 16,
    source: "Figure 2",
    heading: "When did fear of crime weigh on presidential approval?",
    alt: "Estimated changes in approval from the lowest to the highest crime anxiety, grouped by race and presidential administration.",
    note: "The predicted drop was 14 percentage points among White respondents under Clinton and Obama and 19 points among Black respondents under Bush and Trump. The other two race-by-party estimates have intervals that cross zero."
  },
  "democratic-values-executive-power": {
    page: 9,
    source: "Figure 2",
    heading: "How does support for democracy relate to presidential power?",
    alt: "Four scatterplots of survey averages in Africa. Support for presidents bypassing the legislature declines sharply as support for democracy rises. The relationship is weaker for term limits.",
    note: "Each dot represents one survey in one country. The size of the association depends on which constraint on the president respondents considered."
  },
  "ecologies-of-unease": {
    page: 10,
    source: "Figure 1",
    heading: "Where does the local economy begin?",
    alt: "Map of U.S. political regions formed from neighboring counties. Darker areas have a larger Democratic share of the vote.",
    note: "People can share a political environment across county and state lines. The study compares this map of politically similar neighbors with regions drawn using economic and demographic information."
  },
  "electoral-college-particularism": {
    page: 10,
    source: "Table 1",
    heading: "Does it matter where the money goes?",
    measure: "Share of respondents who supported transportation spending, by the location named in the experiment",
    columns: ["Location", "Support"],
    rows: [
      ["Control group", 58],
      ["Another state", 55],
      ["Home state", 69],
      ["Home city", 71]
    ],
    note: "Support was 16 percentage points higher when the spending would benefit the respondent’s city than when it would benefit another state.",
    unit: "%"
  },
  "geolocation": {
    page: 5,
    source: "Figure 1",
    heading: "When does a county average describe a neighborhood?",
    alt: "Distributions of the non-White share of the population across census blocks in Maryland, weighted by block population. A vertical line marks each county mean.",
    note: "In Garrett County, most people lived in blocks close to the county average. In Somerset County, the average falls between two peaks and describes relatively few blocks well."
  },
  "healthcare": {
    page: 17,
    source: "Figure 4",
    heading: "How did the two health care debates unfold?",
    alt: "Party support for the Clinton plan in 1993–94 and the Obama plan in 2009–10. Each D or R marks a poll estimate, with Democratic support consistently higher.",
    note: "Democrats and Republicans were already far apart early in both debates. The gap persisted even as support for the plans changed."
  },
  "leap": {
    page: 25,
    source: "Figure 7",
    heading: "How focused was the parliamentary debate?",
    alt: "Histograms of topic concentration in speeches on the 1866 and 1867 reform bills. More of the 1867 distribution extends toward the right.",
    note: "Higher scores indicate that a speaker concentrated on fewer topics. Speeches on the Conservative bill in 1867 more often stayed within a narrow set of issues."
  },
  "lines": {
    page: 6,
    source: "Table 2",
    heading: "When were the lines longest?",
    measure: "Average number of people in line at ten-minute observations on Election Day in 2016",
    columns: ["Time of day", "Voters in line"],
    rows: [
      ["Morning", 22.5],
      ["Midday", 5.7],
      ["Evening", 4.2]
    ],
    note: "Morning covers the first three hours of voting and evening the last three. These counts describe the size of the line. They cannot tell us how long any one voter waited.",
    precision: 1
  },
  "local-unemployment": {
    page: 16,
    source: "Figure 3",
    heading: "How did local job losses reach the ballot box?",
    alt: "Estimated effects of a one-point increase in county unemployment on support for the incumbent party in 2008, 2012 and 2016. The top row is negative in all three elections. The middle row changes sign.",
    note: "The top row traces the path through judgments of the national economy. The middle row shows the remaining association, which favored the incumbent party in 2012 and 2016. The bottom row combines the two."
  },
  "municipal-administration": {
    page: 10,
    source: "Figure 5",
    heading: "Whose concerns do municipal clerks weigh?",
    alt: "Differences between elected and appointed clerks across three model specifications. Estimates for local residents are positive and those for local executives and legislators are negative.",
    note: "The lower panel shows how much clerks said different groups mattered when they did their jobs. Elected clerks gave residents more weight and local officials less. Lines indicate 95% confidence intervals."
  },
  "partisanship-economic-assessments": {
    page: 8,
    source: "Figure 1",
    heading: "Did partisan views of the economy change overnight?",
    alt: "Average ratings of household finances and the national economy by Democrats and Republicans from 2016 to 2018. The two parties’ national ratings converge and then cross.",
    note: "Higher scores indicate better assessments. Republicans’ national ratings rose after the election, but the party averages moved much less for household finances."
  },
  "pasachoff-reply": {
    page: 14,
    source: "Figure 1",
    heading: "Did presidents of both parties target the same states?",
    alt: "Estimated percentage differences in grants for swing and core states, split by presidential party. Both swing-state estimates lie above zero. The core-state estimates have opposite signs.",
    note: "The largest difference appears in states that reliably supported the president’s party. Under Republican presidents, counties in those states received about 9% more in grants. Lines show 95% confidence intervals."
  },
  "pass-the-buck": {
    page: 13,
    source: "Figure 1",
    heading: "What happened when leaders took responsibility?",
    alt: "Four crisis experiments comparing approval and vote choice with a control group. Taking responsibility increased both outcomes in every scenario. Shifting blame reduced them.",
    note: "In the flood scenario, approval of the mayor’s response rose 23 percentage points when he accepted responsibility, compared with a pledge to address the crisis. Across the four experiments, the increase in willingness to vote for the leader ranged from 15 to 21 points."
  },
  "persistence-of-localism": {
    page: 14,
    source: "Figure 2",
    heading: "How far apart have counties grown?",
    alt: "Average absolute distance between county Democratic vote shares and the national and state results in presidential elections from 1912 to 2024. Both lines rise after the 1970s and turn down after 2016.",
    note: "The orange line compares counties with the country and the green line with their own state. Each county’s weight reflects its share of the national two-party vote. The election returns come from David Leip’s Atlas of U.S. Presidential Elections."
  },
  "political-disaster": {
    page: 7,
    source: "Figure 1",
    heading: "Which states received more disaster declarations?",
    measure: "Expected number of declarations after the Stafford Act, by the losing candidate’s average vote share in the previous three presidential elections",
    columns: ["Losing vote share", "Declarations"],
    rows: [
      ["26.5%", 0.7],
      ["48.5%", 1.4]
    ],
    note: "Across the observed range of competitiveness, the expected number doubled. The 95% intervals were 0.4–1.1 and 1.1–1.7 declarations, respectively.",
    precision: 1
  },
  "poll-worker-retention": {
    page: 7,
    source: "Table 1",
    heading: "Would poll workers come back?",
    measure: "How likely previous poll workers said they were to serve in November 2022",
    columns: ["Response", "Share"],
    rows: [
      ["Very likely", 80.6],
      ["Somewhat likely", 8.5],
      ["Somewhat unlikely", 3.2],
      ["Very unlikely", 7.8]
    ],
    note: "The survey measured intentions in 18 jurisdictions. Actual return rates could differ. Percentages are rounded.",
    precision: 1,
    unit: "%"
  },
  "polling-place-quality": {
    page: 9,
    source: "Table 6.3",
    heading: "Could voters find the polling place?",
    measure: "Share of sites with each feature in the 2016 national sample",
    columns: ["Feature", "Sites"],
    rows: [
      ["Visible from the street", 88.7],
      ["Adequate outdoor lighting", 88.1],
      ["Signs or flags", 86.2],
      ["Clearly marked address", 60]
    ],
    note: "Observers more often saw a building from the street than a clearly marked address. The number of observations varies by item.",
    precision: 1,
    unit: "%"
  },
  "polling": {
    page: 5,
    source: "Student survey",
    heading: "Would students do field research again?",
    measure: "Share of student observers who said they were very or extremely likely to take each step",
    columns: ["Next step", "Share"],
    rows: [
      ["Join a similar project", 52],
      ["Recommend it to a friend", 58]
    ],
    note: "Just over half of the students who answered the survey wanted to take part in a similar study.",
    unit: "%"
  },
  "presidential-particularism-divide-dollar": {
    page: 10,
    source: "Figure 1",
    heading: "Which counties gained the most in federal grants?",
    measure: "Estimated additional grant spending for the median county, weighted by population",
    columns: ["Political connection", "Millions of dollars"],
    rows: [
      ["Swing state", 17],
      ["Core state", 28.3],
      ["Representative in president’s party", 8.6],
      ["Representative in House majority", 10.8]
    ],
    note: "The largest estimate was for states that reliably voted for the president’s party. Each bar is a separate comparison with a similar county. The amounts cannot be added together.",
    precision: 1
  },
  "prespart": {
    page: 20,
    source: "Figure 2",
    heading: "Which districts faced a proposed base closure?",
    alt: "Simulated probabilities of a military base closure in the 1990 proposal, by representative’s party and state competitiveness. Vertical lines show 95% confidence intervals.",
    note: "In uncompetitive states, the estimated probability was about 12% in Democratic districts and 4% in Republican districts. In swing states, the estimates were close together."
  },
  "prespower": {
    page: 8,
    source: "Table 1",
    heading: "Which powers would Americans give the president?",
    measure: "Weighted support for each power in the 2013 Cooperative Congressional Election Study",
    columns: ["Presidential power", "Support"],
    rows: [
      ["Executive privilege", 71.5],
      ["Direct agency implementation", 54.2],
      ["Veto legislation", 46.6],
      ["Use military force unilaterally", 35.2],
      ["Appoint judges without the Senate", 33.3],
      ["Enact policy unilaterally", 26.7]
    ],
    note: "Support varied by nearly 45 percentage points between executive privilege and the authority to make policy without a vote in Congress.",
    precision: 1,
    unit: "%"
  },
  "private-funding": {
    page: 4,
    source: "Table 1",
    heading: "Who favored banning private funding for elections?",
    measure: "Share choosing a ban, by the arguments each group heard",
    columns: ["Argument", "Before election", "After election"],
    rows: [
      ["Neither", 38, 34],
      ["For a ban", 48, 26],
      ["Against a ban", 28, 31],
      ["Both", 39, 25]
    ],
    note: "NORC conducted the first survey and YouGov the second. The two samples contain different people, so the comparison cannot show who changed their mind.",
    unit: "%"
  },
  "public-cost-unilateral-action": {
    page: 7,
    source: "Figure 1",
    heading: "How much support did unilateral action cost?",
    measure: "Decline in support relative to the control group, in percentage points",
    columns: ["Policy", "Candidate support", "Issue approval"],
    rows: [
      ["Legalize marijuana", 16, 22],
      ["Cut corporate taxes", 5, 11],
      ["Deploy troops", 7, 12]
    ],
    note: "On all three issues, unilateral action cost presidents more support for their handling of the issue than for their candidacy."
  },
  "rain": {
    page: 11,
    source: "Tables 1–2",
    heading: "Who gained votes after a disaster declaration?",
    measure: "Estimated gain in the incumbent party’s county vote share for one additional declaration, in percentage points",
    columns: ["Election", "Vote share gain"],
    rows: [
      ["Governor", 3.987],
      ["President", 0.518]
    ],
    note: "When presidents turned down a state’s request, the estimates went in opposite directions. The governor’s party gained 2.65 points and the president’s party lost 0.94 points. Both comparisons use model 3.",
    precision: 3
  },
  "reassessment-long": {
    page: 8,
    source: "Figure 1",
    heading: "Could the model distinguish a battleground state?",
    alt: "Two triangular plots for Republican and Democratic campaign strategy. The simulated probabilities of base, marginal and battleground status overlap across two scenarios.",
    note: "Each corner represents one campaign classification. The crosses use average conditions. The circles add one point of competitiveness and ten electoral votes. The two sets of simulations overlap substantially for both parties."
  },
  "reassessment": {
    page: 4,
    source: "Table 2",
    heading: "Did campaign strategy predict candidate visits?",
    measure: "Electoral College strategy coefficients for appearances in the corrected two-stage least squares models, 1988–1996",
    columns: ["Ticket", "Estimate", "Standard error"],
    rows: [
      ["Republican", 0.403, 2.388],
      ["Democratic", 0.518, 1.129]
    ],
    note: "Each standard error exceeds its estimate. The corrected models leave considerable uncertainty about the role of Electoral College strategy in allocating appearances.",
    precision: 3,
    estimates: true
  },
  "recounts": {
    page: 5,
    source: "Table 12.1",
    heading: "How closely did the first count match the recount?",
    measure: "Weighted average discrepancy in New Hampshire recounts in 2000, 2002 and 2004",
    columns: ["Initial count", "All cases", "Two excluded"],
    rows: [
      ["Hand count", 1.98, 1.72],
      ["Optical scan", 0.95, 0.68]
    ],
    note: "The last column excludes Bradford and Dover Ward 3, two exceptional cases. Optical scanning had the smaller discrepancy in both comparisons.",
    precision: 2,
    unit: "%"
  },
  "rising-seas": {
    page: 14,
    source: "Figure 2",
    heading: "When does exposure to rising seas matter most?",
    alt: "Predicted changes in support for climate mitigation from the lowest to highest susceptibility, by economic ties and attachment to place. The intervals show 90% confidence levels.",
    note: "The right panel separates people by their ties to the community. The association between exposure and policy support was larger among people who identified more strongly with their community."
  },
  "short-haul-moves": {
    page: 11,
    source: "Figure 3",
    heading: "Where did voters move within the San Francisco area?",
    alt: "Flows of registered voters between ZIP codes grouped by Democratic registration, 2012–2020. Many of the widest ribbons connect heavily Democratic origins and destinations.",
    note: "Read from left to right, from the old ZIP code to the new one. Wider ribbons represent more movers. Blue ribbons carry larger shares of registered Democrats and red ribbons larger shares of Republicans."
  },
  "spending": {
    page: 11,
    source: "Figure 5 and notes 26–27",
    heading: "Where did federal grants yield larger electoral rewards?",
    measure: "Estimated swing in the two-party vote toward the incumbent party after a two-standard-deviation increase in grant spending",
    columns: ["State", "Vote swing"],
    rows: [
      ["Noncompetitive", 0.79],
      ["Competitive", 1.81]
    ],
    note: "The study classified a state as competitive when the losing presidential candidate averaged at least 45% of the two-party vote in the previous three elections.",
    precision: 2,
    unit: "%"
  },
  "suspicion-to-sacrifice": {
    page: 11,
    source: "Table A5",
    heading: "What would Americans give up for election security?",
    measure: "Weighted share of respondents willing to accept each tradeoff",
    columns: ["Tradeoff", "YouGov 2024", "NORC 2026"],
    rows: [
      ["Shorter pool hours", 31.9, 28.1],
      ["Delay buying a trash truck", 27.8, 26.5],
      ["Shorter service or library hours", 15.6, 18.1],
      ["Fewer police patrols", 10.7, 10.6],
      ["Cuts to school programs", 7.5, 10.3],
      ["Delay road repairs", 4.8, 7.1]
    ],
    note: "Two U.S. surveys of stated preferences.",
    precision: 1,
    unit: "%",
    max: 35
  },
  "unilateral-inaction": {
    page: 12,
    source: "Figure 1",
    heading: "What did presidents lose by acting alone?",
    measure: "Decline in approval compared with leaving policy unchanged, in percentage points",
    columns: ["Policy", "Handling of issue", "Job performance"],
    rows: [
      ["Immigration", 9, 8],
      ["Health care", 6, 5],
      ["Sanctions", 4, 7]
    ],
    note: "The largest drop came on immigration. Respondents learned the president’s policy preferences in both scenarios."
  },
  "unilateral-powers-public-opinion": {
    page: 6,
    source: "Table 1",
    heading: "Which unilateral powers drew lasting support?",
    measure: "Weighted share endorsing each power in the first and last of four national surveys",
    columns: ["Power", "Nov. 2013", "Jan. 2015"],
    rows: [
      ["Form policy", 26.5, 27.7],
      ["Appoint judges", 33.2, 28.5],
      ["Direct agencies", 53.7, 58.3]
    ],
    note: "At both ends of the study, a majority supported presidential direction of agencies. Fewer than a third endorsed making policy without Congress.",
    precision: 1,
    unit: "%"
  },
  "urban-rural-contentment": {
    page: 9,
    source: "Figure 4",
    heading: "How does attachment to a neighborhood relate to ideology?",
    alt: "Four estimates of the relationship between attachment and ideology. The lines slope toward more conservative views as attachment rises. They flatten in the lower panels.",
    note: "The upper panels show how ideology varies with attachment. The lower panels account for party identification, which explains part of the relationship. The panels on the right also account for place."
  },
  "urban-rural-gulf": {
    page: 19,
    source: "Figure 9",
    heading: "Where does the partisan balance shift?",
    alt: "Predicted party identification by distance from a city and by population density. The dark blue and dark red lines cross in the distance plot and move apart in the density plot.",
    note: "Farther from a city of 100,000 or more, people were more likely to identify as strong Republicans and less likely to identify as strong Democrats. The pattern reverses as population density rises. Bands show 95% confidence intervals."
  }
};
