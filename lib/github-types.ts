export type Repository = { name: string; html_url: string; description: string | null; stargazers_count: number; language: string | null; fork: boolean }
export type PublicEvent = { id: string; type: string; repo: { name: string }; created_at: string }
export type GitHubData = {
  publicRepoCount: number
  repositoryStars: number
  languages: [string, number][]
  repositories: Repository[]
  activity: { id: string; title: string; date: string; href: string }[]
}
