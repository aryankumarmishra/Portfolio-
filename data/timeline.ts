export type Milestone = { title: string; detail: string; date?: string; phase: 'Completed' | 'In progress' | 'Goal'; link?: string }
export const journey: Milestone[] = [
  { title: 'Studying computer science and AI/ML', detail: 'Rungta College of Engineering and Technology', phase: 'In progress' },
  { title: 'Built a document search engine', detail: 'Implemented an inverted index and Trie with a Java Swing interface.', phase: 'Completed', link: '/projects/mini-search-engine' },
  { title: 'Built and benchmarked a hybrid retrieval system', detail: 'Compared retrieval strategies and built a dashboard for inspecting citations and reports.', phase: 'Completed', link: '/projects/hybrid-rag' },
  { title: 'B.Tech graduation', detail: 'Expected graduation', date: '2028', phase: 'Goal' },
  { title: 'AI/ML internship', detail: 'Apply retrieval and model evaluation skills to practical engineering problems on a team.', phase: 'Goal' },
]
