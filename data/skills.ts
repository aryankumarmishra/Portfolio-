export type SkillStatus = 'Proficient' | 'Practicing' | 'Currently learning'
export const skillGroups = [
  { name: 'Languages', skills: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Machine Learning', skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Data preprocessing', 'Feature engineering', 'Model evaluation', 'Supervised learning', 'Unsupervised learning'] },
  { name: 'Deep Learning', skills: ['PyTorch', 'Neural networks', 'CNNs', 'Transformers', 'Model training'] },
  { name: 'Generative AI', skills: ['Large language models', 'Retrieval-augmented generation', 'Vector databases', 'Embeddings', 'Prompt engineering', 'AI agents', 'LLM evaluation'] },
  { name: 'Development', skills: ['Git', 'GitHub', 'FastAPI', 'Streamlit', 'Docker', 'VS Code', 'Jupyter Notebook', 'REST APIs', 'Qdrant', 'Firebase'] },
]
type SkillOverride = { status: SkillStatus; source: string }
export const verifiedSkills: Record<string, SkillOverride> = {
  Python: { status: 'Practicing', source: '/projects/hybrid-rag' },
  JavaScript: { status: 'Practicing', source: '/projects/sahayak-ai' },
  'Retrieval-augmented generation': { status: 'Practicing', source: '/projects/hybrid-rag' },
  'Model evaluation': { status: 'Practicing', source: '/projects/hybrid-rag' },
  PyTorch: { status: 'Practicing', source: '/projects/hybrid-rag' },
  Embeddings: { status: 'Practicing', source: '/projects/hybrid-rag' },
  'Vector databases': { status: 'Practicing', source: '/projects/hybrid-rag' },
  FastAPI: { status: 'Practicing', source: '/projects/hybrid-rag' },
  Qdrant: { status: 'Practicing', source: '/projects/hybrid-rag' },
  Docker: { status: 'Practicing', source: '/projects/hybrid-rag' },
  Firebase: { status: 'Practicing', source: '/projects/sahayak-ai' },
}

export const skills = skillGroups.flatMap(group => group.skills.map(name => ({
  name, category: group.name, status: verifiedSkills[name]?.status ?? 'Currently learning',
  source: verifiedSkills[name]?.source,
})))
