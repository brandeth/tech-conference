// The single source of truth for conference sessions. Pages and components
// derive everything about a talk (title, track, timing, colors) from here, and
// speakers are linked to their session by `speaker`, which matches a speaker's
// `name` in ~/data/speakers.

export type DayId = 'day-01' | 'day-02' | 'day-03'
export type TrackId = 'keynote' | 'frontend' | 'performance' | 'a11y' | 'tooling'

export type Day = {
  id: DayId
  label: string
  shortLabel: string
}

export type Track = {
  /** Shown on session cards. */
  label: string
  /** Shown on the schedule filter buttons. */
  filterLabel: string
  color: string
  /** Whether the schedule page offers a filter button for this track. */
  filterable: boolean
}

export type ScheduleSession = {
  id: string
  day: DayId
  track: TrackId
  title: string
  /** Matches a speaker's `name` in ~/data/speakers. */
  speaker: string
  startTime: string
  endTime: string
  details: string
  /** Shown in the home page's schedule highlights. */
  highlight?: boolean
}

export const days = [
  { id: 'day-01', label: 'Day 1', shortLabel: 'Day 01' },
  { id: 'day-02', label: 'Day 2', shortLabel: 'Day 02' },
  { id: 'day-03', label: 'Day 3', shortLabel: 'Day 03' },
] as const satisfies readonly Day[]

export const tracks = {
  keynote: {
    label: 'keynote',
    filterLabel: 'Keynote',
    color: 'var(--color-brand-cyan-100)',
    filterable: false,
  },
  frontend: {
    label: 'frontend',
    filterLabel: 'Frontend',
    color: 'var(--color-brand-yellow-100)',
    filterable: true,
  },
  performance: {
    label: 'performance',
    filterLabel: 'Performance',
    color: 'var(--color-brand-red-100)',
    filterable: true,
  },
  a11y: {
    label: 'accessibility',
    filterLabel: 'A11y',
    color: 'var(--color-brand-blue-100)',
    filterable: true,
  },
  tooling: {
    label: 'tooling',
    filterLabel: 'Tooling',
    color: 'var(--color-brand-purple-100)',
    filterable: true,
  },
} as const satisfies Record<TrackId, Track>

export const sessions: readonly ScheduleSession[] = [
  {
    id: 'next-frontier-web-development',
    day: 'day-01',
    track: 'keynote',
    title: 'the next frontier of web development',
    speaker: 'elena vasquez',
    startTime: '9:00',
    endTime: '10:00',
    details:
      "The opening keynote. Elena takes the audience on a tour of the web platform's most transformative recent additions - from WebGPU to View Transitions to baseline support for container queries. She live-demos a full-stack application running entirely in the browser and makes the case that the gap between native and web has never been smaller.\n\nLocation: Room A",
  },
  {
    id: 'profiling-react-renders',
    day: 'day-01',
    track: 'performance',
    title: 'profiling react renders at 120fps',
    speaker: "ryan o'sullivan",
    startTime: '10:00',
    endTime: '11:00',
    details:
      'A field guide to tracing render bottlenecks, reading flamegraphs, and keeping interaction-heavy interfaces smooth on high-refresh displays.',
  },
  {
    id: 'video-compression-middle-out',
    day: 'day-01',
    track: 'performance',
    title: 'video compression for the web: the middle-out approach',
    speaker: 'dinesh chugtai',
    startTime: '11:00',
    endTime: '12:00',
    details:
      'A practical look at balancing video quality, delivery cost, and latency for media-heavy products on the modern web.',
    highlight: true,
  },
  {
    id: 'container-queries-production',
    day: 'day-01',
    track: 'frontend',
    title: 'CSS container queries in production',
    speaker: 'mei-lin zhang',
    startTime: '13:00',
    endTime: '14:00',
    details:
      'A practical walkthrough of shipping container-query based layouts in a large product without breaking older responsive patterns.',
    highlight: true,
  },
  {
    id: 'accessible-audio-experiences',
    day: 'day-02',
    track: 'a11y',
    title: 'designing accessible audio experiences',
    speaker: 'fatima al-rashid',
    startTime: '11:00',
    endTime: '12:00',
    details:
      'Patterns for captions, transcripts, keyboard controls, and progressive enhancement in media-heavy interfaces.',
    highlight: true,
  },
  {
    id: 'aria-patterns-wrong',
    day: 'day-02',
    track: 'a11y',
    title: "ARIA patterns you're probably using wrong",
    speaker: 'priya sharma',
    startTime: '14:00',
    endTime: '15:00',
    details:
      'A careful pass through common ARIA pitfalls, with practical replacements that hold up across browsers and assistive tech.',
  },
  {
    id: 'devtools-hidden-gems',
    day: 'day-03',
    track: 'frontend',
    title: 'Browser DevTools: hidden gems for CSS debugging',
    speaker: 'lucas moreau',
    startTime: '10:00',
    endTime: '11:00',
    details:
      'A practical tour through overlooked DevTools features for diagnosing cascade, layout, color, and animation bugs.',
  },
  {
    id: 'deploy-preview-environments',
    day: 'day-03',
    track: 'tooling',
    title: 'deploy preview environments that scale',
    speaker: 'tom kowalski',
    startTime: '12:00',
    endTime: '13:00',
    details:
      'How to keep preview environments fast, cheap, and trustworthy as teams and repository counts grow.',
    highlight: true,
  },
]

export const sessionIds = new Set<string>(sessions.map((session) => session.id))

export const sessionBySpeaker = new Map<string, ScheduleSession>(
  sessions.map((session) => [session.speaker, session]),
)

export const getDay = (id: DayId) => days.find((day) => day.id === id)!

export const isDayId = (value: unknown): value is DayId =>
  days.some((day) => day.id === value)

export const isFilterableTrackId = (value: unknown): value is TrackId =>
  typeof value === 'string' &&
  value in tracks &&
  tracks[value as TrackId].filterable
