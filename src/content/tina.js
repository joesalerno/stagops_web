import { createElement, useEffect, useRef, useState } from 'react'
import { createClient } from 'tinacms/dist/client'
import { TinaMarkdown } from 'tinacms/dist/rich-text'
import { queries } from '../../tina/__generated__/types.js'

const tinaApiUrl = import.meta.env.VITE_TINA_API_URL || (import.meta.env.DEV ? 'http://localhost:4001/graphql' : '')

const client = tinaApiUrl
  ? createClient({
      url: tinaApiUrl,
      token: import.meta.env.VITE_TINA_TOKEN || '',
      queries,
    })
  : null

export function useTinaDocument(collection, relativePath, fallback) {
  const [document, setDocument] = useState(fallback)

  useEffect(() => {
    if (!client || !relativePath) return undefined
    const query = client.queries[collection]
    if (!query) return undefined

    let active = true
    query({ relativePath })
      .then((result) => {
        const nextDocument = result.data?.[collection]
        if (active && nextDocument) setDocument({ ...nextDocument, slug: nextDocument.slug || nextDocument._sys?.basename })
      })
      .catch(() => {})

    return () => { active = false }
  }, [collection, relativePath])

  return document
}

export function useTinaCollection(collection, fallback) {
  const [documents, setDocuments] = useState(fallback)
  const fallbackRef = useRef(fallback)

  useEffect(() => {
    if (!client) return undefined
    const query = client.queries[`${collection}Connection`]
    if (!query) return undefined

    let active = true
    query({ first: 100 })
      .then((result) => {
        const connection = result.data?.[`${collection}Connection`]
        const fallbackOrder = new Map(fallbackRef.current.map((document, index) => [document.slug, index]))
        const nextDocuments = connection?.edges?.map(({ node }) => node).filter(Boolean).map((document) => ({
          ...document,
          slug: document.slug || document._sys?.basename,
        })).sort((first, second) => (fallbackOrder.get(first.slug) ?? fallbackRef.current.length) - (fallbackOrder.get(second.slug) ?? fallbackRef.current.length))
        if (active && nextDocuments?.length) setDocuments(nextDocuments)
      })
      .catch(() => {})

    return () => { active = false }
  }, [collection])

  return documents
}

export function TinaContent({ content, fallback }) {
  if (content && typeof content !== 'string') return createElement(TinaMarkdown, { content })
  return fallback || null
}
