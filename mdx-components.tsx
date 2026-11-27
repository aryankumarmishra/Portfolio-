import type { MDXComponents } from 'mdx/types'
import { CodeBlock } from '@/components/ui/article-tools'

export function useMDXComponents(): MDXComponents {
  return { pre: CodeBlock }
}
