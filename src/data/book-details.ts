import type { ResearchTopicSlug } from "./research-topics.ts";

export type BookDetails = {
  argument: string;
  topics: ResearchTopicSlug[];
  study: "political-disaster" | "public-cost-unilateral-action";
  chapter: { number: number; doi: string };
  award?: string;
  quotation: string;
  reception: { label: string; reviewer: string; url: string }[];
  endorsements: { excerpt: string; scholar: string; affiliation: string; institution?: string; url: string }[];
  related: string[];
  publicationInfo: { label: string; value: string; url?: string }[];
};

export const bookDetails: Record<string, BookDetails> = {
  "no-blank-check": {
    argument: "Voters can favor a policy and still oppose a president’s decision to enact it alone. Surveys, experiments and historical polls show how that opposition can limit presidential power.",
    topics: ["presidential-power", "democratic-accountability"],
    study: "public-cost-unilateral-action",
    chapter: { number: 6, doi: "10.1017/9781316795811.006" },
    quotation: "No Blank Check is required reading for any serious scholar or student of American politics.",
    reception: [
      {
        label: "Perspectives on Politics",
        reviewer: "Matthew Eshbaugh-Soha",
        url: "https://doi.org/10.1017/S1537592723001196"
      },
      {
        label: "Political Science Quarterly",
        reviewer: "Kenneth Lowande",
        url: "https://academic.oup.com/psq/article/139/1/132/7512574"
      },
      {
        label: "Law & Liberty",
        reviewer: "Philip A. Wallach",
        url: "https://lawliberty.org/book-review/checking-the-american-presidency/"
      },
      {
        label: "Congress & the Presidency",
        reviewer: "Andrew Rudalevige",
        url: "https://www.tandfonline.com/doi/abs/10.1080/07343469.2024.2307327"
      }
    ],
    endorsements: [
      {
        excerpt: "Political scientists have forever, assumed that ordinary people have no meaningful views about the presidency and presidential power. No longer can that assumption stand. In a masterful work, Andrew Reeves and Jon C. Rogowski have shown that not only do people hold views, expectations, and judgments of the presidency but that their opinions are highly consequential for politics. Hats off to a path-breaking piece of research!",
        scholar: "James L. Gibson",
        affiliation: "Washington University in St. Louis",
        url: "https://www.cambridge.org/core/books/no-blank-check/0FE4E2FC0D017DC70566FDFE94B89007"
      },
      {
        excerpt: "Executive orders, signing statements, budget impoundment, brinksmanship - has the system of checks and balances failed? Has the United States entered the era of the imperial President? Andrew Reeves and Jon C. Rogowski, two of the nation's leading scholars of American institutions, offer a careful and thorough assessment of the ability of its President to act unilaterally. The public - through its commitment to ideas embodied in the Constitution - has time and again constrained what Presidents do. The public itself, more than Congress, has preserved the American system of checks-and-balances. No Blank Check is required reading for any serious scholar or student of American politics.",
        scholar: "Stephen Ansolabehere",
        affiliation: "Harvard University",
        url: "https://www.cambridge.org/core/books/no-blank-check/0FE4E2FC0D017DC70566FDFE94B89007"
      },
      {
        excerpt: "A president is by far the most public politician in America. How successfully they exploit public strategies remains an unsettled question, even after several decades of active research. Into this research field, Andrew Reeves and Jon C. Rogowski offer a fresh consideration: the American public's expectations about how presidents should and should not pursue their goals. For this, No Blank Check commands our attention.",
        scholar: "Samuel Kernell",
        affiliation: "UC San Diego",
        url: "https://www.cambridge.org/core/books/no-blank-check/0FE4E2FC0D017DC70566FDFE94B89007"
      }
    ],
    related: [
      "democratic-values-executive-power",
      "unilateral-powers-public-opinion",
      "contextual-determinants",
      "unilateral-inaction"
    ],
    publicationInfo: [
      { label: "Publisher", value: "Cambridge University Press" },
      { label: "Publication date", value: "Sept. 15, 2022 (digital); Sept. 22, 2022 (hardback/paperback)" },
      { label: "Pages", value: "338 pages" },
      { label: "ISBN", value: "9781316795811 (ebook); 9781107174306 (hardback); 9781316626474 (paperback)" },
      { label: "DOI", value: "10.1017/9781316795811", url: "https://doi.org/10.1017/9781316795811" }
    ]
  },
  "particularistic-president": {
    argument: "Presidents often favor swing states and their party’s strongholds. Decisions about disaster relief, military bases and transportation grants show how elections shape the distribution of federal resources.",
    topics: ["federal-resource-allocation", "political-geography"],
    study: "political-disaster",
    chapter: { number: 4, doi: "10.1017/CBO9781139839341.004" },
    quotation: "Doug Kriner and Andrew Reeves have written a terrific book that is destined to shake up the presidency subfield.",
    award: "2016 Richard E. Neustadt Award",
    reception: [
      {
        label: "Congress & the Presidency",
        reviewer: "Adam L. Warber",
        url: "https://www.tandfonline.com/doi/abs/10.1080/07343469.2016.1169116"
      },
      {
        label: "The Journal of Politics",
        reviewer: "Alex Acs",
        url: "https://www.journals.uchicago.edu/doi/10.1086/685836"
      },
      {
        label: "Perspectives on Politics",
        reviewer: "David A. Crockett",
        url: "https://www.cambridge.org/core/journals/perspectives-on-politics/article/abs/particularistic-president-executive-branch-politics-and-political-equality-by-douglas-l-kriner-and-andrew-reeves-new-york-cambridge-university-press-2015-237p-8184-cloth-2525-paper/68F27782F474D4AC3E05F74BB4D9E4E1"
      }
    ],
    endorsements: [
      {
        excerpt: "In this well-informed and rigorous work, the authors challenge the view of presidential universalism with their finding that presidents routinely allocate federal resources to benefit their partisan and electoral constituencies. The fact that chief executives skew policy to the demands of the electoral college encourages us to reconsider our views of the presidency and the manner in which we elect its occupants.",
        scholar: "George Edwards",
        affiliation: "Texas A&M",
        url: "https://www.cambridge.org/core/books/particularistic-president/1C2686B436BCBFAB3D46EDBD7C2A17C3"
      },
      {
        excerpt: "Doug Kriner and Andrew Reeves have written a terrific book that is destined to shake up the presidency subfield. I, myself, will be arguing with it for a long time. Marshaling an eclectic array of data, Kriner and Reeves contend that presidents are not quite the national statesmen that they are made out to be. Rather, in their basic orientation toward distributive politics and disaster relief aid, presidents can be just as narrow-minded and shortsighted as legislators. Whether presidents and legislators are of a piece, well, that remains to be seen. But with this stimulating book, a gauntlet has been dropped.",
        scholar: "William Howell",
        institution: "University of Chicago",
        affiliation: "Sydney Stein Professor in American Politics, University of Chicago",
        url: "https://www.cambridge.org/core/books/particularistic-president/1C2686B436BCBFAB3D46EDBD7C2A17C3"
      },
      {
        excerpt: "In a book that is beautifully crafted and filled with careful empirical analysis, Kriner and Reeves offer a forceful challenge to mainstream thinking on the presidency, arguing that presidents are just as particularistic in their approach to politics as members of Congress are and cannot be relied upon to counterbalance the latter's parochialism. This volume is destined to be controversial and to stimulate new thinking and research on the presidency.",
        scholar: "Terry Moe",
        affiliation: "William Bennett Munro Professor of Political Science, Stanford University, California",
        url: "https://www.cambridge.org/core/books/particularistic-president/1C2686B436BCBFAB3D46EDBD7C2A17C3"
      }
    ],
    related: [
      "presidential-particularism-divide-dollar",
      "spending",
      "prespart",
      "all-presidents-senators",
      "electoral-college-particularism",
      "pasachoff-reply"
    ],
    publicationInfo: [
      { label: "Publisher", value: "Cambridge University Press" },
      { label: "Publication date", value: "June 5, 2015 (digital); June 12, 2015 (hardback/paperback)" },
      { label: "Pages", value: "248 pages" },
      { label: "ISBN", value: "9781139839341 (ebook); 9781107038714 (hardback); 9781107616813 (paperback)" },
      { label: "Award", value: "Winner of the 2016 Richard E. Neustadt Award from APSA's Presidents and Executive Politics Section" },
      { label: "DOI", value: "10.1017/CBO9781139839341", url: "https://doi.org/10.1017/CBO9781139839341" }
    ]
  }
};
