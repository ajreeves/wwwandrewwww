export const courses = [
  {
    title: "The Practice of Citizenship: Cooperation and Obligations in Democratic Life",
    displayTitle: "The Practice of Citizenship",
    image: "/images/citizenship-course.jpg",
    position: "50% 38%",
    alt: "Pericles delivering the funeral oration in Athens, painted by Philipp Foltz in 1852",
    question: "What do citizens owe one another?",
    activity: "Students lead discussions on free speech and protest, then write a policy paper advising WashU leaders on how to prepare students for citizenship.",
    links: [
      {
        label: "Spring 2026 syllabus (PDF)",
        url: "/practice-of-citizenship-syllabus-spring-2026.pdf"
      }
    ]
  },
  {
    title: "Introduction to American Politics",
    image: "/images/intro-course.jpg",
    position: "50% 80%",
    alt: "Historical mural depicting America's founders",
    question: "How does polarization change the way Washington works?",
    activity: "In weekly discussions led by fellow undergraduates, students use the news to examine how Congress, the president and the courts share power.",
    links: [
      {
        label: "Fall 2024 syllabus",
        url: "https://docs.google.com/document/u/0/d/e/2PACX-1vQEwsc-KnpOY1IIwf8QzK6P0d4cSRdFKf8xxJ9AEhS_55LbCgezSwSWuKN-Sse9Kg561KUWttA7S1-k/pub?pli=1"
      },
      {
        label: "Course video",
        url: "https://www.youtube.com/watch?v=ZcPzyOfqNKQ"
      }
    ]
  },
  {
    title: "Business of Elections",
    displayTitle: "The Business of Elections",
    image: "/images/business-of-elections-course.jpg",
    position: "58% 0%",
    alt: "Illustration of a suited figure running beside an American flag and rising arrows",
    question: "How do you build a presidential campaign from scratch?",
    activity: "In this course with Steven Malter, first-year students gave weekly briefings on the Harris–Trump race and studied how campaigns reach voters.",
    links: [
      {
        label: "Fall 2024 · WashU course story",
        url: "https://artsci.washu.edu/ampersand/how-presidential-election-start"
      }
    ]
  }
] as const;

export const courseArchive = {
  undergraduate: [
    "Campaigns and Elections",
    "Legislative Behavior",
    "The American Presidency",
    "American Elections and Voting Behavior",
    "Looking Back on the 2016 Election",
    "Trump’s First 100 Days"
  ],
  graduate: [
    "American Politics Workshop",
    "Executive Politics",
    "Voting and Elections"
  ]
} as const;

