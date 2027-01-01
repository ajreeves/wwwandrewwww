export const cv = {
  path: "/reevescv.pdf",
  updated: "2027-01-01",
  pages: 13,
  // The PDF's embedded bookmarks all target its first page. Use the actual
  // heading baselines (PDF points from the bottom), including both on page 2.
  sections: [
    { label: "Academic appointments", page: 1, y: 519 },
    { label: "Education and awards", page: 2, y: 559 },
    { label: "Books", page: 2, y: 223 },
    { label: "Journal articles", page: 3, y: 723 },
    { label: "Grants", page: 7, y: 219 },
    { label: "Talks and presentations", page: 8, y: 374 },
    { label: "Teaching and advising", page: 10, y: 626 },
    { label: "Professional service", page: 11, y: 583 },
    { label: "University leadership and service", page: 12, y: 723 }
  ]
} as const;
