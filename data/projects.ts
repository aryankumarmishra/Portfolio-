export type ProjectStatus = 'Completed' | 'In development' | 'Planned' | 'Archived'
export type ProjectCategory = 'AI / ML' | 'Generative AI' | 'Data Structures' | 'Social Impact'
export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  featured?: boolean
  summary: string
  tags: string[]
  art?: string
  tint: string
  repository?: string
  demo?: string
  video?: string
  writeup?: string
  screenshots?: { src: string; caption: string; width: number; height: number }[]
  architecture: { name: string; description: string }[]
  metrics?: { value: string; label: string }[]
  methodology?: string
}

export const projects: Project[] = [
  {
    slug: 'hybrid-rag', writeup: 'hybrid-rag', title: 'Hybrid RAG & Evaluation Engine', category: 'Generative AI', status: 'Completed', featured: true,
    summary: 'A document question-answering workbench that compares keyword and semantic retrieval, reranks results and traces answers to their sources.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'PyTorch', 'Ragas'], art: '/images/projects/rag.webp', tint: 'violet',
    repository: 'https://github.com/aryankumarmishra/Hybrid-RAG',
    demo: 'https://rag-api-production-b9675c64.up.railway.app',
    screenshots: [
      { src: '/images/projects/rag-overview.webp', caption: 'Dashboard overview with indexed documents and retrieval comparisons', width: 1440, height: 920 },
      { src: '/images/projects/rag-search.webp', caption: 'A retrieved answer with the original source passage expanded', width: 1440, height: 936 },
    ],
    architecture: [
      { name: 'Index documents', description: 'Parse supported files, create overlapping chunks and store text and source metadata in SQLite.' },
      { name: 'Retrieve candidates', description: 'Compute BM25 scores for exact terms and query Qdrant for similar MiniLM embeddings.' },
      { name: 'Fuse and rerank', description: 'Apply reciprocal rank fusion, with an optional MiniLM cross-encoder to rescore shortlisted passages.' },
      { name: 'Answer and evaluate', description: 'Generate an answer with citations and compare retrieval strategies through offline reports and optional Ragas evaluation.' },
    ],
    metrics: [{ value: '88.6%', label: 'Hybrid Recall@5' }, { value: '0.838', label: 'Reranked nDCG@5' }, { value: '69.7 ms', label: 'Hybrid P95 retrieval' }],
    methodology: 'https://github.com/aryankumarmishra/Hybrid-RAG/blob/main/BENCHMARKS.md',
  },
  {
    slug: 'sahayak-ai', writeup: 'sahayak-ai', title: 'Sahayak AI', category: 'Social Impact', status: 'Completed', featured: true,
    summary: 'A resource coordination prototype that helps NGOs triage incoming cases and match volunteers to community needs.',
    tags: ['React', 'Node.js', 'Firebase', 'Gemini'], art: '/images/projects/sahayak.webp', tint: 'teal',
    repository: 'https://github.com/aryankumarmishra/Sahayak-AI', demo: 'https://sahayakaii.netlify.app',
    architecture: [
      { name: 'Capture reports', description: 'Bring issues into a shared intake workflow so coordinators can see reports in one place.' },
      { name: 'Triage needs', description: 'Use Google Gemini to classify reported issues and recommend a priority and volunteer match.' },
      { name: 'Coordinate response', description: 'Use the admin and volunteer dashboards to assign cases, view locations and track progress.' },
    ],
  },
  {
    slug: 'mini-search-engine', writeup: 'mini-search-engine', title: 'Mini Search Engine', category: 'Data Structures', status: 'Completed', featured: true,
    summary: 'A Java desktop application that indexes documents and looks up matching words through an inverted index.',
    tags: ['Java', 'Swing', 'HashMap', 'Trie'], tint: 'blue',
    repository: 'https://github.com/aryankumarmishra/Mini-Search-Engine',
    architecture: [
      { name: 'Index documents', description: 'Read documents and map each indexed word to its document IDs in a HashMap.' },
      { name: 'Look up words', description: 'Keep indexed words in a Trie and use exact word queries to find the corresponding documents.' },
      { name: 'Display matches', description: 'Present matching documents, index statistics and empty results in a Java Swing interface.' },
    ],
  },
  {
    slug: 'fraud-detection', title: 'Advanced Fraud Detection System', category: 'AI / ML', status: 'Planned',
    summary: 'A planned study of how class imbalance and threshold choice affect suspicious-transaction detection.',
    tags: ['Classification', 'Feature engineering', 'Evaluation'], art: '/images/projects/fraud.webp', tint: 'amber',
    architecture: [
      { name: 'Build a baseline', description: 'Choose a documented transaction dataset and establish a leakage-safe evaluation split.' },
      { name: 'Compare models', description: 'Compare classification and anomaly detection approaches under class imbalance.' },
      { name: 'Evaluate thresholds', description: 'Use precision–recall analysis and investigate errors across operating thresholds.' },
    ],
  },
  {
    slug: 'mini-gpt', title: 'Mini GPT from Scratch', category: 'Generative AI', status: 'Planned',
    summary: 'A small language model planned as a hands-on study of tokenization, self-attention and Transformer training.',
    tags: ['Tokenization', 'Transformers', 'Attention'], art: '/images/projects/gpt.webp', tint: 'blue',
    architecture: [
      { name: 'Tokenize text', description: 'Choose a small corpus and encode its text into token sequences.' },
      { name: 'Train a decoder', description: 'Use embeddings and masked self-attention to predict the next token.' },
      { name: 'Generate samples', description: 'Inspect generated sequences and compare training and validation loss.' },
    ],
  },
  {
    slug: 'movie-recommendation', title: 'Movie Recommendation System', category: 'AI / ML', status: 'Planned',
    summary: 'A planned content-based recommender that ranks similar movies using metadata and user preferences.',
    tags: ['Recommendations', 'Similarity', 'Metadata'], tint: 'teal',
    architecture: [
      { name: 'Prepare metadata', description: 'Normalize available genres, descriptions and other catalog metadata.' },
      { name: 'Rank similar movies', description: 'Compare content representations and return a ranked list for a selected title.' },
      { name: 'Present recommendations', description: 'Build a small interface with metadata and posters where terms permit.' },
    ],
  },
  {
    slug: 'ai-lab', title: 'AI Lab', category: 'Generative AI', status: 'Planned',
    summary: 'A planned workspace for exploring small LLM applications, chat interfaces and grounded generation.',
    tags: ['LLMs', 'Prototyping', 'Evaluation'], tint: 'violet',
    architecture: [
      { name: 'Select an experiment', description: 'Define a small task and the criteria for evaluating its outputs.' },
      { name: 'Run a configured tool', description: 'Route each experiment to a supported backend with bounded input and cost.' },
      { name: 'Inspect outputs', description: 'Expose evidence and failures when the experiment runs.' },
    ],
  },
]
