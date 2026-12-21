import { sessionIds } from '~/data/schedule'

export const SAVED_TALKS_STORAGE_KEY = 'devhorizon:saved-talks'

/**
 * Turn a stored value into a list of known session IDs. Anything malformed,
 * duplicated or no longer in the schedule is dropped.
 */
export const parseSavedTalkIds = (value: string | null): string[] => {
  if (!value) return []

  try {
    const parsed: unknown = JSON.parse(value)
    if (!Array.isArray(parsed)) return []

    return [...new Set(parsed)].filter(
      (id): id is string => typeof id === 'string' && sessionIds.has(id),
    )
  }
  catch {
    return []
  }
}

/**
 * The talks the visitor has saved, shared by every page and component.
 * The saved-talks.client plugin loads it from localStorage after hydration
 * and writes every change back.
 */
export const useSavedTalks = () => {
  const savedTalkIds = useState<string[]>('saved-talk-ids', () => [])

  const isSaved = (id: string) => savedTalkIds.value.includes(id)

  const setSaved = (id: string, saved: boolean) => {
    if (saved === isSaved(id)) return

    savedTalkIds.value = saved
      ? [...savedTalkIds.value, id]
      : savedTalkIds.value.filter((savedId) => savedId !== id)
  }

  const toggleSaved = (id: string) => setSaved(id, !isSaved(id))

  return {
    savedTalkIds: readonly(savedTalkIds),
    isSaved,
    setSaved,
    toggleSaved,
  }
}
