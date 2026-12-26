// Explain each entity for readers outside WashU; titles identify Reeves's role.
// Frick's expansion and commitment: https://source.washu.edu/2026/08/expanded-frick-initiatives-move-civic-research-into-practice/
interface LeadershipRole {
  id: string;
  title: string;
  alias?: string;
  url: string;
  description: string;
  keywords: string;
}

// The homepage and search results share each title and description.
export const leadershipRoles: LeadershipRole[] = [
  {
    id: "weidenbaum-center",
    title: "Director, Weidenbaum Center",
    alias: "Weidenbaum Center on the Economy, Government, and Public Policy",
    url: "https://wc.washu.edu/",
    description: "The center funds social science research and hosts public forums with scholars and policymakers.",
    keywords: "research grants funding public programs"
  },
  {
    id: "frick-initiatives",
    title: "Director, Frick Initiatives",
    url: "https://frick.washu.edu/",
    description: "A $22 million commitment from Robert and Barbara Frick supports translational research to strengthen civil society.",
    keywords: "grants partnerships teaching community projects civil discourse free speech free and open markets personal responsibility"
  },
  {
    id: "chancellor-advisor",
    title: "Senior Advisor to the Chancellor",
    alias: "Office of the Chancellor",
    url: "https://andrewdmartin.washu.edu/people/",
    description: "Reeves co-chairs the Ordered Liberty Project, which promotes free inquiry and open debate across WashU.",
    keywords: "OLP free expression open inquiry"
  }
];
