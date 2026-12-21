import {
  parseSavedTalkIds,
  SAVED_TALKS_STORAGE_KEY,
} from '~/composables/useSavedTalks'

// Keeps the shared saved-talks state in localStorage. It loads after the app
// has mounted, so the server-rendered HTML (where nothing is saved yet) and the
// first client render match and hydration stays clean.
export default defineNuxtPlugin((nuxtApp) => {
  const savedTalkIds = useState<string[]>('saved-talk-ids', () => [])

  const readStorage = () => {
    try {
      return parseSavedTalkIds(localStorage.getItem(SAVED_TALKS_STORAGE_KEY))
    }
    catch {
      // Storage can be unavailable, e.g. when blocked by privacy settings.
      return []
    }
  }

  const writeStorage = (ids: string[]) => {
    try {
      localStorage.setItem(SAVED_TALKS_STORAGE_KEY, JSON.stringify(ids))
    }
    catch {
      // Saving still works for this visit; it just won't persist.
    }
  }

  nuxtApp.hook('app:mounted', () => {
    savedTalkIds.value = readStorage()

    watch(savedTalkIds, (ids) => writeStorage(ids))

    // Keep other open tabs in sync.
    window.addEventListener('storage', (event) => {
      if (event.key === SAVED_TALKS_STORAGE_KEY) {
        savedTalkIds.value = parseSavedTalkIds(event.newValue)
      }
    })
  })
})
