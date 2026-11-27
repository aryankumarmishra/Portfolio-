export type Article = { slug: string; title: string; summary: string; date: string; category: string; tags: string[]; cover?: string; published: boolean }
export const articles: Article[] = []
