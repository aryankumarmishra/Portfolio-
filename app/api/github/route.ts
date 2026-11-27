import { NextResponse } from 'next/server'
import { portfolio } from '@/config/portfolio'
import type { GitHubData, Repository, PublicEvent } from '@/lib/github-types'

async function github<T>(path: string): Promise<T> {
  const token = process.env.GITHUB_TOKEN
  const response = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    signal: AbortSignal.timeout(5500), next: { revalidate: 3600 },
  })
  if (!response.ok) throw new Error('GitHub unavailable')
  return response.json() as Promise<T>
}

const actions: Record<string, string> = { PushEvent: 'Pushed changes to', CreateEvent: 'Created a resource in', IssuesEvent: 'Updated an issue in', PullRequestEvent: 'Updated a pull request in', ReleaseEvent: 'Updated a release in' }
export async function GET() {
  const account = encodeURIComponent(portfolio.githubUsername)
  if (!portfolio.features.github) return NextResponse.json({ message: 'GitHub integration disabled.' }, { status: 404 })
  try {
    const [profile, repositories, events] = await Promise.all([
      github<{ public_repos: number }>(`/users/${account}`),
      github<Repository[]>(`/users/${account}/repos?per_page=100&sort=updated`),
      github<PublicEvent[]>(`/users/${account}/events/public?per_page=20`).catch(() => []),
    ])
    const languages = new Map<string, number>()
    const original = repositories.filter(repo => !repo.fork)
    for (const repo of original) if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1)
    const data: GitHubData = {
      publicRepoCount: profile.public_repos,
      repositoryStars: original.reduce((total, repo) => total + repo.stargazers_count, 0),
      languages: [...languages].sort((a, b) => b[1] - a[1]).slice(0, 6),
      repositories: original.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 4),
      activity: events.filter(event => actions[event.type] && /^[\w.-]+\/[\w.-]+$/.test(event.repo.name)).slice(0, 4)
        .map(event => ({ id: event.id, title: `${actions[event.type]} ${event.repo.name.split('/')[1]}`, date: event.created_at, href: `https://github.com/${event.repo.name}` })),
    }
    return NextResponse.json(data, { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=3600' } })
  } catch {
    return NextResponse.json({ message: 'GitHub data is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'public, s-maxage=60' } })
  }
}
